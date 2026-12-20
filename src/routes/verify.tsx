import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FieldEditor } from "@/components/export/fields";
import { Shell } from "@/components/export/shell";
import { Disclaimer, Panel, PrimaryButton, SecondaryButton } from "@/components/export/ui";
import { compareDocuments } from "@/lib/export/engine";
import { blankFields, type ExtractedField } from "@/lib/export/model";
import { demoInvoiceFields, demoPackingFields } from "@/lib/export/samples";
import { useExportStore } from "@/lib/export/store";

export const Route = createFileRoute("/verify")({ component: VerifyPage });

function VerifyPage() {
  const navigate = useNavigate();
  const save = useExportStore((s) => s.save);
  const [invoiceName, setInvoiceName] = useState("No invoice selected");
  const [packingName, setPackingName] = useState("No packing list selected");
  const [invoiceSize, setInvoiceSize] = useState<number | null>(null);
  const [packingSize, setPackingSize] = useState<number | null>(null);
  const [invoiceFields, setInvoiceFields] = useState<ExtractedField[]>(() => blankFields("commercial_invoice"));
  const [packingFields, setPackingFields] = useState<ExtractedField[]>(() => blankFields("packing_list"));
  const [demo, setDemo] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  function takeFile(which: "invoice" | "packing", file: File | null) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setNote("That file is over 10 MB. Nothing was uploaded.");
      return;
    }
    setDemo(false);
    if (which === "invoice") {
      setInvoiceName(file.name);
      setInvoiceSize(file.size);
      setInvoiceFields(blankFields("commercial_invoice"));
    } else {
      setPackingName(file.name);
      setPackingSize(file.size);
      setPackingFields(blankFields("packing_list"));
    }
    setNote("File name recorded locally. Contents were not read and were not sent anywhere. Enter the fields, or load the sample pair.");
  }

  function loadDemo() {
    setDemo(true);
    setInvoiceName("Commercial-Invoice-SAMPLE.pdf");
    setPackingName("Packing-List-SAMPLE.pdf");
    setInvoiceSize(null);
    setPackingSize(null);
    setInvoiceFields(demoInvoiceFields());
    setPackingFields(demoPackingFields());
    setNote("Demo mode. Sample extraction only — not an analysis of an uploaded file. Edit any field before you build the report.");
  }

  function build() {
    const invoice = {
      kind: "commercial_invoice" as const,
      fileName: invoiceName,
      fileSize: invoiceSize,
      fields: invoiceFields,
      demo,
    };
    const packing = {
      kind: "packing_list" as const,
      fileName: packingName,
      fileSize: packingSize,
      fields: packingFields,
      demo,
    };
    const rows = compareDocuments(invoice, packing);
    const id = crypto.randomUUID();
    const open = rows.some((r) => r.status !== "match");
    save({
      id,
      createdAt: new Date().toISOString(),
      mode: "compare",
      demo,
      title: demo ? "Sample invoice vs packing list" : `${invoiceName} vs ${packingName}`,
      status: open ? "needs-review" : "needs-review",
      documents: [invoice, packing],
      rows,
      suggestions: [
        "Compare each discrepancy with the original PDF before you send the set onward.",
        "Do not treat a match as customs clearance.",
      ],
    });
    void navigate({ to: "/report/$id", params: { id } });
  }

  return (
    <Shell>
      <div className="flex flex-col gap-5">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Invoice + packing list</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-navy">Compare two documents</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Upload is optional. The comparison uses only the fields on this page, after you have a chance to correct
            them.
          </p>
        </header>
        <Disclaimer>
          Potential paid feature, open in this prototype so you can try the workflow. No payment is collected. Not a
          compliance approval.
        </Disclaimer>
        <div className="flex flex-wrap gap-2">
          <SecondaryButton type="button" onClick={loadDemo}>
            Load sample invoice and packing list
          </SecondaryButton>
        </div>
        {note ? <p className="text-sm text-muted">{note}</p> : null}

        <div className="grid gap-3 lg:grid-cols-2">
          <FileSlot
            label="Commercial Invoice"
            fileName={invoiceName}
            onFile={(file) => takeFile("invoice", file)}
          />
          <FileSlot label="Packing List" fileName={packingName} onFile={(file) => takeFile("packing", file)} />
        </div>

        <Panel>
          <h2 className="font-display text-lg font-semibold text-navy">Invoice fields</h2>
          <div className="mt-4">
            <FieldEditor fields={invoiceFields} onChange={setInvoiceFields} idPrefix="invoice" />
          </div>
        </Panel>
        <Panel>
          <h2 className="font-display text-lg font-semibold text-navy">Packing list fields</h2>
          <div className="mt-4">
            <FieldEditor fields={packingFields} onChange={setPackingFields} idPrefix="packing" />
          </div>
        </Panel>
        <PrimaryButton type="button" onClick={build}>
          Build verification report
        </PrimaryButton>
      </div>
    </Shell>
  );
}

function FileSlot({
  label,
  fileName,
  onFile,
}: {
  label: string;
  fileName: string;
  onFile: (file: File | null) => void;
}) {
  return (
    <label className="flex min-h-28 cursor-pointer flex-col justify-center rounded-xl bg-card px-4 py-4 shadow-card">
      <span className="text-sm font-semibold text-navy">{label}</span>
      <span className="mt-1 text-xs text-muted">{fileName}</span>
      <span className="mt-3 text-xs font-medium text-teal">Choose PDF or image</span>
      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg"
        className="sr-only"
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
      />
    </label>
  );
}
