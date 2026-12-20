import { Building2, ClipboardList, Ship, Users } from "lucide-react";
import { Eyebrow, SlideLead, SlideTitle } from "../primitives";

const SEGMENTS = [
  {
    icon: Ship,
    title: "Exporters & importers",
    copy: "Recurring shipment documentation",
  },
  {
    icon: Building2,
    title: "Freight forwarders",
    copy: "High document volumes across customers",
  },
  {
    icon: ClipboardList,
    title: "Customs / documentation professionals",
    copy: "Repetitive verification workflows",
  },
  {
    icon: Users,
    title: "Logistics operations teams",
    copy: "Need structured information and fewer manual checks",
  },
];

export function CustomersSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-8">
      <header className="max-w-3xl stagger">
        <Eyebrow>Target customers</Eyebrow>
        <SlideTitle className="mt-3">Built for businesses handling logistics paperwork every day.</SlideTitle>
        <SlideLead className="mt-3">
          Initial beachhead: small and mid-sized businesses that cannot absorb enterprise platform complexity.
        </SlideLead>
      </header>

      <ul className="grid gap-3 sm:grid-cols-2">
        {SEGMENTS.map((s) => (
          <li key={s.title} className="flex gap-4 rounded-2xl bg-panel p-5 shadow-card">
            <s.icon className="mt-0.5 size-5 shrink-0 text-signal" />
            <div>
              <h3 className="font-display text-lead font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1 text-body text-mist">{s.copy}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-inset p-5">
          <p className="text-kicker font-medium uppercase tracking-kicker text-faint">Enterprise platforms</p>
          <p className="mt-2 font-display text-lead font-semibold tracking-tight">Complex / expensive / broad</p>
          <p className="mt-1 text-label text-mist">Full logistics suites built for large teams and long implementations.</p>
        </div>
        <div className="rounded-2xl bg-signal-dim p-5 ring-1 ring-signal/30">
          <p className="text-kicker font-medium uppercase tracking-kicker text-signal">LogiAI</p>
          <p className="mt-2 font-display text-lead font-semibold tracking-tight">Focused / simple / accessible</p>
          <p className="mt-1 text-label text-mist">One painful workflow first. Invoice + packing list verification.</p>
        </div>
      </div>
    </div>
  );
}
