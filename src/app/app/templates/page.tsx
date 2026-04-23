import { Layers3 } from "lucide-react";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";
import { documentTypes } from "@/lib/constants";
import { stateOverlays, templatesByType } from "@/lib/document-templates";

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="State Rules / Template Library"
        title="Modular template inventory"
        description="Inspect document types, required sections, optional clause blocks, and state-aware overlays. This area is ready for platform-owner editing and breeder-visible template transparency."
      />
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel className="overflow-hidden">
          <div className="border-b border-white/10 p-5">
            <h2 className="text-lg font-semibold text-stone-50">Document templates</h2>
          </div>
          <div className="divide-y divide-white/10">
            {documentTypes.map((type) => {
              const template = templatesByType[type.key];
              return (
                <div key={type.key} className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Layers3 size={16} className="text-amber-300" />
                    <h3 className="font-semibold text-stone-50">{type.name}</h3>
                    <Badge>{type.category}</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-stone-400">{type.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {template.sections.map((section) => (
                      <Badge key={section.id} className="border-white/10 bg-white/[0.04] text-stone-300">
                        {section.title}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
        <Panel className="p-5">
          <h2 className="text-lg font-semibold text-stone-50">State overlays</h2>
          <div className="mt-5 grid gap-4">
            {stateOverlays.map((overlay) => (
              <div key={overlay.state} className="rounded-lg border border-white/10 bg-black/20 p-4">
                <h3 className="font-semibold text-stone-100">{overlay.state}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-400">{overlay.notice}</p>
                <Badge className="mt-3">{overlay.clauses.length} overlay clause</Badge>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
