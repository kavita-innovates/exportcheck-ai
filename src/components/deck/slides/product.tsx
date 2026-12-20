import { AlertTriangle, Check, FileText, Package, Search } from "lucide-react";
import { DemoTag, Eyebrow, SlideTitle, StatusPill } from "../primitives";
import { Mark } from "../logo";

const ROWS = [
  { field: "Quantity", a: "500 cartons", b: "450 cartons", status: "Review" as const },
  { field: "Product", a: "Cotton Shirts", b: "Cotton T-Shirts", status: "Review" as const },
  { field: "Value", a: "$12,000", b: "$12,000", status: "Matched" as const },
  { field: "Origin", a: "Mumbai, IN", b: "Mumbai, IN", status: "Matched" as const },
  { field: "Consignee", a: "North Harbour Ltd", b: "—", status: "Needs review" as const },
];

export function ProductSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>How the product works</Eyebrow>
          <SlideTitle className="mt-3">From documents to an actionable verification report.</SlideTitle>
        </div>
        <DemoTag />
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-panel shadow-float">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-5">
          <div className="flex items-center gap-2">
            <Mark className="size-6" />
            <span className="font-display text-label font-semibold tracking-tight">LogiAI Workspace</span>
          </div>
          <div className="hidden items-center gap-2 text-label text-mist sm:flex">
            <span className="rounded-md bg-inset px-2 py-1">Shipment · DEMO-4821</span>
            <span>Reviewer · K. Sahni</span>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[240px_1fr]">
          <aside className="flex flex-col gap-4 border-b border-line p-4 lg:border-b-0 lg:border-r">
            <p className="text-kicker font-medium uppercase tracking-kicker text-faint">Upload</p>
            <FileChip name="Commercial Invoice.pdf" icon={FileText} ready />
            <FileChip name="Packing List.pdf" icon={Package} ready />
            <button
              type="button"
              tabIndex={-1}
              className="mt-auto rounded-lg bg-signal px-3 py-2.5 text-label font-semibold text-canvas"
            >
              Check documents
            </button>
          </aside>

          <div className="flex min-h-0 flex-col p-4 md:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="mr-auto font-display text-lead font-semibold tracking-tight">Verification results</h3>
              <StatusPill tone="ok">
                <Check className="size-3.5" /> 8 matched
              </StatusPill>
              <StatusPill tone="caution">
                <AlertTriangle className="size-3.5" /> 2 mismatches
              </StatusPill>
              <StatusPill tone="alert">
                <Search className="size-3.5" /> 1 needs review
              </StatusPill>
            </div>

            <div className="mt-4 min-h-0 flex-1 overflow-x-auto rounded-xl bg-inset">
              <table className="w-full min-w-3xl text-left text-label">
                <thead className="text-faint">
                  <tr className="border-b border-line">
                    <th className="px-4 py-2.5 font-medium">Field</th>
                    <th className="px-4 py-2.5 font-medium">Document A</th>
                    <th className="px-4 py-2.5 font-medium">Document B</th>
                    <th className="px-4 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.field} className="border-b border-line last:border-0">
                      <td className="px-4 py-2.5 font-medium">{row.field}</td>
                      <td className="px-4 py-2.5 tabular-nums text-mist">{row.a}</td>
                      <td className="px-4 py-2.5 tabular-nums text-mist">{row.b}</td>
                      <td className="px-4 py-2.5">
                        <RowStatus status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FileChip({ name, icon: Icon, ready }: { name: string; icon: typeof FileText; ready?: boolean }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-raised px-3 py-2.5 shadow-card">
      <Icon className="size-4 text-signal" />
      <span className="min-w-0 flex-1 truncate text-label">{name}</span>
      {ready ? <Check className="size-3.5 text-ok" /> : null}
    </div>
  );
}

function RowStatus({ status }: { status: "Matched" | "Review" | "Needs review" }) {
  if (status === "Matched") return <span className="text-ok">Matched</span>;
  if (status === "Needs review") return <span className="text-alert">Needs review</span>;
  return <span className="text-caution">Review</span>;
}
