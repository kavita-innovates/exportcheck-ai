import { Eyebrow, HypothesisTag, SlideLead, SlideTitle } from "../primitives";

const TIERS = [
  {
    name: "Starter",
    price: "₹499",
    period: "/ month",
    for: "For small businesses",
    points: ["Basic document verification", "Core comparison report", "Single-team use"],
    featured: false,
  },
  {
    name: "Professional",
    price: "₹1,499",
    period: "/ month",
    for: "For growing documentation teams",
    points: ["Higher document volume", "Advanced reports", "Exception-first review"],
    featured: true,
  },
  {
    name: "Business",
    price: "Custom",
    period: "",
    for: "For larger teams",
    points: ["API access", "Integrations", "Custom workflows"],
    featured: false,
  },
];

const FUTURE = ["API usage", "Enterprise integrations", "Custom workflows", "Advanced analytics"];

export function PricingSlide() {
  return (
    <div className="flex min-h-full flex-1 flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl stagger">
          <Eyebrow>Business model</Eyebrow>
          <SlideTitle className="mt-3">SaaS that scales with document usage.</SlideTitle>
          <SlideLead className="mt-3">Pricing below is an initial hypothesis — not yet validated with paying customers.</SlideLead>
        </div>
        <HypothesisTag />
      </header>

      <ul className="grid gap-3 lg:grid-cols-3">
        {TIERS.map((tier) => (
          <li
            key={tier.name}
            className={
              tier.featured
                ? "flex flex-col rounded-2xl bg-signal-dim p-6 ring-1 ring-signal/35"
                : "flex flex-col rounded-2xl bg-panel p-6 shadow-card"
            }
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lead font-semibold tracking-tight">{tier.name}</h3>
              <span className="text-kicker uppercase tracking-kicker text-faint">Proposed</span>
            </div>
            <p className="mt-5 font-display text-title font-semibold tracking-tight tabular-nums">
              {tier.price}
              <span className="text-lead font-medium text-mist">{tier.period}</span>
            </p>
            <p className="mt-1 text-label text-mist">{tier.for}</p>
            <ul className="mt-6 flex flex-col gap-2">
              {tier.points.map((p) => (
                <li key={p} className="text-body text-ink">
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="rounded-2xl bg-inset px-5 py-4">
        <p className="text-kicker font-medium uppercase tracking-kicker text-faint">Additional future revenue</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {FUTURE.map((item) => (
            <span key={item} className="rounded-full bg-raised px-3 py-1.5 text-label text-mist">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
