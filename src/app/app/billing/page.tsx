import { CheckCircle2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";
import { plans } from "@/lib/constants";
import { currentOrganization } from "@/lib/mock-data";

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Billing"
        title="Subscription-aware feature gates"
        description="Stripe subscription scaffolding for Starter, Professional, and Elite plans, including document limits, preset limits, editable exports, branding, and team access."
      />
      <Panel className="p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge>Current plan</Badge>
            <h2 className="mt-3 text-2xl font-semibold text-stone-50">{currentOrganization.plan}</h2>
            <p className="mt-2 text-sm text-stone-400">
              {currentOrganization.documentsThisMonth} of {currentOrganization.documentLimit} documents used this month.
            </p>
          </div>
          <Button>
            <CreditCard size={16} />
            Open billing portal
          </Button>
        </div>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <Panel key={plan.name} className={plan.name === currentOrganization.plan ? "border-amber-300/50 p-5" : "p-5"}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-stone-50">{plan.name}</h2>
              {plan.name === currentOrganization.plan ? <Badge>Active</Badge> : null}
            </div>
            <p className="mt-4 text-3xl font-semibold text-stone-50">{plan.price}</p>
            <div className="mt-5 grid gap-3">
              {plan.limits.map((limit) => (
                <span key={limit} className="flex items-center gap-2 text-sm text-stone-300">
                  <CheckCircle2 size={16} className="text-amber-300" />
                  {limit}
                </span>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
