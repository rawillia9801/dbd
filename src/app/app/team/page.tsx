import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";

const users = [
  { name: "Avery Hart", email: "avery@roseandridge.test", role: "breeder_owner", status: "Active" },
  { name: "Morgan Lee", email: "contracts@roseandridge.test", role: "breeder_staff", status: "Invited" },
];

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Team / Users"
          title="Role-based breeder staff access"
          description="The app supports platform owners, breeder owners, and breeder staff. Elite plan team controls are scaffolded for invites, roles, and audit logging."
        />
        <Button>
          <UserPlus size={16} />
          Invite staff
        </Button>
      </div>
      <Panel className="overflow-hidden">
        <div className="divide-y divide-white/10">
          {users.map((user) => (
            <div key={user.email} className="grid gap-3 p-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="font-semibold text-stone-50">{user.name}</p>
                <p className="mt-1 text-sm text-stone-500">{user.email}</p>
              </div>
              <div className="flex gap-2">
                <Badge>{user.role}</Badge>
                <Badge className="border-white/10 bg-white/[0.04] text-stone-300">{user.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
