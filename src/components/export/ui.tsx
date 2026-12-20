import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Confidence, RowStatus } from "@/lib/export/model";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#0B1F3A" />
      <rect x="8" y="7" width="12" height="16" rx="1.5" fill="#F7F8FA" />
      <path d="M11 12h6M11 15.5h6M11 19h4" stroke="#0B1F3A" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="22" cy="21" r="5" fill="#0F766E" />
      <path d="M20 21.1l1.3 1.3 2.6-2.8" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Disclaimer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("rounded-lg bg-warn-soft px-3 py-2 text-sm leading-relaxed text-warn", className)}>
      {children}
    </p>
  );
}

export function StatusBadge({ status }: { status: RowStatus | "approved" | "needs-review" | Confidence }) {
  const map: Record<string, string> = {
    match: "bg-ok-soft text-ok",
    discrepancy: "bg-bad-soft text-bad",
    review: "bg-warn-soft text-warn",
    approved: "bg-ok-soft text-ok",
    "needs-review": "bg-warn-soft text-warn",
    high: "bg-ok-soft text-ok",
    medium: "bg-paper text-navy",
    low: "bg-warn-soft text-warn",
    unreadable: "bg-warn-soft text-warn",
    missing: "bg-paper text-muted",
  };
  const label: Record<string, string> = {
    match: "Match",
    discrepancy: "Discrepancy",
    review: "Needs review",
    approved: "Reviewed",
    "needs-review": "Needs review",
    high: "Clear",
    medium: "Confirm",
    low: "Uncertain",
    unreadable: "Unreadable",
    missing: "Not found",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", map[status])}>
      {label[status] ?? status}
    </span>
  );
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("rounded-xl bg-card p-4 shadow-card sm:p-5", className)}>{children}</section>;
}

export function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-lg bg-navy px-4 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-lg bg-card px-4 text-sm font-semibold text-navy shadow-card transition-colors duration-150 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
    >
      {children}
    </button>
  );
}
