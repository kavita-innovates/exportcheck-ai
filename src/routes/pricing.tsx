import { Link, createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/export/shell";
import { Disclaimer, Panel } from "@/components/export/ui";

export const Route = createFileRoute("/pricing")({ component: PricingPage });

export function PricingPage() {
  return (
    <Shell>
      <div className="flex flex-col gap-5">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">Plans · not on sale</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-navy">Free now. Paid later, if someone will pay.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Pricing has not been validated. This prototype does not collect payment.
          </p>
        </header>
        <Disclaimer>No checkout, no card form, and no claim that a paid plan is customs compliance.</Disclaimer>
        <div className="grid gap-3 lg:grid-cols-2">
          <Panel>
            <h2 className="font-display text-xl font-semibold text-navy">Free</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>Basic document pre-check</li>
              <li>Limited checks, stored in this browser</li>
              <li>Completeness report and simple suggestions</li>
            </ul>
            <Link to="/precheck" className="mt-4 inline-flex text-sm font-semibold text-teal">
              Run a pre-check
            </Link>
          </Panel>
          <Panel>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warn">Proposed, unpriced</p>
            <h2 className="mt-2 font-display text-xl font-semibold text-navy">Possible paid tools</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>Invoice and packing list comparison</li>
              <li>Detailed discrepancy reports</li>
              <li>Bulk document processing</li>
              <li>Longer history and downloadable reports</li>
            </ul>
            <p className="mt-3 text-sm text-muted">
              Comparison and downloads already work here so the workflow can be tested. They are not a billed product.
            </p>
            <Link to="/verify" className="mt-4 inline-flex text-sm font-semibold text-teal">
              Try the comparison
            </Link>
          </Panel>
        </div>
      </div>
    </Shell>
  );
}
