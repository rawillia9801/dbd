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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(131,152,122,0.22),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(181,155,116,0.18),transparent_30%),linear-gradient(140deg,#eef0e6_0%,#dfe7db_48%,#eee7dc_100%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl content-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.86fr] lg:px-8">
          <div className="max-w-3xl">
            <Badge>Premium breeder document infrastructure</Badge>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-[#263128] sm:text-7xl">
              DogBreederDocs.online
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-[#5d675d]">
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
            <div className="mt-10 grid gap-3 text-sm text-[#556153] sm:grid-cols-3">
              {["Puppy contracts", "Health guarantees", "Stud service and co-ownership"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#7d6445]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <Panel className="self-center p-5">
            <div className="rounded-lg border border-[#d0c1aa] bg-[linear-gradient(180deg,#f7f2e8_0%,#f0ebdf_100%)] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#7d6445]">Live assembly</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#263128]">Virginia Puppy Purchase Agreement</h2>
                </div>
                <FileSignature className="text-[#6e7d67]" />
              </div>
              <div className="mt-6 space-y-3">
                {["State overlay applied", "Deposit policy selected", "3-day vet exam window", "Transportation risk clause", "Return-first rehoming rule"].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-md border border-[#d8cfc0] bg-[#fcfaf5] px-3 py-3">
                    <span className="text-sm text-[#394538]">{item}</span>
                    <CheckCircle2 size={16} className="text-emerald-600" />
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-md border border-[#d6cbba] bg-[#fffdf8] p-5 text-[#283028]">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6e776b]">Preview</p>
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
              <span className="flex size-11 items-center justify-center rounded-md bg-[#e9e1d1] text-[#6e7d67]">{pillar.icon}</span>
              <h3 className="mt-5 text-lg font-semibold text-[#263128]">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#667063]">{pillar.description}</p>
            </Panel>
          ))}
        </div>
      </section>

      <section className="border-y border-[#d1c6b4] bg-[#f4efe5]/70">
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
            {documentTypes.map((type, index) => (
              <div
                key={type.key}
                className={`rounded-lg border p-4 ${
                  index % 3 === 0
                    ? "border-[#c4cfbf] bg-[#eef3eb]"
                    : index % 3 === 1
                      ? "border-[#d7ccb9] bg-[#f7f2e8]"
                      : "border-[#ccd5c7] bg-[#f4f6ef]"
                }`}
              >
                <p className="text-sm font-semibold text-[#263128]">{type.name}</p>
                <p className="mt-2 text-xs leading-5 text-[#6d7368]">{type.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
