import { Copy, Star } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/button";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";
import { documentPresets } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export default function PresetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          eyebrow="Mother Templates"
          title="Reusable breeder presets"
          description="Save document configurations as state-specific, document-type-specific mother templates that can be edited, duplicated, and marked as defaults."
        />
        <LinkButton href="/app/create">Create from builder</LinkButton>
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        {documentPresets.map((preset) => (
          <Panel key={preset.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[#263128]">{preset.name}</h2>
                <p className="mt-2 text-sm text-[#6f756c]">{preset.documentType}</p>
              </div>
              {preset.defaultPreset ? (
                <Badge>
                  <Star size={13} />
                  Default
                </Badge>
              ) : null}
            </div>
            <div className="mt-6 grid gap-2 text-sm text-[#667063]">
              <p>State: {preset.state}</p>
              <p>Clause selections: {preset.clauses}</p>
              <p>Updated: {formatDate(preset.updatedAt)}</p>
            </div>
            <div className="mt-6 flex gap-2">
              <Button variant="secondary">Edit</Button>
              <Button variant="secondary">
                <Copy size={16} />
                Duplicate
              </Button>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
