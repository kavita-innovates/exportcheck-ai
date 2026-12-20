import { AlertTriangle, FileText, Package } from "lucide-react";
import { DemoTag, Eyebrow, SlideLead, SlideTitle, StatusPill } from "../primitives";

export function ExampleSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl stagger">
          <Eyebrow>Product example</Eyebrow>
          <SlideTitle className="mt-3">See the problem in seconds.</SlideTitle>
          <SlideLead className="mt-3">Two documents. Same shipment. Two disagreements the eye is trained to miss under time pressure.</SlideLead>
        </div>
        <DemoTag />
      </header>

      <div className="grid flex-1 gap-4 lg:grid-cols-3">
        <DocCard
          icon={FileText}
          kind="Commercial Invoice"
          fields={[
            ["Product", "Cotton Shirts"],
            ["Quantity", "500 cartons"],
            ["Value", "$12,000"],
          ]}
        />
        <DocCard
          icon={Package}
          kind="Packing List"
          fields={[
            ["Product", "Cotton T-Shirts"],
            ["Quantity", "450 cartons"],
            ["Value", "$12,000"],
          ]}
        />

        <aside className="flex flex-col rounded-2xl bg-panel p-5 shadow-card md:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-lead font-semibold tracking-tight">LogiAI result</p>
            <StatusPill tone="caution">
              <AlertTriangle className="size-3.5" />
              2 issues
            </StatusPill>
          </div>

          <ul className="mt-5 flex flex-1 flex-col gap-3">
            <Issue
              label="Quantity"
              left="Invoice: 500"
              right="Packing List: 450"
            />
            <Issue
              label="Product description"
              left="Invoice: Cotton Shirts"
              right="Packing List: Cotton T-Shirts"
            />
          </ul>

          <p className="mt-4 rounded-lg bg-caution-dim px-3 py-2.5 text-label font-medium text-caution">
            Review before submission
          </p>
        </aside>
      </div>
    </div>
  );
}

function DocCard({
  icon: Icon,
  kind,
  fields,
}: {
  icon: typeof FileText;
  kind: string;
  fields: [string, string][];
}) {
  return (
    <article className="flex flex-col rounded-2xl bg-paper p-5 text-paper-ink shadow-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="size-4" />
          <h3 className="text-label font-semibold uppercase tracking-kicker">{kind}</h3>
        </div>
        <span className="text-kicker uppercase tracking-kicker text-paper-ink/50">Demo</span>
      </div>
      <div className="mt-5 space-y-3 border-t border-paper-ink/10 pt-4">
        {fields.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-3">
            <span className="text-label text-paper-ink/55">{k}</span>
            <span className="font-medium tabular-nums">{v}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

function Issue({ label, left, right }: { label: string; left: string; right: string }) {
  return (
    <li className="rounded-xl bg-inset p-3.5">
      <p className="text-label font-medium text-caution">{label}</p>
      <p className="mt-1.5 text-label text-mist">{left}</p>
      <p className="text-label text-mist">{right}</p>
    </li>
  );
}
