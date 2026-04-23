import { DocumentBuilder } from "@/components/document/document-builder";
import { SectionHeader } from "@/components/ui/panel";

export default function CreateDocumentPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Create Document"
        title="Guided state-aware contract builder"
        description="Choose the state and breeder document type, answer structured questions, preview the assembled agreement, then save drafts, presets, editable output, and PDF-ready exports."
      />
      <DocumentBuilder />
    </div>
  );
}
