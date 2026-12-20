import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/cn";
import { useExportStore } from "@/lib/export/store";
import { Mark } from "./ui";

const LINKS = [
  { to: "/", label: "Dashboard" },
  { to: "/precheck", label: "Pre-check" },
  { to: "/verify", label: "Compare" },
  { to: "/pricing", label: "Plans" },
] as const;

export function useExportReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void Promise.resolve(useExportStore.persist.rehydrate()).then(() => setReady(true));
  }, []);
  return ready;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <Link to="/" className="mr-auto flex items-center gap-2.5">
            <Mark />
            <span>
              <span className="block font-display text-base font-semibold tracking-tight text-navy">
                ExportCheck
              </span>
              <span className="block text-xs text-muted">Working name · document pre-check</span>
            </span>
          </Link>
          <nav className="flex w-full gap-1 overflow-x-auto sm:w-auto">
            {LINKS.map((link) => {
              const active = link.to === "/" ? pathname === "/" : pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium",
                    active ? "bg-navy text-white" : "text-muted hover:bg-paper hover:text-navy",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">{children}</main>
      <footer className="mx-auto max-w-6xl px-4 pb-8 text-xs leading-relaxed text-muted">
        Preliminary document check only. ExportCheck does not approve documents for customs, banking, or legal use.
        Uploaded files stay in this browser and are not published.
      </footer>
    </div>
  );
}
