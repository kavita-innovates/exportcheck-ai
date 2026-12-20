import { ArrowRight, FileText, ScanSearch, ShieldCheck } from "lucide-react";
import { Logo } from "../logo";

export function CoverSlide() {
  return (
    <div className="relative flex min-h-full flex-1 overflow-hidden rounded-2xl bg-panel shadow-card">
      <img
        src="/images/port.jpg"
        alt="Quiet container terminal at blue hour"
        className="absolute inset-0 size-full object-cover opacity-45 outline outline-1 -outline-offset-1 outline-white/10"
      />
      <div className="absolute inset-0 bg-linear-to-r from-canvas via-canvas/88 to-canvas/35" />
      <div className="absolute inset-0 bg-vignette" />

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-10 p-6 md:p-10 lg:p-12">
        <div className="flex items-center justify-between gap-4">
          <Logo markClassName="size-9" wordClassName="text-xl" />
          <p className="text-label text-mist">National Startup Pitch · Early-stage / MVP</p>
        </div>

        <div className="max-w-3xl stagger">
          <p className="font-display text-kicker font-medium uppercase tracking-kicker text-signal">
            AI-powered logistics document verification
          </p>
          <h1 className="mt-4 font-display text-mega font-semibold leading-[0.95] tracking-display text-ink">
            Catch document errors
            <span className="block text-signal">before they become</span>
            logistics problems.
          </h1>
          <p className="mt-6 max-w-xl text-lead text-mist">
            Verification for exporters, importers, and logistics teams — human-in-the-loop, not autonomous clearance.
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <HeroFlow />
          <div className="text-label text-mist">
            <p className="font-medium text-ink">Kavita Sahni</p>
            <p>Founder</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroFlow() {
  const steps = [
    { icon: FileText, label: "Documents" },
    { icon: ScanSearch, label: "Verify" },
    { icon: ShieldCheck, label: "Flag or clear" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((s, i) => (
        <div key={s.label} className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-full bg-raised/90 px-3 py-2 shadow-card backdrop-blur-sm">
            <s.icon className="size-4 text-signal" />
            <span className="text-label font-medium">{s.label}</span>
          </div>
          {i < steps.length - 1 ? <ArrowRight className="size-4 text-faint" /> : null}
        </div>
      ))}
    </div>
  );
}
