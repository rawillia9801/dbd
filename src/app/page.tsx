import { ArrowRight, CheckCircle2, FileSignature, Library, Map, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Badge, Panel, SectionHeader } from "@/components/ui/panel";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { documentTypes } from "@/lib/constants";

const pillars = [
  {
    icon: <Map size={20} />,
    title: "State-aware drafting",
    description: "Start with the state, then apply breeder-specific overlays, notices, and clause rules to the selected document.",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Guided AI workflow",
    description: "A structured assistant asks the questions a breeder actually needs answered, section by section.",
  },
  {
    icon: <Library size={20} />,
    title: "Reusable mother templates",
    description: "Save your best contract configuration once, duplicate it, version it, and reuse it across litters.",
  },
];

export default function Home() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,190,87,0.18),transparent_34%),linear-gradient(140deg,#090806_0%,#17110b_46%,#090806_100%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl content-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.86fr] lg:px-8">
          <div className="max-w-3xl">
            <Badge>Premium breeder document infrastructure</Badge>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-stone-50 sm:text-7xl">
              DogBreederDocs.online
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-stone-300">
              State-aware contracts, AI-guided clause selection, editable breeder documents, PDF exports, and reusable mother templates for serious kennel operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/sign-up">
                Start your document system
                <ArrowRight size={16} />
              </LinkButton>
              <LinkButton href="/demo" variant="secondary">
                Book a breeder demo
              </LinkButton>
            </div>
            <div className="mt-10 grid gap-3 text-sm text-stone-300 sm:grid-cols-3">
              {["Puppy contracts", "Health guarantees", "Stud service and co-ownership"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-amber-300" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <Panel className="self-center p-5">
            <div className="rounded-lg border border-amber-300/20 bg-black/30 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Live assembly</p>
                  <h2 className="mt-2 text-2xl font-semibold text-stone-50">Virginia Puppy Purchase Agreement</h2>
                </div>
                <FileSignature className="text-amber-200" />
              </div>
              <div className="mt-6 space-y-3">
                {["State overlay applied", "Deposit policy selected", "3-day vet exam window", "Transportation risk clause", "Return-first rehoming rule"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.04] px-3 py-3">
                    <span className="text-sm text-stone-200">{item}</span>
                    <CheckCircle2 size={16} className="text-emerald-300" />
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-md bg-[#f6efe1] p-5 text-stone-950">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600">Preview</p>
                <p className="mt-3 text-sm leading-7">
                  Buyer agrees to complete the veterinary exam window, comply with the breeder care plan, and provide written notice before any transfer, rehoming, or surrender.
                </p>
              </div>
            </div>
          </Panel>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Built for breeders"
          title="Not a generic template library"
          description="Every workflow starts from breeder operations: deposits, litter timing, pickup windows, registration rights, health guarantee remedies, transportation risk, and return requirements."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Panel key={pillar.title} className="p-6">
              <span className="flex size-11 items-center justify-center rounded-md bg-amber-300/10 text-amber-200">{pillar.icon}</span>
              <h3 className="mt-5 text-lg font-semibold text-stone-50">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-400">{pillar.description}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="First document library"
              title="Thirteen breeder-specific document types"
              description="The foundation is modular so new document types, sections, state overlays, and premium clause options can be added without rewriting the builder."
            />
            <LinkButton href="/features" variant="secondary">
              Explore features
            </LinkButton>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {documentTypes.map((type) => (
              <div key={type.key} className="rounded-lg border border-white/10 bg-black/20 p-4">
                <p className="text-sm font-semibold text-stone-100">{type.name}</p>
                <p className="mt-2 text-xs leading-5 text-stone-500">{type.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
