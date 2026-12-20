import { useState } from "react";
import { useNavigate, createFileRoute } from "@tanstack/react-router";
import { FieldEditor } from "@/components/export/fields";
import { Shell } from "@/components/export/shell";
import { Disclaimer, Panel, PrimaryButton, SecondaryButton } from "@/components/export/ui";
import { precheckRows, suggestionsFor } from "@/lib/export/engine";
import {
  DOC_LABEL,
  blankFields,
  type DocKind,
  type ExtractedField,
  type StoredDocument,
} from "@/lib/export/model";
import { demoIncompleteInvoice, demoPurchaseOrder } from "@/lib/export/samples";
import { useExportStore } from "@/lib/export/store";

export const Route = createFileRoute("/precheck")({ component: PrecheckPage });

const KINDS: DocKind[] = ["commercial_invoice", "packing_list", "purchase_order"];

function PrecheckPage() {
  const navigate = useNavigate();
  const save = useExportStore((s) => s.save);
  const [kind, setKind] = useState<DocKind>("commercial_invoice");
  const [fileName, setFileName] = useState("No file selected");
  const [fileSize, setFileSize] = useState<number | null>(null);
  const [fields, setFields] = useState<ExtractedField[]>(() => blankFields("commercial_invoice"));
  const [demo, setDemo] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  function onFile(file: File | null) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setNote("That file is over 10 MB. Choose a smaller copy. Nothing was uploaded.");
      return;
    }
    setFileName(file.name);
    setFileSize(file.size);
    setDemo(false);
    setFields(blankFields(kind));
    setNote(
      "The file stays in this browser. Text is not read from it. Fields below are blank on purpose — fill them, or load the labelled sample.",
    );
  }

  function loadSample() {
    setDemo(true);
    if (kind === "commercial_invoice") {
      setFields(demoIncompleteInvoice());
      setFileName("Commercial-Invoice-SAMPLE.pdf");
    } else if (kind === "purchase_order") {
      setFields(demoPurchaseOrder());
      setFileName("Purchase-Order-SAMPLE.pdf");
    } else {
      setFields(
        blankFields("packing_list", "demo-sample").map((field) =>
          field.key === "product"
            ? { ...field, value: "Cotton shirts", confidence: "high" as const }
            : field.key === "quantity"
              ? { ...field, value: null, confidence: "missing" as const }
              : field,
        ),
      );
      setFileName("Packing-List-SAMPLE.pdf");
    }
    setFileSize(null);
    setNote("Demo mode. These fields are sample data, not a reading of your file.");
  }

  function build() {
    const doc: StoredDocument = { kind, fileName, fileSize, fields, demo };
    const id = crypto.randomUUID();
    save({
      id,
      createdAt: new Date().toISOString(),
      mode: "precheck",
      demo,
      title: `${DOC_LABEL[kind]} pre-check`,
      status: "needs-review",
      documents: [doc],
      rows: precheckRows(doc),
      suggestions: suggestionsFor(doc),
    });
    void navigate({ to: "/report/$id", params: { id } });
  }

  return (
    <Shell>
      <div className="flex flex-col gap-5">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Free · preliminary</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-navy">Document pre-check</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Looks for commonly expected fields. A blank result means “not found”, not a guess.
          </p>
        </header>
        <Disclaimer>
          This completeness check is not customs, bank, or legal approval. Confirm every value against the original
          document.
        </Disclaimer>

        <Panel>
          <p className="text-sm font-medium text-navy">Document type</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {KINDS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setKind(item);
                  setFields(blankFields(item));
                  setDemo(false);
                  setNote(null);
                }}
                className={
                  kind === item
                    ? "min-h-11 rounded-lg bg-navy px-3 text-sm font-medium text-white"
                    : "min-h-11 rounded-lg bg-paper px-3 text-sm font-medium text-navy"
                }
              >
                {DOC_LABEL[item]}
              </button>
            ))}
          </div>
          <label className="mt-4 flex min-h-28 cursor-pointer flex-col items-start justify-center rounded-xl border border-dashed border-line bg-paper px-4 py-4">
            <span className="text-sm font-medium text-navy">Choose a PDF or image</span>
            <span className="mt-1 text-xs text-muted">{fileName}</span>
            <input
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg"
              className="sr-only"
              onChange={(e) => onFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            <SecondaryButton type="button" onClick={loadSample}>
              Load sample extraction
            </SecondaryButton>
          </div>
          {note ? <p className="mt-3 text-sm text-muted">{note}</p> : null}
        </Panel>

        <Panel>
          <h2 className="font-display text-lg font-semibold text-navy">Fields to confirm</h2>
          <p className="mt-1 mb-4 text-sm text-muted">Correct anything that does not match the paper in front of you.</p>
          <FieldEditor fields={fields} onChange={setFields} />
          <PrimaryButton type="button" className="mt-4" onClick={build}>
            Build completeness report
          </PrimaryButton>
        </Panel>
      </div>
    </Shell>
  );
}
