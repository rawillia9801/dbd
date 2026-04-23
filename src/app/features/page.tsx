import { BrainCircuit, FileArchive, FileSignature, Layers3, ShieldCheck, Workflow } from "lucide-react";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Panel, SectionHeader } from "@/components/ui/panel";

const features = [
  {
    icon: <BrainCircuit size={20} />,
    title: "Guided breeder assistant",
    copy: "Structured questions for state, document type, deposits, refunds, health guarantees, transport, registration, returns, and custom kennel policy language.",
  },
  {
    icon: <Layers3 size={20} />,
    title: "Modular template engine",
    copy: "Core sections, optional clause blocks, selected clause options, custom text injections, and state-aware overlays are stored separately.",
  },
  {
    icon: <FileSignature size={20} />,
    title: "Editable and print-ready outputs",
    copy: "Generate a structured editable version for internal review and a clean PDF-ready layout for buyer delivery.",
  },
  {
    icon: <FileArchive size={20} />,
    title: "Mother templates",
    copy: "Save reusable presets by state, document type, and placement scenario so your best language becomes your operating standard.",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Tenant-scoped SaaS model",
    copy: "Organizations, users, roles, branding, documents, presets, exports, and audit events are separated by breeder organization.",
  },
  {
    icon: <Workflow size={20} />,
    title: "Future buyer portal ready",
    copy: "The data model includes delivery queues, signing requests, sign events, and linked buyer or puppy document records for later expansion.",
  },
];

export default function FeaturesPage() {
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Platform Features"
          title="A document operating system for dog breeders"
          description="DogBreederDocs is built around the contract patterns breeders use every week, with SaaS architecture underneath for teams, subscriptions, versioning, exports, and future delivery."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Panel key={feature.title} className="p-6">
              <span className="flex size-11 items-center justify-center rounded-md bg-amber-300/10 text-amber-200">{feature.icon}</span>
              <h2 className="mt-5 text-lg font-semibold text-stone-50">{feature.title}</h2>
              <p className="mt-3 text-sm leading-7 text-stone-400">{feature.copy}</p>
            </Panel>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}
