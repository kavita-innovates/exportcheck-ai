import { AlertTriangle, ArrowRight, FileSpreadsheet, FileText, Package, RefreshCw, Ship } from "lucide-react";
import { Eyebrow, SlideLead, SlideTitle } from "../primitives";

const FLOW = [
  { icon: FileText, label: "Invoice" },
  { icon: Package, label: "Packing list" },
  { icon: Ship, label: "Shipping docs" },
  { icon: FileSpreadsheet, label: "Manual compare" },
  { icon: RefreshCw, label: "Recheck" },
];

const ISSUES = [
  "Quantity mismatches",
  "Product-description differences",
  "Weight / value inconsistencies",
  "Missing information",
  "Repetitive data entry",
  "Errors discovered late",
];

export function ProblemSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-8">
      <header className="max-w-3xl stagger">
        <Eyebrow>The problem</Eyebrow>
        <SlideTitle className="mt-3">Logistics paperwork is still highly manual.</SlideTitle>
        <SlideLead className="mt-3">
          Shipments generate overlapping documents. Teams still reconcile them by eye — and mistakes surface too late.
        </SlideLead>
      </header>

      <div className="grid flex-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-4 rounded-2xl bg-panel p-5 shadow-card md:p-6">
          <p className="text-label font-medium uppercase tracking-kicker text-faint">Typical workflow</p>
          <div className="flex flex-wrap items-center gap-2">
            {FLOW.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-lg bg-raised px-3 py-2.5">
                  <step.icon className="size-4 text-mist" />
                  <span className="text-label font-medium">{step.label}</span>
                </div>
                {i < FLOW.length - 1 ? <ArrowRight className="size-4 text-faint" /> : null}
              </div>
            ))}
          </div>

          <div className="relative mt-2 overflow-hidden rounded-xl bg-inset p-4 md:p-5">
            <p className="text-label font-medium text-mist">What gets missed</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {ISSUES.map((item) => (
                <div key={item} className="flex items-start gap-2 text-body text-ink">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-caution" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-2xl bg-raised shadow-card">
          <img
            src="/images/documents.jpg"
            alt="Overlapping logistics documents on a desk"
            className="absolute inset-0 size-full object-cover opacity-55 outline outline-1 -outline-offset-1 outline-white/10"
          />
          <div className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/70 to-canvas/20" />
          <div className="relative z-10 flex h-full min-h-56 flex-col justify-end p-5 md:p-6">
            <div className="rounded-xl bg-alert-dim p-4 ring-1 ring-alert/30">
              <p className="text-label font-medium uppercase tracking-kicker text-alert">Late discovery</p>
              <p className="mt-2 text-lead font-medium leading-snug text-ink">
                500 cartons on the invoice. 450 on the packing list. Caught after the shipment is already in motion.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <p className="border-t border-line pt-5 font-display text-lead font-medium tracking-tight text-ink md:text-title">
        The problem isn’t the lack of information.
        <span className="text-signal"> It’s making sure the information is consistent across documents.</span>
      </p>
    </div>
  );
}
