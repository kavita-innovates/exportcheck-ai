import { ArrowRight } from "lucide-react";
import { Eyebrow, SlideLead, SlideTitle } from "../primitives";

const ALLOC = [
  { label: "AI & product development", amount: "₹3.5L", pct: 35 },
  { label: "Cloud & APIs", amount: "₹1.5L", pct: 15 },
  { label: "Pilot testing", amount: "₹1.5L", pct: 15 },
  { label: "UI / UX", amount: "₹1.0L", pct: 10 },
  { label: "Customer discovery", amount: "₹1.0L", pct: 10 },
  { label: "Legal & operations", amount: "₹0.5L", pct: 5 },
  { label: "Contingency", amount: "₹1.0L", pct: 10 },
];

const PATH = ["Funding", "MVP", "Real-world pilots", "Validation", "First revenue"];

export function FundingSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-6">
      <header className="max-w-4xl stagger">
        <Eyebrow>Funding ask</Eyebrow>
        <SlideTitle className="mt-3">₹10 lakh to turn the MVP into a validated product.</SlideTitle>
        <SlideLead className="mt-3">
          The capital is meant to reduce the two biggest uncertainties: can it work reliably, and will businesses pay?
        </SlideLead>
      </header>

      <div className="grid flex-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl bg-panel p-5 shadow-card md:p-6">
          <div className="flex items-end justify-between gap-3">
            <p className="text-kicker font-medium uppercase tracking-kicker text-faint">Allocation</p>
            <p className="font-display text-title font-semibold tabular-nums tracking-tight">₹10 Lakh</p>
          </div>
          <ul className="mt-5 flex flex-col gap-3">
            {ALLOC.map((row) => (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-3 text-label">
                  <span className="text-ink">{row.label}</span>
                  <span className="tabular-nums text-mist">{row.amount}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-inset">
                  <div className="h-full rounded-full bg-signal" style={{ width: `${row.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-1 flex-col justify-center rounded-2xl bg-signal-dim p-6 ring-1 ring-signal/30">
            <p className="text-kicker font-medium uppercase tracking-kicker text-signal">What this unlocks</p>
            <ol className="mt-5 flex flex-col gap-3">
              {PATH.map((item, i) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="font-display text-kicker tabular-nums text-signal">0{i + 1}</span>
                  <span className="font-display text-lead font-semibold tracking-tight">{item}</span>
                  {i < PATH.length - 1 ? <ArrowRight className="ml-auto size-4 text-faint" /> : null}
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-raised p-4 shadow-card">
              <p className="text-kicker uppercase tracking-kicker text-faint">Uncertainty 1</p>
              <p className="mt-2 text-body font-medium">Can the product work reliably?</p>
            </div>
            <div className="rounded-xl bg-raised p-4 shadow-card">
              <p className="text-kicker uppercase tracking-kicker text-faint">Uncertainty 2</p>
              <p className="mt-2 text-body font-medium">Will businesses pay for it?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
