import { Eyebrow, Footnote, SlideLead, SlideTitle } from "../primitives";

type Dot = {
  label: string;
  x: number;
  y: number;
  featured?: boolean;
};

const DOTS: Dot[] = [
  { label: "PDFs + manual checking", x: 22, y: 28 },
  { label: "Excel / spreadsheets", x: 40, y: 34 },
  { label: "Logistics management platforms", x: 72, y: 38 },
  { label: "Enterprise logistics platforms", x: 88, y: 48 },
  { label: "General AI tools", x: 42, y: 70 },
  { label: "Document AI platforms", x: 62, y: 78 },
  { label: "LogiAI", x: 22, y: 84, featured: true },
];

export function LandscapeSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-5">
      <header className="max-w-3xl stagger">
        <Eyebrow>Competitive landscape</Eyebrow>
        <SlideTitle className="mt-3">We are not building another logistics ERP.</SlideTitle>
        <SlideLead className="mt-3">
          LogiAI sits at focused workflow × AI-assisted verification — a wedge, not a suite.
        </SlideLead>
      </header>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1.35fr)_18rem]">
        <div className="flex min-h-72 flex-col rounded-2xl bg-panel p-4 shadow-card md:p-5">
          <div className="relative min-h-64 flex-1 rounded-lg border border-line bg-grid">
            <span className="absolute left-3 top-3 text-kicker uppercase tracking-kicker text-faint">
              AI-assisted
            </span>
            <span className="absolute bottom-3 left-3 text-kicker uppercase tracking-kicker text-faint">
              Manual
            </span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-line" />
            {DOTS.map((dot) => (
              <div
                key={dot.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${dot.x}%`, bottom: `${dot.y}%` }}
              >
                <span
                  className={
                    dot.featured
                      ? "block size-3.5 rounded-full bg-signal shadow-[0_0_0_6px_rgb(62_198_255_/_0.22)]"
                      : "block size-2.5 rounded-full bg-mist"
                  }
                  title={dot.label}
                />
                {dot.featured ? (
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-signal-dim px-2 py-0.5 text-kicker font-semibold text-signal">
                    LogiAI
                  </span>
                ) : null}
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between px-1">
            <span className="text-kicker uppercase tracking-kicker text-faint">Focused workflow</span>
            <span className="text-kicker uppercase tracking-kicker text-faint">Full logistics platform</span>
          </div>
        </div>

        <ul className="flex flex-col justify-center gap-2.5 rounded-2xl bg-panel p-5 shadow-card">
          {DOTS.map((dot) => (
            <li key={dot.label} className="flex items-center gap-3">
              <span
                className={
                  dot.featured
                    ? "size-2.5 shrink-0 rounded-full bg-signal"
                    : "size-2 shrink-0 rounded-full bg-mist"
                }
              />
              <span className={dot.featured ? "text-body font-semibold text-ink" : "text-label text-mist"}>
                {dot.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Footnote>
        Competitive positioning is based on publicly observable product categories and should be validated further. This
        map does not claim current superiority over any named category.
      </Footnote>
    </div>
  );
}
