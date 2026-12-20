import { cn } from "@/lib/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#121C2E" />
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="7.5"
        fill="none"
        stroke="rgb(241 244 248 / 0.14)"
      />
      <rect x="7" y="8" width="13" height="16" rx="2" fill="#0C1422" stroke="rgb(241 244 248 / 0.28)" />
      <rect x="12" y="6" width="13" height="16" rx="2" fill="#16364A" stroke="#3EC6FF" />
      <path
        d="M15.2 13.4l2.1 2.1 4.2-4.4"
        fill="none"
        stroke="#3EC6FF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display tracking-tight text-ink", className)}>
      LOGI<span className="text-signal">AI</span>
    </span>
  );
}

export function Logo({
  className,
  markClassName,
  wordClassName,
}: {
  className?: string;
  markClassName?: string;
  wordClassName?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <Mark className={cn("size-8", markClassName)} />
      <Wordmark className={cn("text-lg font-semibold", wordClassName)} />
    </div>
  );
}
