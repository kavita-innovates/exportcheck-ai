import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Shell, useExportReady } from "@/components/export/shell";
import { Disclaimer, Panel, PrimaryButton, SecondaryButton, StatusBadge } from "@/components/export/ui";
import { compareDocuments, completeness, precheckRows, reportText, suggestionsFor, tally } from "@/lib/export/engine";
import { explainFindings } from "@/lib/export/explain";
import { DOC_LABEL, type CheckRecord, type RowStatus } from "@/lib/export/model";
import { useExportStore } from "@/lib/export/store";
import { FieldEditor } from "@/components/export/fields";

export const Route = createFileRoute("/report/$id")({ component: ReportPage });

function ReportPage() {
  const { id } = Route.useParams();
  const ready = useExportReady();
  const record = useExportStore((s) => s.records.find((r) => r.id === id));
  const update = useExportStore((s) => s.update);

  if (!ready) {
    return (
      <Shell>
        <p className="text-sm text-muted">Loading report…</p>
      </Shell>
    );
  }
  if (!record) {
    return (
      <Shell>
        <h1 className="font-display text-2xl font-semibold text-navy">Report not in this browser</h1>
        <p className="mt-2 text-sm text-muted">History stays on this device. Run a new check to create one.</p>
        <Link to="/" className="mt-4 inline-flex text-sm font-semibold text-teal">
          Back to dashboard
        </Link>
      </Shell>
    );
  }

  return <ReportBody record={record} onUpdate={(patch) => update(record.id, patch)} />;
}

