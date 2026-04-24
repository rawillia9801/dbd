import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";
import { Panel, SectionHeader } from "@/components/ui/panel";
import { usStates } from "@/lib/constants";
import { currentOrganization } from "@/lib/mock-data";

export default function BrandDefaultsPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Brand & Defaults"
        title="Breeder identity, policy defaults, and document branding"
        description="Manage kennel profile language, signature blocks, standard guarantee defaults, payment defaults, return policy, transportation language, and PDF footer presentation."
      />
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel className="p-5">
          <h2 className="text-lg font-semibold text-[#263128]">Branding</h2>
          <form className="mt-5 grid gap-4">
            <div className="grid gap-2">
              <Label>Breeder business name</Label>
              <Input defaultValue={currentOrganization.name} />
            </div>
            <div className="grid gap-2">
              <Label>Kennel name</Label>
              <Input defaultValue="Rose & Ridge" />
            </div>
            <div className="grid gap-2">
              <Label>Primary state</Label>
              <Select defaultValue={currentOrganization.state}>
                {usStates.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Signature block</Label>
              <Textarea defaultValue={"Rose & Ridge Kennels\nOwner: Avery Hart\ncontracts@dogbreederdocs.online"} />
            </div>
            <Button type="button">Save branding</Button>
          </form>
        </Panel>
        <Panel className="p-5">
          <h2 className="text-lg font-semibold text-[#263128]">Reusable policy defaults</h2>
          <form className="mt-5 grid gap-4">
            <div className="grid gap-2">
              <Label>Standard guarantee default</Label>
              <Textarea defaultValue="Buyer must complete a veterinary exam within three business days and notify breeder immediately of any material finding." />
            </div>
            <div className="grid gap-2">
              <Label>Payment plan default</Label>
              <Textarea defaultValue="Balances must clear before transfer. Late payments may result in cancellation, boarding fees, or release of the puppy to another approved home." />
            </div>
            <div className="grid gap-2">
              <Label>Return policy default</Label>
              <Textarea defaultValue="Buyer must contact breeder before transfer, surrender, resale, or rehoming. Breeder receives first right of refusal where permitted." />
            </div>
            <Button type="button">Save defaults</Button>
          </form>
        </Panel>
      </div>
    </div>
  );
}
