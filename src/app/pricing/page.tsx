import { CheckCircle2 } from "lucide-react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { LinkButton } from "@/components/ui/button";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";
import { plans } from "@/lib/constants";

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title="Plans for focused breeders, active kennels, and premium teams"
          description="Subscription scaffolding is ready for Stripe integration, plan limits, feature gates, document volume, preset volume, editable exports, and future buyer portal features."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <Panel key={plan.name} className={plan.featured ? "border-amber-300/50 p-6" : "p-6"}>
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold text-stone-50">{plan.name}</h2>
                {plan.featured ? <Badge>Most popular</Badge> : null}
              </div>
              <p className="mt-5">
                <span className="text-4xl font-semibold text-stone-50">{plan.price}</span>
                <span className="ml-2 text-sm text-stone-500">{plan.cadence}</span>
              </p>
              <p className="mt-4 min-h-20 text-sm leading-7 text-stone-400">{plan.description}</p>
              <div className="mt-6 grid gap-3">
                {plan.limits.map((limit) => (
                  <span key={limit} className="flex items-center gap-2 text-sm text-stone-300">
                    <CheckCircle2 size={16} className="text-amber-300" />
                    {limit}
                  </span>
                ))}
              </div>
              <LinkButton href="/sign-up" variant={plan.featured ? "primary" : "secondary"} className="mt-8 w-full">
                {plan.cta}
              </LinkButton>
            </Panel>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