function ReportBody({
  record,
  onUpdate,
}: {
  record: CheckRecord;
  onUpdate: (patch: Partial<CheckRecord>) => void;
}) {
  const [name, setName] = useState(record.reviewerName ?? "");
  const [agreed, setAgreed] = useState(Boolean(record.approvedAt));
  const [editing, setEditing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [summaryBusy, setSummaryBusy] = useState(false);
  const counts = tally(record.rows);

  function download() {
    const blob = new Blob([reportText(record)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `exportcheck-${record.id.slice(0, 8)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function recompute(nextDocs: CheckRecord["documents"]) {
    const demo = nextDocs.every((d) => d.demo);
    if (record.mode === "compare" && nextDocs.length === 2) {
      const rows = compareDocuments(nextDocs[0], nextDocs[1]);
      onUpdate({
        documents: nextDocs,
        rows,
        demo,
        status: "needs-review",
        approvedAt: undefined,
        reviewerName: undefined,
      });
      setAgreed(false);
      return;
    }
    const doc = nextDocs[0];
    onUpdate({
      documents: nextDocs,
      demo,
      suggestions: suggestionsFor(doc),
      rows: precheckRows(doc),
      status: "needs-review",
      approvedAt: undefined,
      reviewerName: undefined,
    });
    setAgreed(false);
  }

  async function summarize() {
    setSummaryBusy(true);
    setSummaryError(null);
    const findings = record.rows
      .map((row) => {
        const vals = row.values.map((v) => `${v.document}: ${v.value ?? "not found"} [${v.confidence}]`).join("; ");
        return `${row.status} | ${row.field} | ${vals} | ${row.explanation}`;
      })
      .join("\n");
    try {
      const result = await explainFindings({ data: { findings } });
      if (!result.ok) setSummaryError(result.error);
      else setSummary(result.text);
    } catch {
      setSummaryError("Summary is unavailable. The field-by-field report still stands.");
    } finally {
      setSummaryBusy(false);
    }
  }

  function approve() {
    if (!agreed || name.trim().length < 2) return;
    onUpdate({
      status: "approved",
      reviewerName: name.trim(),
      approvedAt: new Date().toISOString(),
    });
  }

  const groups: { status: RowStatus; title: string }[] = [
    { status: "match", title: "Matches" },
    { status: "discrepancy", title: "Discrepancies" },
    { status: "review", title: "Needs human review" },
  ];

  return (
    <Shell>
      <div className="flex flex-col gap-5">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
              {record.mode === "precheck" ? "Completeness report" : "Verification report"}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-navy">{record.title}</h1>
            <p className="mt-2 text-sm text-muted">{new Date(record.createdAt).toLocaleString()}</p>
          </div>
          <StatusBadge status={record.status} />
        </header>

        {record.demo ? (
          <Disclaimer>
            Demo mode. These findings use sample fields. They are not an AI reading of a file you uploaded.
          </Disclaimer>
        ) : (
          <Disclaimer>
            Built only from fields confirmed on the previous screen. Missing values were left blank.
          </Disclaimer>
        )}
        <p className="text-sm text-muted">
          Preliminary check only. This report does not clear a shipment, satisfy customs, or replace a documentation
          professional.
        </p>

        {record.mode === "compare" ? (
          <div className="grid gap-3 sm:grid-cols-3">
            <Count label="Matches" value={counts.matches} />
            <Count label="Discrepancies" value={counts.discrepancies} />
            <Count label="Needs review" value={counts.review} />
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <Count
              label="Expected fields present"
              value={
                (record.documents[0] ? completeness(record.documents[0]).present.length : 0)
              }
            />
            <Count label="Items to check" value={record.rows.length} />
          </div>
        )}

        {groups.map((group) => {
          const rows = record.rows.filter((r) => r.status === group.status);
          if (rows.length === 0) return null;
          return (
            <Panel key={group.status}>
              <h2 className="font-display text-lg font-semibold text-navy">{group.title}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {rows.map((row) => (
                  <li key={`${row.key}-${row.field}`} className="rounded-lg border border-line p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-navy">{row.field}</p>
                      <StatusBadge status={row.status} />
                    </div>
                    <dl className="mt-2 grid gap-1 text-sm">
                      {row.values.map((v) => (
                        <div key={v.document} className="flex flex-wrap gap-2">
                          <dt className="text-muted">{v.document}</dt>
                          <dd className="font-medium text-ink">{v.value ?? "Not found"}</dd>
                          <StatusBadge status={v.confidence} />
                        </div>
                      ))}
                    </dl>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{row.explanation}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          );
        })}

        {record.suggestions.length > 0 ? (
          <Panel>
            <h2 className="font-display text-lg font-semibold text-navy">Suggestions</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
              {record.suggestions.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </Panel>
        ) : null}

        {record.mode === "compare" ? (
          <Panel>
            <h2 className="font-display text-lg font-semibold text-navy">Optional plain-language summary</h2>
            <p className="mt-1 text-sm text-muted">
              Sends only the findings already listed above — not your file. It cannot add values that are not in the
              report.
            </p>
            <SecondaryButton type="button" className="mt-3" disabled={summaryBusy} onClick={() => void summarize()}>
              {summaryBusy ? "Writing summary…" : "Summarize these findings"}
            </SecondaryButton>
            {summary ? <p className="mt-3 text-sm leading-relaxed text-ink">{summary}</p> : null}
            {summaryError ? <p className="mt-3 text-sm text-bad">{summaryError}</p> : null}
          </Panel>
        ) : null}

        <Panel>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-navy">Correct extracted fields</h2>
            <SecondaryButton type="button" onClick={() => setEditing((v) => !v)}>
              {editing ? "Hide editors" : "Edit fields"}
            </SecondaryButton>
          </div>
          {editing
            ? record.documents.map((doc, index) => (
                <div key={`${doc.kind}-${doc.fileName}`} className="mt-4">
                  <p className="mb-2 text-sm font-medium text-navy">{DOC_LABEL[doc.kind]}</p>
                  <FieldEditor
                    fields={doc.fields}
                    idPrefix={`${doc.kind}-${index}`}
                    onChange={(fields) => {
                      const documents = record.documents.map((item, i) => (i === index ? { ...item, fields } : item));
                      recompute(documents);
                    }}
                  />
                </div>
              ))
            : null}
        </Panel>

        <Panel>
          <h2 className="font-display text-lg font-semibold text-navy">Human review</h2>
          <p className="mt-1 text-sm text-muted">
            Marking this reviewed only records that you looked at it. It does not approve the shipment.
          </p>
          {record.approvedAt ? (
            <p className="mt-3 text-sm text-navy">
              {record.reviewerName} marked this reviewed on {new Date(record.approvedAt).toLocaleString()}.
            </p>
          ) : (
            <div className="mt-3 flex flex-col gap-3">
              <label className="text-sm font-medium text-navy" htmlFor="reviewer">
                Your name
              </label>
              <input
                id="reviewer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-11 max-w-sm rounded-md border border-line px-3 text-sm"
                placeholder="Name of the person reviewing"
              />
              <label className="flex items-start gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  className="mt-1 size-4"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                I compared these findings with the original documents. I understand this is not customs or legal
                approval.
              </label>
              <PrimaryButton type="button" disabled={!agreed || name.trim().length < 2} onClick={approve}>
                Record my review
              </PrimaryButton>
            </div>
          )}
          <SecondaryButton type="button" className="mt-3" onClick={download}>
            Download text report
          </SecondaryButton>
        </Panel>
      </div>
    </Shell>
  );
}

function Count({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-card px-4 py-4 shadow-card">
      <p className="font-display text-2xl font-semibold tabular-nums text-navy">{value}</p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}
