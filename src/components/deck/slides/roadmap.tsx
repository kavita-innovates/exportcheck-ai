import { Clock, Crosshair, ShieldCheck, Wallet } from "lucide-react";
import { Eyebrow, Footnote, SlideLead, SlideTitle } from "../primitives";

const PHASES = [
  {
    when: "Now",
    title: "Prototype",
    items: ["Core idea", "Document comparison concept"],
  },
  {
    when: "0–3 months",
    title: "MVP",
    items: ["Document upload", "AI extraction", "Cross-document comparison", "Verification report"],
  },
  {
    when: "3–6 months",
    title: "Pilot",
    items: ["10+ potential users", "Real-world document testing", "Accuracy measurement", "Workflow feedback", "Pricing validation"],
  },
  {
    when: "6–12 months",
    title: "Expansion",
    items: ["More document types", "Integrations", "Advanced workflows", "First paying customers"],
  },
];

const METRICS = [
  { icon: ShieldCheck, label: "Accuracy" },
  { icon: Clock, label: "Time saved" },
  { icon: Crosshair, label: "False positives" },
  { icon: Wallet, label: "Willingness to pay" },
];

export function RoadmapSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-7">
      <header className="max-w-3xl stagger">
        <Eyebrow>Validation + roadmap</Eyebrow>
        <SlideTitle className="mt-3">Build evidence before scaling.</SlideTitle>
        <SlideLead className="mt-3">
          The next year is about proving reliability and demand — not inflating a roadmap.
        </SlideLead>
      </header>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PHASES.map((p, i) => (
          <li key={p.when} className="flex flex-col rounded-2xl bg-panel p-5 shadow-card">
            <span className="font-display text-kicker font-semibold uppercase tracking-kicker text-signal">
              {p.when}
            </span>
            <h3 className="mt-3 font-display text-lead font-semibold tracking-tight">{p.title}</h3>
            <ul className="mt-4 flex flex-col gap-1.5">
              {p.items.map((item) => (
                <li key={item} className="text-label text-mist">
                  {item}
                </li>
              ))}
            </ul>
            {i < PHASES.length - 1 ? (
              <span className="mt-4 hidden text-kicker uppercase tracking-kicker text-faint lg:block">Next →</span>
            ) : null}
          </li>
        ))}
      </ol>

      <div>
        <p className="text-kicker font-medium uppercase tracking-kicker text-faint">Validation metrics we will measure</p>
        <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {METRICS.map((m) => (
            <li key={m.label} className="flex items-center gap-3 rounded-xl bg-inset px-4 py-3">
              <m.icon className="size-4 text-signal" />
              <span className="text-body font-medium">{m.label}</span>
            </li>
          ))}
        </ul>
        <Footnote className="mt-3">No performance claims yet. These are the measures the pilot is designed to produce.</Footnote>
      </div>
    </div>
  );
}
