import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-display text-kicker font-medium uppercase tracking-kicker text-signal",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SlideTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "font-display text-title font-semibold leading-tight tracking-tight text-ink",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function SlideLead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("max-w-3xl text-lead leading-snug text-mist", className)}>{children}</p>;
}

export function Panel({
  children,
  className,
  tone = "raised",
}: {
  children: ReactNode;
  className?: string;
  tone?: "raised" | "inset" | "paper";
}) {
  const tones = {
    raised: "bg-raised shadow-card",
    inset: "bg-inset shadow-card",
    paper: "bg-paper text-paper-ink",
  } as const;
  return <div className={cn("rounded-xl p-4 md:p-5", tones[tone], className)}>{children}</div>;
}

export function Footnote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-label leading-relaxed text-faint", className)}>{children}</p>
  );
}

export function DemoTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-caution-dim px-2.5 py-1 text-kicker font-medium uppercase tracking-kicker text-caution",
        className,
      )}
    >
      Fictional demo data
    </span>
  );
}

export function HypothesisTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-signal-dim px-2.5 py-1 text-kicker font-medium uppercase tracking-kicker text-signal",
        className,
      )}
    >
      Proposed / not validated
    </span>
  );
}

export function StatusPill({
  tone,
  children,
}: {
  tone: "ok" | "caution" | "alert" | "neutral";
  children: ReactNode;
}) {
  const styles = {
    ok: "bg-ok-dim text-ok",
    caution: "bg-caution-dim text-caution",
    alert: "bg-alert-dim text-alert",
    neutral: "bg-inset text-mist",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-label font-medium",
        styles[tone],
      )}
    >
      {children}
    </span>
  );
}

export function NumberIndex({ n }: { n: string }) {
  return (
    <span className="font-display text-kicker font-semibold tabular-nums tracking-kicker text-signal">
      {n}
    </span>
  );
}
