import { Download, FileText, History } from "lucide-react";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";
import { Button, LinkButton } from "@/components/ui/button";
import { Select } from "@/components/ui/form";
import { documentTypes, usStates } from "@/lib/constants";
import { generatedDocuments } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function LibraryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Document Library"
          title="Generated documents, drafts, versions, and exports"
          description="Tenant-scoped records for every generated breeder document, including state, document type, status, presets, versions, and export artifacts."
        />
        <LinkButton href="/app/create">Create Document</LinkButton>
      </div>
      <Panel className="p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <Select defaultValue="">
            <option value="">All states</option>
            {usStates.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </Select>
          <Select defaultValue="">
            <option value="">All document types</option>
            {documentTypes.map((type) => (
              <option key={type.key}>{type.name}</option>
            ))}
          </Select>
          <Select defaultValue="">
            <option value="">All statuses</option>
            <option>draft</option>
            <option>in_review</option>
            <option>finalized</option>
          </Select>
          <Select defaultValue="">
            <option value="">Generated and presets</option>
            <option>Generated documents</option>
            <option>Preset-backed</option>
          </Select>
        </div>
      </Panel>
      <Panel className="overflow-hidden">
        <div className="divide-y divide-[#e1d8ca]">
          {generatedDocuments.map((document) => (
            <div key={document.id} className="grid gap-4 p-5 xl:grid-cols-[1fr_auto] xl:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold text-[#263128]">{document.title}</h2>
                  <Badge>{document.status}</Badge>
                </div>
                <p className="mt-2 text-sm text-[#6f756c]">
                  {document.type} - {document.state} - version {document.version} - updated {formatDate(document.updatedAt)}
                </p>
                {document.preset ? <p className="mt-2 text-sm text-[#7d6445]">Preset: {document.preset}</p> : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary">
                  <FileText size={16} />
                  Open
                </Button>
                <Button variant="secondary">
                  <History size={16} />
                  Versions
                </Button>
                <Button>
                  <Download size={16} />
                  Export
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
