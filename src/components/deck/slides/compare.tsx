import { ArrowDown } from "lucide-react";
import { Eyebrow, SlideTitle } from "../primitives";

const TODAY = ["PDFs", "Excel", "WhatsApp", "Manual comparison", "Rechecking", "Potential errors"];
const WITH = [
  "Upload documents",
  "AI extraction",
  "Cross-document comparison",
  "Exception detection",
  "Human review",
  "Clear verification report",
];

export function CompareSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-8">
      <header className="max-w-3xl stagger">
        <Eyebrow>Current workflow vs LogiAI</Eyebrow>
        <SlideTitle className="mt-3">Replace repetitive checking with intelligent verification.</SlideTitle>
      </header>

      <div className="grid flex-1 gap-4 md:grid-cols-2">
        <Flow
          kicker="Today"
          steps={TODAY}
          tone="muted"
          lastAlert
        />
        <Flow kicker="With LogiAI" steps={WITH} tone="signal" />
      </div>

      <p className="rounded-2xl bg-panel px-6 py-5 font-display text-lead font-medium tracking-tight shadow-card md:text-title">
        LogiAI doesn’t replace the logistics professional.
        <span className="text-mist"> It helps them focus on exceptions instead of checking everything manually.</span>
      </p>
    </div>
  );
}

function Flow({
  kicker,
  steps,
  tone,
  lastAlert,
}: {
  kicker: string;
  steps: string[];
  tone: "muted" | "signal";
  lastAlert?: boolean;
}) {
  return (
    <div className="flex flex-col rounded-2xl bg-panel p-5 shadow-card md:p-6">
      <p
        className={
          tone === "signal"
            ? "text-kicker font-medium uppercase tracking-kicker text-signal"
            : "text-kicker font-medium uppercase tracking-kicker text-faint"
        }
      >
        {kicker}
      </p>
      <ol className="mt-5 flex flex-1 flex-col">
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          return (
            <li key={step} className="flex flex-col items-start">
              <div
                className={
                  isLast && lastAlert
                    ? "rounded-lg bg-alert-dim px-3 py-2 text-body font-medium text-alert"
                    : isLast && tone === "signal"
                      ? "rounded-lg bg-ok-dim px-3 py-2 text-body font-medium text-ok"
                      : "rounded-lg bg-raised px-3 py-2 text-body"
                }
              >
                {step}
              </div>
              {i < steps.length - 1 ? (
                <ArrowDown className="my-1.5 ml-3 size-4 text-faint" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
