import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Maximize,
  Minimize,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";
import { SLIDES } from "./slides";

const LAST = SLIDES.length - 1;

function readHash(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.location.hash.replace("#", "");
  const n = Number.parseInt(raw, 10);
  if (Number.isFinite(n) && n >= 1 && n <= SLIDES.length) return n - 1;
  return 0;
}

export function Deck() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [overview, setOverview] = useState(false);
  const [hint, setHint] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const touchX = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const skipClick = useRef(false);

  useEffect(() => {
    setIndex(readHash());
    function onHash() {
      setIndex(readHash());
    }
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((next: number, direction?: 1 | -1) => {
    const clamped = Math.max(0, Math.min(LAST, next));
    setDir(direction ?? (clamped >= index ? 1 : -1));
    setIndex(clamped);
    setOverview(false);
    setHint(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${clamped + 1}`);
    }
  }, [index]);

  const next = useCallback(() => go(index + 1, 1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown" || e.key === "n") {
        e.preventDefault();
        if (overview) setOverview(false);
        else next();
      } else if (e.key === "ArrowLeft" || e.key === "Backspace" || e.key === "PageUp" || e.key === "p") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        e.preventDefault();
        go(0, -1);
      } else if (e.key === "End") {
        e.preventDefault();
        go(LAST, 1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        setOverview((o) => !o);
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setOverview((o) => !o);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, next, prev, overview]);

  useEffect(() => {
    function onFs() {
      setFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  function toggleFullscreen() {
    const el = rootRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen();
  }

  const slide = SLIDES[index];
  const Slide = slide.Component;

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-dvh flex-col bg-canvas text-ink"
      onTouchStart={(e) => {
        touchX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        touchX.current = null;
        if (start == null) return;
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) < 56) return;
        skipClick.current = true;
        if (dx < 0) next();
        else prev();
      }}
    >
      <a
        href="#slide-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-raised focus:px-3 focus:py-2 focus:text-label"
      >
        Skip to slide
      </a>

      <header className="relative z-20 flex items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Logo />
        <p className="hidden text-label text-mist md:block">{slide.takeaway}</p>
        <p className="font-display text-label tabular-nums text-mist">
          <span className="text-ink">{slide.number}</span>
          <span className="text-faint"> / 13</span>
        </p>
      </header>

      <div
        className="h-px w-full bg-line"
        aria-hidden="true"
      >
        <div
          className="h-px bg-signal transition-[width] duration-300 ease-out"
          style={{ width: `${((index + 1) / SLIDES.length) * 100}%` }}
        />
      </div>

      <main
        id="slide-content"
        className="relative flex min-h-0 flex-1 flex-col"
        aria-live="polite"
        aria-atomic="true"
      >
        {overview ? (
          <Overview index={index} onPick={(i) => go(i)} onClose={() => setOverview(false)} />
        ) : (
          <div className="relative flex min-h-0 flex-1">
            <button
              type="button"
              aria-label="Previous slide"
              className="absolute inset-y-0 left-0 z-10 hidden w-[12%] min-w-10 cursor-w-resize bg-transparent md:block"
              onClick={() => {
                if (skipClick.current) {
                  skipClick.current = false;
                  return;
                }
                prev();
              }}
              disabled={index === 0}
            />
            <button
              type="button"
              aria-label="Next slide"
              className="absolute inset-y-0 right-0 z-10 hidden w-[20%] min-w-10 cursor-e-resize bg-transparent md:block"
              onClick={() => {
                if (skipClick.current) {
                  skipClick.current = false;
                  return;
                }
                next();
              }}
              disabled={index === LAST}
            />
            <section
              key={slide.id}
              role="region"
              aria-roledescription="slide"
              aria-label={`Slide ${slide.number} of 13: ${slide.title}`}
              className={cn(
                "relative z-0 mx-auto flex w-full max-w-7xl flex-1 flex-col overflow-y-auto px-5 py-6 md:px-10 md:py-8 lg:px-14",
                dir === 1 ? "deck-enter" : "deck-enter-back",
              )}
            >
              <Slide />
            </section>
          </div>
        )}
      </main>

      <footer className="relative z-20 flex items-center justify-between gap-3 border-t border-line px-3 py-2.5 md:px-6">
        <div className="flex items-center gap-1">
          <IconBtn label="Previous" onClick={prev} disabled={index === 0}>
            <ChevronLeft className="size-5" />
          </IconBtn>
          <IconBtn label="Next" onClick={next} disabled={index === LAST}>
            <ChevronRight className="size-5" />
          </IconBtn>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 overflow-x-auto px-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${s.number}: ${s.title}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              className={cn(
                "h-1.5 shrink-0 rounded-full transition-[width,background-color] duration-200",
                i === index ? "w-6 bg-signal" : "w-1.5 bg-line-strong hover:bg-mist",
              )}
            />
          ))}
        </div>

        <div className="flex items-center gap-1">
          <IconBtn label={overview ? "Close overview" : "Slide overview"} onClick={() => setOverview((o) => !o)}>
            {overview ? <X className="size-5" /> : <Grid2x2 className="size-5" />}
          </IconBtn>
          <IconBtn label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"} onClick={toggleFullscreen}>
            {fullscreen ? <Minimize className="size-5" /> : <Maximize className="size-5" />}
          </IconBtn>
        </div>
      </footer>

      {hint && index === 0 && !overview ? (
        <p className="pointer-events-none absolute bottom-16 left-1/2 z-30 hidden -translate-x-1/2 rounded-full bg-raised px-3 py-1.5 text-label text-mist shadow-card md:block">
          Use arrows, swipe, or click to present
        </p>
      ) : null}
    </div>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  disabled,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex size-11 items-center justify-center rounded-md text-mist transition-colors duration-150 hover:bg-raised hover:text-ink disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Overview({
  index,
  onPick,
  onClose,
}: {
  index: number;
  onPick: (i: number) => void;
  onClose: () => void;
}) {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 overflow-y-auto px-5 py-6 md:px-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-kicker font-medium uppercase tracking-kicker text-signal">Overview</p>
          <h2 className="mt-2 font-display text-title font-semibold tracking-tight">All 13 slides</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-3 py-2 text-label text-mist hover:bg-raised hover:text-ink"
        >
          Close
        </button>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SLIDES.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onPick(i)}
              className={cn(
                "flex w-full flex-col items-start rounded-xl bg-raised p-4 text-left shadow-card transition-colors duration-150 hover:bg-inset",
                i === index && "ring-1 ring-signal",
              )}
            >
              <span className="font-display text-kicker tabular-nums tracking-kicker text-signal">{s.number}</span>
              <span className="mt-2 font-display text-lead font-semibold tracking-tight">{s.title}</span>
              <span className="mt-1 line-clamp-2 text-label text-mist">{s.takeaway}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
