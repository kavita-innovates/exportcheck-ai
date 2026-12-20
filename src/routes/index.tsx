import { Link, createFileRoute } from "@tanstack/react-router";
import { Shell, useExportReady } from "@/components/export/shell";
import { Panel, PrimaryButton, StatusBadge } from "@/components/export/ui";
import { documentCount } from "@/lib/export/engine";
import { useExportStore } from "@/lib/export/store";

export const Route = createFileRoute("/")({ component: Dashboard });

function Dashboard() {
  const ready = useExportReady();
  const records = useExportStore((s) => s.records);
  const docs = documentCount(records);
  const needs = records.filter((r) => r.status === "needs-review").length;
  const approved = records.filter((r) => r.status === "approved").length;

  return (
    <Shell>
      <div className="flex flex-col gap-6">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Export document check</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Catch mismatches before the paperwork moves.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Pre-check one document for missing fields, or compare a commercial invoice with a packing list. A person
            confirms every report. This is not customs or legal approval.
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-3">
          <Stat label="Documents in history" value={ready ? String(docs) : "—"} />
          <Stat label="Checks needing review" value={ready ? String(needs) : "—"} />
          <Stat label="Marked reviewed by you" value={ready ? String(approved) : "—"} />
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <Panel>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Free pre-check</p>
            <h2 className="mt-2 font-display text-xl font-semibold text-navy">Is the document complete?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Commercial invoice, packing list, or purchase order. See which expected fields are present, missing, or
              unreadable.
            </p>
            <Link to="/precheck" className="mt-4 inline-flex">
              <PrimaryButton type="button">Start a pre-check</PrimaryButton>
            </Link>
          </Panel>
          <Panel>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">Comparison</p>
            <h2 className="mt-2 font-display text-xl font-semibold text-navy">Invoice against packing list</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Review extracted fields, correct them, then see matches, discrepancies, and items that need a person.
              Try it with a labelled sample if you do not want to use your own files.
            </p>
            <Link to="/verify" className="mt-4 inline-flex">
              <PrimaryButton type="button">Compare two documents</PrimaryButton>
            </Link>
          </Panel>
        </div>

        <Panel>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-navy">Recent checks</h2>
            <span className="text-xs text-muted">Stored only in this browser</span>
          </div>
          {!ready ? (
            <p className="mt-4 text-sm text-muted">Loading history…</p>
          ) : records.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No checks yet. A sample comparison is the fastest way to see the report.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {records.slice(0, 8).map((record) => (
                <li key={record.id} className="flex flex-wrap items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-navy">{record.title}</p>
                    <p className="text-xs text-muted">
                      {record.mode === "precheck" ? "Pre-check" : "Comparison"}
                      {record.demo ? " · Demo data" : " · Fields you confirmed"} ·{" "}
                      {new Date(record.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <StatusBadge status={record.status} />
                  <Link to="/report/$id" params={{ id: record.id }} className="text-sm font-semibold text-teal">
                    Open
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </Shell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-card px-4 py-4 shadow-card">
      <p className="font-display text-2xl font-semibold tabular-nums text-navy">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}
