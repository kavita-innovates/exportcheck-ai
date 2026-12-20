import { Eye, FileUp, GitCompare, ScanSearch, ShieldAlert } from "lucide-react";
import { Eyebrow, SlideLead, SlideTitle } from "../primitives";

const STEPS = [
  {
    n: "01",
    icon: FileUp,
    title: "Upload",
    copy: "Invoice + packing list + other documents",
  },
  {
    n: "02",
    icon: ScanSearch,
    title: "Extract",
    copy: "AI identifies important fields",
  },
  {
    n: "03",
    icon: GitCompare,
    title: "Compare",
    copy: "Cross-document verification",
  },
  {
    n: "04",
    icon: ShieldAlert,
    title: "Detect",
    copy: "Potential inconsistencies are flagged",
  },
  {
    n: "05",
    icon: Eye,
    title: "Review",
    copy: "A human verifies the result",
  },
];

export function SolutionSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col justify-between gap-8">
      <header className="max-w-3xl stagger">
        <Eyebrow>The solution</Eyebrow>
        <SlideTitle className="mt-3">Meet LogiAI.</SlideTitle>
        <SlideLead className="mt-3">
          A focused decision-support tool that checks logistics documents against each other — then hands the call to a professional.
        </SlideLead>
      </header>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((step, i) => (
          <li
            key={step.n}
            className="relative flex flex-col rounded-2xl bg-panel p-5 shadow-card"
          >
            <span className="font-display text-kicker font-semibold tabular-nums tracking-kicker text-signal">
              {step.n}
            </span>
            <step.icon className="mt-5 size-6 text-ink" />
            <h3 className="mt-4 font-display text-lead font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 text-label leading-relaxed text-mist">{step.copy}</p>
            {i < STEPS.length - 1 ? (
              <span className="pointer-events-none absolute -right-2 top-10 hidden h-px w-4 bg-signal/50 lg:block" />
            ) : null}
          </li>
        ))}
      </ol>

      <blockquote className="rounded-2xl bg-signal-dim px-6 py-5 md:px-8">
        <p className="font-display text-title font-semibold tracking-tight text-ink">
          AI catches potential issues. Humans make the final decisions.
        </p>
        <p className="mt-2 text-body text-mist">Not an autonomous customs-clearance system. A human-in-the-loop verification layer.</p>
      </blockquote>
    </div>
  );
}
