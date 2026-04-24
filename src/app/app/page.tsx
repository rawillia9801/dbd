import { FileArchive, FileSignature, Layers3, Users } from "lucide-react";
import { StatCard } from "@/components/app-shell/stat-card";
import { LinkButton } from "@/components/ui/button";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";
import { auditHighlights, currentOrganization, generatedDocuments } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Dashboard"
          title="Breeder document command center"
          description="Track generation volume, drafts, finalized agreements, presets, exports, and subscription gates for your tenant."
        />
        <LinkButton href="/app/create">Create Document</LinkButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Documents this month" value={`${currentOrganization.documentsThisMonth}/${currentOrganization.documentLimit}`} detail="Professional subscription volume" icon={<FileSignature size={18} />} />
        <StatCard label="Active presets" value="12" detail={`${currentOrganization.presetLimit} mother templates allowed`} icon={<FileArchive size={18} />} />
        <StatCard label="State overlays" value="5" detail="Virginia, Tennessee, Florida, California, Texas" icon={<Layers3 size={18} />} />
        <StatCard label="Team seats" value="2" detail="Owner plus future staff role" icon={<Users size={18} />} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <Panel className="overflow-hidden">
          <div className="border-b border-[#d3c9b8] p-5">
            <h2 className="text-lg font-semibold text-[#263128]">Recent documents</h2>
          </div>
          <div className="divide-y divide-[#e1d8ca]">
            {generatedDocuments.map((document) => (
              <div key={document.id} className="grid gap-3 p-5 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="font-semibold text-[#263128]">{document.title}</p>
                  <p className="mt-1 text-sm text-[#6f756c]">
                    {document.type} - {document.state} - Version {document.version} - {formatDate(document.updatedAt)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge>{document.status}</Badge>
                  {document.exports.map((item) => (
                    <Badge key={item} className="border-[#ccd2c8] bg-[#eef3eb] text-[#536552]">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel className="p-5">
          <h2 className="text-lg font-semibold text-[#263128]">Audit highlights</h2>
          <div className="mt-5 grid gap-3">
            {auditHighlights.map((item) => (
              <div key={item} className="rounded-md border border-[#d7cdbc] bg-[#fdfaf4] p-3 text-sm leading-6 text-[#5f675e]">
                {item}
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
