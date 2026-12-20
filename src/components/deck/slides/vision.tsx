import { ArrowRight, Eye, FileStack, ScanSearch } from "lucide-react";
import { Logo } from "../logo";

export function VisionSlide() {
  return (
    <div className="relative flex min-h-full flex-1 overflow-hidden rounded-2xl bg-panel shadow-card">
      <img
        src="/images/port.jpg"
        alt=""
        className="absolute inset-0 size-full object-cover opacity-30 outline outline-1 -outline-offset-1 outline-white/10"
      />
      <div className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/85 to-canvas/50" />
      <div className="absolute inset-0 bg-vignette" />

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-10 p-6 md:p-10 lg:p-12">
        <Logo markClassName="size-9" wordClassName="text-xl" />

        <div className="max-w-4xl">
          <p className="font-display text-kicker font-medium uppercase tracking-kicker text-signal">Vision</p>
          <h2 className="mt-4 font-display text-display font-semibold leading-[1.05] tracking-display">
            Before a shipment moves,
            <span className="block text-signal">its documents should make sense.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lead text-mist">
            AI finds potential inconsistencies. Humans make the final decisions. Logistics documentation becomes faster,
            clearer, and less error-prone.
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { icon: FileStack, label: "Documents" },
              { icon: ScanSearch, label: "LogiAI" },
              { icon: Eye, label: "Human decision" },
            ].map((s, i, arr) => (
              <div key={s.label} className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-full bg-raised/90 px-3 py-2 shadow-card">
                  <s.icon className="size-4 text-signal" />
                  <span className="text-label font-medium">{s.label}</span>
                </div>
                {i < arr.length - 1 ? <ArrowRight className="size-4 text-faint" /> : null}
              </div>
            ))}
          </div>
          <div className="text-label text-mist">
            <p className="font-medium text-ink">Kavita Sahni</p>
            <p>Founder, LogiAI</p>
          </div>
        </div>
      </div>
    </div>
  );
}
