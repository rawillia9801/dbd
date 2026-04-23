import { CalendarClock, Mail, MessageSquare } from "lucide-react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form";
import { Panel, SectionHeader } from "@/components/ui/panel";

export default function DemoPage() {
  return (
    <MarketingShell>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <SectionHeader
            eyebrow="Demo / Contact"
            title="See the breeder document workflow"
            description="Tell us about your kennel, your states, and the document set you want to operationalize. The first build is ready for serious breeder SaaS development."
          />
          <div className="mt-8 grid gap-4">
            {[
              { icon: <CalendarClock size={18} />, text: "Walk through the Create Document workflow" },
              { icon: <MessageSquare size={18} />, text: "Review clause options and mother templates" },
              { icon: <Mail size={18} />, text: "Plan Stripe, Supabase, and buyer portal rollout" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 text-stone-300">
                <span className="flex size-9 items-center justify-center rounded-md bg-amber-300/10 text-amber-200">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
        <Panel className="p-6">
          <form className="grid gap-5">
            <div className="grid gap-2">
              <Label>Breeder business name</Label>
              <Input placeholder="Rose & Ridge Kennels" />
            </div>
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input type="email" placeholder="owner@kennel.com" />
            </div>
            <div className="grid gap-2">
              <Label>Primary state and document needs</Label>
              <Textarea placeholder="Virginia puppy purchase agreement, health guarantee, deposit agreement, limited registration..." />
            </div>
            <Button type="button">Request demo</Button>
          </form>
        </Panel>
      </section>
    </MarketingShell>
  );
}
