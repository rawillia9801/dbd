import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form";
import { Panel, SectionHeader } from "@/components/ui/panel";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Settings"
        title="Organization settings and compliance posture"
        description="Operational settings for tenant profile, audit preferences, disclaimers, internal notes, and future buyer portal delivery defaults."
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel className="p-5">
          <h2 className="text-lg font-semibold text-[#263128]">Organization profile</h2>
          <form className="mt-5 grid gap-4">
            <div className="grid gap-2">
              <Label>Organization slug</Label>
              <Input defaultValue="rose-ridge-kennels" />
            </div>
            <div className="grid gap-2">
              <Label>Support email</Label>
              <Input defaultValue="contracts@dogbreederdocs.online" />
            </div>
            <Button type="button">Save organization</Button>
          </form>
        </Panel>
        <Panel className="p-5">
          <h2 className="text-lg font-semibold text-[#263128]">Legal disclaimer presentation</h2>
          <form className="mt-5 grid gap-4">
            <div className="grid gap-2">
              <Label>Document footer disclaimer</Label>
              <Textarea defaultValue="This AI-assisted breeder document is a structured drafting aid and not a substitute for legal advice from licensed counsel in the relevant jurisdiction." />
            </div>
            <Button type="button">Save disclaimer</Button>
          </form>
        </Panel>
      </div>
    </div>
  );
}
