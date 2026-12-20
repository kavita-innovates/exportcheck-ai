import { ArrowRight, Eye, Focus, Layers } from "lucide-react";
import { Eyebrow, SlideTitle } from "../primitives";

const PILLARS = [
  {
    n: "01",
    icon: Focus,
    title: "Focused",
    copy: "Start with one painful workflow: invoice + packing list verification.",
  },
  {
    n: "02",
    icon: Eye,
    title: "Human-in-the-loop",
    copy: "AI flags potential issues. Professionals make final decisions.",
  },
  {
    n: "03",
    icon: Layers,
    title: "Expandable",
    copy: "The same verification layer can later support more document types and workflows.",
  },
];

const PATH = [
  "Invoice + packing list",
  "More logistics documents",
  "Documentation workflow",
  "Integrations",
  "Logistics document intelligence",
];

export function WedgeSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-8">
      <header className="max-w-3xl stagger">
        <Eyebrow>Differentiation</Eyebrow>
        <SlideTitle className="mt-3">Our wedge is simple.</SlideTitle>
      </header>

      <ul className="grid gap-3 lg:grid-cols-3">
        {PILLARS.map((p) => (
          <li key={p.n} className="flex flex-col rounded-2xl bg-panel p-6 shadow-card">
            <div className="flex items-center justify-between">
              <span className="font-display text-kicker font-semibold tabular-nums tracking-kicker text-signal">
                {p.n}
              </span>
              <p.icon className="size-5 text-ink" />
            </div>
            <h3 className="mt-8 font-display text-title font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-3 text-body leading-relaxed text-mist">{p.copy}</p>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl bg-inset px-5 py-5 md:px-6">
        <p className="text-kicker font-medium uppercase tracking-kicker text-faint">Expansion path</p>
        <ol className="mt-4 flex flex-wrap items-center gap-2">
          {PATH.map((item, i) => (
            <li key={item} className="flex items-center gap-2">
              <span
                className={
                  i === 0
                    ? "rounded-full bg-signal-dim px-3 py-1.5 text-label font-medium text-signal"
                    : i === PATH.length - 1
                      ? "rounded-full bg-raised px-3 py-1.5 text-label font-medium text-ink"
                      : "rounded-full bg-raised px-3 py-1.5 text-label text-mist"
                }
              >
                {item}
              </span>
              {i < PATH.length - 1 ? <ArrowRight className="size-4 text-faint" /> : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
