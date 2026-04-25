"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Check,
  ChevronRight,
  ClipboardSignature,
  CreditCard,
  FileText,
  Globe2,
  HeartHandshake,
  LayoutDashboard,
  Map,
  MessageCircle,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
  Lock,
  TrendingUp,
  FileSignature,
  Library,
  Scale,
  Download,
  Copy,
  Eye,
  CheckCircle2,
  Send,
  X,
  Minimize2,
  PlayCircle,
  Settings,
  UserCircle,
  ExternalLink,
  Layers,
  BookOpen,
  Award,
  Clock,
  AlertCircle,
} from "lucide-react";

const ASSISTANT_NAME = "BreederBuddy AI";
const SITE_NAME = "DogBreederDocs";

const documentTypes = [
  { key: "puppy-purchase", name: "Puppy Purchase Agreement", category: "Sales & Transfer" },
  { key: "health-guarantee", name: "Health Guarantee", category: "Health & Warranty" },
  { key: "deposit-agreement", name: "Deposit Agreement", category: "Financial" },
  { key: "stud-service", name: "Stud Service Contract", category: "Breeding" },
  { key: "co-ownership", name: "Co-Ownership Agreement", category: "Breeding" },
  { key: "buyer-application", name: "Buyer Application Form", category: "Intake" },
  { key: "transport-waiver", name: "Transport Risk Waiver", category: "Logistics" },
  { key: "return-policy", name: "Return & Rehoming Policy", category: "Sales & Transfer" },
  { key: "payment-plan", name: "Payment Plan Agreement", category: "Financial" },
  { key: "spay-neuter", name: "Spay/Neuter Agreement", category: "Health & Warranty" },
  { key: "guardian-home", name: "Guardian Home Contract", category: "Breeding" },
  { key: "boarding-agreement", name: "Boarding Agreement", category: "Services" },
  { key: "photo-release", name: "Photo & Media Release", category: "Admin" },
];

const pillars = [
  {
    icon: Map,
    title: "State-aware drafting",
    text: "Start with the state, then apply breeder-specific overlays, notices, and clause rules to every document — automatically.",
    accent: "#2F4F3E",
    badge: "Smart",
  },
  {
    icon: Sparkles,
    title: "Guided AI workflow",
    text: "A structured assistant asks the real questions section by section — deposits, litter timing, pickup windows, registration rights.",
    accent: "#5A7A6A",
    badge: "AI",
  },
  {
    icon: Library,
    title: "Reusable templates",
    text: "Save your best contract configuration once, duplicate it, version it, and reuse it across litters and breeding programs.",
    accent: "#C6A96B",
    badge: "System",
  },
  {
    icon: Scale,
    title: "Legal clause library",
    text: "Health guarantee remedies, transportation risk, return requirements, and rehoming clauses built by breeder-focused legal teams.",
    accent: "#7A9A8A",
    badge: "Legal",
  },
];

const features = [
  "State-specific overlays",
  "PDF export & download",
  "E-signature ready",
  "Clause library access",
  "Mother template system",
  "Buyer application forms",
  "Document versioning",
  `${ASSISTANT_NAME} guidance`,
];

const pricing = [
  {
    name: "Starter Docs",
    price: "$19",
    description: "For breeders who need clean, professional contracts without the complexity.",
    features: ["5 document types", "PDF export", "Basic state overlays", "Buyer application form"],
  },
  {
    name: "Pro Documents",
    price: "$39",
    description: "For breeders who want a complete, legally-thoughtful document system with AI guidance.",
    features: ["All 13 document types", "Full clause library", "Mother templates", `${ASSISTANT_NAME} drafting`],
    highlighted: true,
  },
  {
    name: "Full System",
    price: "$99",
    description: "Documents plus the full Dog Breeder OS: puppy tracking, buyer portal, website, and payments.",
    features: ["Everything in Pro", "Breeder OS included", "Buyer portal access", "Breeder website"],
  },
];

const stats = [
  { value: "13", label: "Document Types" },
  { value: "50+", label: "US States Covered" },
  { value: "180+", label: "Legal Clauses" },
  { value: "4.9★", label: "Avg. Rating" },
];

const testimonials = [
  {
    quote: "I used to send buyers a Word doc I found online. Now every contract is state-specific, professionally formatted, and signed before pickup.",
    name: "Amanda K.",
    role: "German Shepherd Breeder · Virginia",
    initials: "AK",
  },
  {
    quote: "The health guarantee template alone saved me three disputes. Having the right clauses in writing changes everything.",
    name: "Tom H.",
    role: "Labrador Breeder · Colorado",
    initials: "TH",
  },
  {
    quote: "My buyers trust me more because my paperwork looks more professional than breeders I've seen charging twice as much.",
    name: "Dana W.",
    role: "Doodle Breeder · North Carolina",
    initials: "DW",
  },
];

const builderClauses = [
  { label: "State overlay applied", done: true },
  { label: "Deposit policy selected", done: true },
  { label: "3-day vet exam window", done: true },
  { label: "Transportation risk clause", done: true },
  { label: "Return-first rehoming rule", done: true },
  { label: "Health guarantee remedy", done: false },
  { label: "Registration rights", done: false },
];

const initialMessages = [
  {
    role: "assistant",
    text: `Hi! I'm ${ASSISTANT_NAME}. I can guide you through drafting contracts, selecting state-specific clauses, and building reusable document templates for your program.`,
  },
  {
    role: "assistant",
    text: `Try asking: "Help me build a puppy purchase contract for Texas" or "What clauses do I need for a health guarantee?"`,
  },
];

export default function DogBreederDocsPage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [activeClause, setActiveClause] = useState(null);

  function sendMessage() {
    const clean = chatInput.trim();
    if (!clean) return;
    setMessages((cur) => [
      ...cur,
      { role: "user", text: clean },
      {
        role: "assistant",
        text: "Great question. In the live system, I can read your breeder state, document selections, and template library to give you clause-specific guidance and draft the right language for your program.",
      },
    ]);
    setChatInput("");
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F7F3] text-[#1F2933]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,800;1,9..144,300;1,9..144,600&family=DM+Sans:wght@400;500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }
        body { font-family: 'DM Sans', sans-serif; }
        .font-display { font-family: 'Fraunces', serif; }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-8px) rotate(1deg); }
          66% { transform: translateY(-4px) rotate(-0.5deg); }
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-float { animation: float 6s ease-in-out infinite; }

        .shimmer-text {
          background: linear-gradient(90deg, #2F4F3E 0%, #C6A96B 40%, #2F4F3E 60%, #2F4F3E 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .card-hover {
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
        }

        .card-hover:hover {
          transform: translateY(-6px) scale(1.01);
          box-shadow: 0 24px 48px rgba(47, 79, 62, 0.14);
        }

        .section-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          background: rgba(198,169,107,0.12);
          border: 1px solid rgba(198,169,107,0.3);
          border-radius: 100px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #A07A35;
        }

        .feature-number {
          font-family: 'Fraunces', serif;
          font-size: 5rem;
          font-weight: 800;
          line-height: 1;
          color: rgba(47,79,62,0.07);
          position: absolute;
          top: -10px;
          right: 16px;
          pointer-events: none;
          user-select: none;
        }

        .testimonial-card::before {
          content: '\\201C';
          font-family: 'Fraunces', serif;
          font-size: 7rem;
          line-height: 1;
          color: rgba(198,169,107,0.18);
          position: absolute;
          top: -8px;
          left: 16px;
          pointer-events: none;
        }

        .hero-blob {
          position: absolute;
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          animation: float 8s ease-in-out infinite;
        }

        .doc-category-pill {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 100px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .clause-item {
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .clause-item:hover {
          background: #F4EFE6;
          border-color: rgba(47,79,62,0.25);
        }

        .builder-preview {
          animation: fadeSlideIn 0.4s ease;
        }
      `}</style>

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-40 border-b border-[#E5DED2] bg-[#F8F7F3]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4">
          <a href="/" className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F4F3E] text-white shadow-md">
              <FileText className="h-6 w-6" />
              <span className="absolute -right-1 -top-1 rounded-full border-2 border-[#F8F7F3] bg-[#C6A96B] px-1.5 py-0.5 text-[9px] font-black text-white">
                DOCS
              </span>
            </div>
            <div>
              <p className="font-display text-xl font-black tracking-tight text-[#2F4F3E]">DogBreederDocs</p>
              <p className="text-xs font-bold text-[#5B6B73]">Contracts · Guarantees · Legal Forms</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-bold text-[#5B6B73] lg:flex">
            <a href="#documents" className="transition hover:text-[#2F4F3E]">Documents</a>
            <a href="#builder" className="transition hover:text-[#2F4F3E]">Builder</a>
            <a href="#states" className="transition hover:text-[#2F4F3E]">State Coverage</a>
            <a href="#pricing" className="transition hover:text-[#2F4F3E]">Pricing</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/settings"
              className="hidden items-center gap-2 rounded-full border border-[#D8CCB7] bg-white px-3.5 py-2.5 text-sm font-black text-[#2F4F3E] shadow-sm transition hover:bg-[#F4EFE6] sm:inline-flex"
            >
              <Settings className="h-4 w-4" />
              Settings
            </a>
            <a
              href="/login"
              className="rounded-full border border-[#D8CCB7] bg-white px-5 py-2.5 text-sm font-black text-[#2F4F3E] shadow-sm transition hover:bg-[#F4EFE6]"
            >
              Login
            </a>
            <a
              href="#pricing"
              className="rounded-full bg-[#2F4F3E] px-5 py-2.5 text-sm font-black text-white shadow-sm transition hover:bg-[#253F32] hover:shadow-md"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        <div className="hero-blob absolute left-[-10%] top-[-5%] h-[500px] w-[500px] bg-[#A8BFA3]/20" />
        <div className="hero-blob absolute right-[-5%] top-[30%] h-[350px] w-[350px] bg-[#C6A96B]/10" />
        <div className="hero-blob absolute bottom-[-10%] left-[30%] h-[280px] w-[280px] bg-[#2F4F3E]/10" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_0.95fr] lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8CCB7] bg-white/80 px-4 py-2 text-sm font-black text-[#2F4F3E] shadow-sm">
              <Sparkles className="h-4 w-4 text-[#C6A96B]" />
              Premium breeder document infrastructure
            </div>

            <h1 className="font-display max-w-4xl text-5xl font-black leading-[1.03] tracking-tight text-[#1F2933] md:text-7xl">
              Professional contracts built for <em className="not-italic shimmer-text">real dog breeders.</em>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5B6B73] md:text-xl">
              State-aware contracts, AI-guided clause selection, editable breeder documents, PDF exports, and reusable mother templates — for serious kennel operations.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2F4F3E] px-7 py-4 text-base font-black text-white shadow-lg shadow-[#2F4F3E]/20 transition hover:-translate-y-0.5 hover:bg-[#253F32]"
              >
                Start Your Document System
                <ArrowRight className="h-5 w-5" />
              </a>
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D8CCB7] bg-white px-7 py-4 text-base font-black text-[#2F4F3E] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#F4EFE6]"
              >
                Ask {ASSISTANT_NAME}
                <PlayCircle className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
              {[
                { label: "State-Aware", sub: "50+ states covered" },
                { label: "AI-Guided", sub: "Clause by clause" },
                { label: "PDF Export", sub: "Instantly ready" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-[#E5DED2] bg-white/80 p-4 shadow-sm card-hover">
                  <Check className="mb-2 h-5 w-5 text-[#2F4F3E]" />
                  <p className="text-sm font-black">{item.label}</p>
                  <p className="mt-0.5 text-xs text-[#5B6B73]">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Document Builder Preview */}
          <div className="relative z-10 animate-float">
            <div className="absolute inset-0 scale-95 rounded-[2rem] bg-[#2F4F3E]/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-[#E5DED2] bg-white p-4 shadow-2xl shadow-[#2F4F3E]/15">
              <div className="rounded-[1.5rem] bg-[#F8F7F3] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-black text-[#2F4F3E]">Live Document Assembly</p>
                    <p className="text-xs text-[#5B6B73]">Virginia · Puppy Purchase Agreement</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-[#E9F0E7] px-3 py-1 text-xs font-black text-[#2F4F3E]">Draft</div>
                    <div className="flex gap-1.5">
                      <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5DED2] bg-white text-[#5B6B73] transition hover:bg-[#F4EFE6]">
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5DED2] bg-white text-[#5B6B73] transition hover:bg-[#F4EFE6]">
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {builderClauses.map((clause) => (
                    <div
                      key={clause.label}
                      className="clause-item flex items-center justify-between rounded-2xl border border-[#E5DED2] bg-white px-4 py-3"
                    >
                      <span className="text-sm font-bold text-[#44535A]">{clause.label}</span>
                      {clause.done ? (
                        <CheckCircle2 className="h-4.5 w-4.5 text-[#2F4F3E]" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border-2 border-[#D8CCB7]" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-[#D8CCB7] bg-gradient-to-br from-[#F4EFE6] to-[#EDE8DE] p-4">
                  <p className="mb-2 text-xs font-black uppercase tracking-wider text-[#A07A35]">Live Preview</p>
                  <p className="text-sm leading-6 text-[#44535A]">
                    Buyer agrees to complete the veterinary exam window, comply with the breeder care plan, and provide written notice before any transfer, rehoming, or surrender.
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button className="flex-1 rounded-full bg-[#2F4F3E] px-4 py-2.5 text-xs font-black text-white transition hover:bg-[#253F32]">
                    Generate PDF
                  </button>
                  <button className="flex-1 rounded-full border border-[#D8CCB7] bg-white px-4 py-2.5 text-xs font-black text-[#5B6B73] transition hover:bg-[#F4EFE6]">
                    Save Template
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="border-y border-[#E5DED2] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-[#E5DED2] bg-[#F8F7F3] p-5 text-center">
                <p className="font-display text-3xl font-black text-[#2F4F3E] md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm font-bold text-[#5B6B73]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section id="documents" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="section-label mx-auto mb-5">Built for breeder operations</div>
          <h2 className="font-display mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Not a generic template library. <span className="text-[#2F4F3E]">A complete document system.</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#5B6B73]">
            Every workflow starts from real breeder operations: deposits, litter timing, pickup windows, registration rights, health guarantee remedies.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <div key={pillar.title} className="relative overflow-hidden rounded-[1.75rem] border border-[#E5DED2] bg-white p-6 shadow-sm card-hover">
              <span className="feature-number">{String(i + 1).padStart(2, "0")}</span>
              <div className="mb-2 inline-block rounded-full px-2 py-0.5 text-xs font-black" style={{ background: `${pillar.accent}18`, color: pillar.accent }}>
                {pillar.badge}
              </div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm" style={{ background: pillar.accent }}>
                <pillar.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-black">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5B6B73]">{pillar.text}</p>
              <div className="mt-4 flex items-center gap-1 text-xs font-black" style={{ color: pillar.accent }}>
                Learn more <ChevronRight className="h-3 w-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DARK FEATURE BAND ── */}
      <section className="relative overflow-hidden bg-[#2F4F3E] py-20">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute left-10 top-10 rotate-12">
            <FileText className="h-40 w-40 text-white" />
          </div>
          <div className="absolute bottom-10 right-10 -rotate-12">
            <FileSignature className="h-56 w-56 text-white" />
          </div>
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.85fr_1fr]">
          <div>
            <div className="section-label mb-5" style={{ background: "rgba(198,169,107,0.2)", borderColor: "rgba(198,169,107,0.4)", color: "#C6A96B" }}>
              Complete document coverage
            </div>

            <h2 className="font-display mt-3 text-4xl font-black tracking-tight text-white md:text-5xl">
              Every document a serious breeder needs — built in, not bolted on.
            </h2>

            <p className="mt-5 text-lg leading-8 text-white/70">
              From first inquiry to final transfer, every step in the buyer journey has a professionally structured document ready to go.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: Zap, label: "Fast Draft" },
                { icon: Lock, label: "Legally Sound" },
                { icon: TrendingUp, label: "State-Current" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-sm">
                  <item.icon className="h-5 w-5 text-[#C6A96B]" />
                  <span className="text-xs font-black text-white/80">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm transition hover:bg-white/15">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C6A96B]/20">
                  <Check className="h-5 w-5 text-[#C6A96B]" />
                </div>
                <span className="font-black text-white">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCUMENT LIBRARY ── */}
      <section id="states" className="bg-[#F1EFE9] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="section-label mx-auto mb-5">13 document types</div>
            <h2 className="font-display mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Every document a breeder actually needs — from first inquiry to final transfer.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#5B6B73]">
              Modular by design — new document types, sections, state overlays, and clause options can be added as your program grows.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {documentTypes.map((type, index) => {
              const colors = [
                { bg: "#EEF3EB", border: "#C4CFBF", text: "#2F4F3E", catBg: "#D8E8D2", catText: "#2F4F3E" },
                { bg: "#F7F2E8", border: "#D7CCB9", text: "#5A4020", catBg: "#F0E5CC", catText: "#8B6010" },
                { bg: "#F4F6EF", border: "#CCD5C7", text: "#3A4830", catBg: "#E0E8D8", catText: "#4A6040" },
              ];
              const c = colors[index % 3];
              return (
                <div
                  key={type.key}
                  className="card-hover rounded-2xl border p-5"
                  style={{ background: c.bg, borderColor: c.border }}
                >
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0" style={{ color: c.text }} />
                    <span
                      className="doc-category-pill shrink-0"
                      style={{ background: c.catBg, color: c.catText }}
                    >
                      {type.category}
                    </span>
                  </div>
                  <p className="text-sm font-black" style={{ color: c.text }}>{type.name}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-[#2F4F3E] px-6 py-3 text-sm font-black text-white shadow-sm transition hover:bg-[#253F32]"
            >
              Access all 13 documents
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── AI DOCUMENT BUILDER ── */}
      <section id="builder" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Interactive builder mockup */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#2F4F3E]/10 to-[#C6A96B]/10 blur-2xl" />
            <div className="relative rounded-[2rem] border border-[#E5DED2] bg-white p-5 shadow-xl shadow-[#2F4F3E]/10">
              <div className="rounded-[1.5rem] bg-[#F8F7F3] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F4F3E] text-white shadow-md">
                      <Bot className="h-6 w-6" />
                      <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#C6A96B]" />
                    </div>
                    <div>
                      <p className="font-display text-lg font-black">{ASSISTANT_NAME}</p>
                      <p className="text-sm text-[#5B6B73]">Document drafting assistant</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-[#E9F0E7] px-3 py-1.5 text-xs font-black text-[#2F4F3E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                    Online
                  </div>
                </div>

                <div className="mb-4 flex justify-start">
                  <div className="max-w-[85%] rounded-3xl rounded-tl-lg border border-[#E5DED2] bg-white px-5 py-4 text-sm leading-6 text-[#44535A] shadow-sm">
                    <p className="mb-1 text-xs font-black text-[#2F4F3E]">{ASSISTANT_NAME}</p>
                    Which state are you in? I'll apply the correct legal overlays, notice periods, and required disclosures automatically.
                  </div>
                </div>

                <div className="mb-4 flex justify-end">
                  <div className="max-w-[85%] rounded-3xl rounded-tr-lg bg-[#2F4F3E] px-5 py-4 text-sm leading-6 text-white">
                    <p className="mb-1 text-xs font-black text-white/75">Breeder</p>
                    I'm in Virginia, doing a Cavalier puppy sale.
                  </div>
                </div>

                <div className="mb-5 flex justify-start">
                  <div className="max-w-[85%] rounded-3xl rounded-tl-lg border border-[#E5DED2] bg-white px-5 py-4 text-sm leading-6 text-[#44535A] shadow-sm">
                    <p className="mb-1 text-xs font-black text-[#2F4F3E]">{ASSISTANT_NAME}</p>
                    Virginia overlay applied. I recommend a 3-day vet exam clause, return-first rehoming, and a transport risk waiver if shipping. Want me to configure all of these now?
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {["Build Full Contract", "Just Health Guarantee", "See Clause Library"].map((action) => (
                    <button
                      key={action}
                      className="rounded-2xl border border-[#D8CCB7] bg-white px-3 py-3 text-xs font-black text-[#2F4F3E] transition hover:border-[#2F4F3E]/30 hover:bg-[#F4EFE6]"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="section-label mb-5">{ASSISTANT_NAME} for documents</div>
            <h2 className="font-display mt-3 text-4xl font-black tracking-tight md:text-5xl">
              An AI that knows what your contract <span className="text-[#2F4F3E]">actually needs.</span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#5B6B73]">
              {ASSISTANT_NAME} asks the right questions — state, breed, sale type, transport method — then assembles the right clauses from a library built for dog breeders.
            </p>

            <div className="mt-7 grid gap-4">
              <Benefit icon={Map} title="State-specific intelligence" text="Legal overlays, disclosure requirements, and notice periods applied automatically based on your state." />
              <Benefit icon={Scale} title="Clause-level precision" text="Add, remove, or customize individual clauses — health guarantees, return policies, registration rights, and more." />
              <Benefit icon={Library} title="Mother template system" text="Build your perfect contract once, save it as a mother template, and reuse it across every future litter." />
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="section-label mx-auto mb-5">Breeder stories</div>
          <h2 className="font-display mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Breeders who professionalized their paperwork never went back.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="testimonial-card relative rounded-[2rem] border border-[#E5DED2] bg-white p-7 shadow-sm card-hover">
              <div className="mb-5 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-[#C6A96B] text-[#C6A96B]" />
                ))}
              </div>
              <p className="relative z-10 leading-7 text-[#44535A]">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F4F3E] text-xs font-black text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-black">{t.name}</p>
                  <p className="text-xs text-[#5B6B73]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="bg-[#F1EFE9] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="section-label mx-auto mb-5">Transparent pricing</div>
            <h2 className="font-display mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Start with documents. Grow into the full system.
            </h2>
            <p className="mt-4 text-[#5B6B73]">No contracts. Cancel anytime. All plans include onboarding support and a 14-day free trial.</p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pricing.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-[2rem] border p-7 transition hover:-translate-y-1 ${
                  tier.highlighted
                    ? "border-transparent bg-[#2F4F3E] text-white shadow-xl shadow-[#2F4F3E]/25"
                    : "border-[#E5DED2] bg-white shadow-sm"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C6A96B] px-4 py-1.5 text-xs font-black text-white shadow-md">
                    ★ Most Popular
                  </div>
                )}

                <p className={`font-display text-lg font-black ${tier.highlighted ? "text-white" : "text-[#2F4F3E]"}`}>{tier.name}</p>

                <div className="mt-4 flex items-end gap-1">
                  <span className="font-display text-5xl font-black">{tier.price}</span>
                  <span className={`pb-2 text-sm font-black ${tier.highlighted ? "text-white/75" : "text-[#5B6B73]"}`}>/mo</span>
                </div>

                <p className={`mt-4 min-h-20 text-sm leading-6 ${tier.highlighted ? "text-white/80" : "text-[#5B6B73]"}`}>
                  {tier.description}
                </p>

                <div className={`my-6 h-px ${tier.highlighted ? "bg-white/15" : "bg-[#E5DED2]"}`} />

                <div className="space-y-3">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className={`flex h-5 w-5 items-center justify-center rounded-full ${tier.highlighted ? "bg-[#C6A96B]/30" : "bg-[#E9F0E7]"}`}>
                        <Check className={`h-3 w-3 ${tier.highlighted ? "text-[#C6A96B]" : "text-[#2F4F3E]"}`} />
                      </div>
                      <span className="text-sm font-black">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`mt-8 w-full rounded-2xl px-5 py-4 text-sm font-black transition ${
                    tier.highlighted ? "bg-white text-[#2F4F3E] shadow-lg hover:bg-[#F4EFE6]" : "bg-[#F4EFE6] text-[#2F4F3E] hover:bg-[#E9F0E7]"
                  }`}
                >
                  Choose {tier.name}
                </button>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-[#5B6B73]">
            All plans include a 14-day free trial · No credit card required to start
          </p>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#2F4F3E] p-8 text-white shadow-2xl shadow-[#2F4F3E]/25 md:p-12">
          <div className="absolute right-[-40px] top-[-40px] rotate-12 opacity-10">
            <FileSignature className="h-64 w-64 text-white" />
          </div>

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C6A96B]/40 bg-[#C6A96B]/15 px-4 py-2 text-sm font-black text-[#C6A96B]">
                <Sparkles className="h-4 w-4" />
                State-aware. AI-guided. Breeder-ready.
              </div>

              <h2 className="font-display max-w-3xl text-4xl font-black tracking-tight md:text-5xl">
                Build the document system your buyers can trust from day one.
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                Start with documents, add the full Breeder OS, or connect a buyer portal. It all grows from the same system at MyDogPortal.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-base font-black text-[#2F4F3E] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F4EFE6]"
              >
                Start Your Trial
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="https://mydogportal.site"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-4 text-base font-black text-white transition hover:-translate-y-0.5 hover:bg-white/15"
              >
                See MyDogPortal
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#E5DED2] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2F4F3E] text-white">
                  <FileText className="h-5 w-5" />
                </div>
                <p className="font-display text-lg font-black text-[#2F4F3E]">DogBreederDocs.Online</p>
              </div>
              <p className="max-w-xs text-sm text-[#5B6B73]">Professional document infrastructure for serious dog breeders.</p>
            </div>

            <div className="flex flex-wrap gap-10 text-sm">
              <FooterColumn title="Documents" items={["Purchase Agreements", "Health Guarantees", "Deposit Agreements", "Stud Contracts"]} />
              <FooterColumn title="Platform" items={["Clause Library", "State Overlays", "Mother Templates", ASSISTANT_NAME]} />
              <FooterColumn title="Ecosystem" items={["MyDogPortal.Site", "DogBreederWeb.Site", "Buyer Portal", "Support"]} />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#E5DED2] pt-6">
            <p className="text-xs text-[#5B6B73]">© 2026 DogBreederDocs.Online · All rights reserved</p>
            <p className="text-xs text-[#5B6B73]">Part of the MyDogPortal ecosystem</p>
          </div>
        </div>
      </footer>

      {/* ── FLOATING CHAT ── */}
      <div className="fixed bottom-5 right-5 z-50">
        {chatOpen && (
          <div className="mb-4 w-[calc(100vw-2.5rem)] overflow-hidden rounded-[1.75rem] border border-[#D8CCB7] bg-white shadow-2xl shadow-[#2F4F3E]/25 sm:w-[410px]">
            <div className="flex items-center justify-between bg-[#2F4F3E] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#2F4F3E] bg-[#C6A96B]" />
                </div>
                <div>
                  <p className="font-display text-base font-black">{ASSISTANT_NAME}</p>
                  <p className="text-xs font-bold text-white/70">Document Drafting Assistant</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[430px] space-y-3 overflow-y-auto bg-[#F8F7F3] p-4">
              {messages.map((message, index) => {
                const isUser = message.role === "user";
                return (
                  <div key={`${message.role}-${index}`} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 ${isUser ? "bg-[#2F4F3E] text-white" : "border border-[#E5DED2] bg-white text-[#44535A] shadow-sm"}`}>
                      {message.text}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-[#E5DED2] bg-white p-3">
              <div className="flex items-center gap-2 rounded-2xl border border-[#D8CCB7] bg-[#F8F7F3] px-3 py-2">
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
                  placeholder="Ask about contracts, clauses, or state rules..."
                  className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#1F2933] outline-none placeholder:text-[#7A8790]"
                />
                <button
                  type="button"
                  onClick={sendMessage}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2F4F3E] text-white transition hover:bg-[#253F32]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 px-1 text-[11px] font-medium leading-4 text-[#7A8790]">
                Connect to your AI route for real state-aware, account-connected responses.
              </p>
            </div>
          </div>
        )}

        {!chatOpen && (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="relative flex items-center gap-3 rounded-full border border-[#D8CCB7] bg-white px-5 py-4 text-sm font-black text-[#2F4F3E] shadow-2xl shadow-[#2F4F3E]/20 transition-all hover:-translate-y-0.5 hover:shadow-[#2F4F3E]/30"
          >
            <span className="absolute inset-0 rounded-full bg-[#2F4F3E]/10 blur-lg" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#2F4F3E] text-white">
              <Bot className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#C6A96B]" />
            </span>
            <span className="relative">Ask {ASSISTANT_NAME}</span>
          </button>
        )}
      </div>
    </main>
  );
}

function Benefit({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
  return (
    <div className="flex gap-4 rounded-3xl border border-[#E5DED2] bg-white p-5 shadow-sm card-hover">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E9F0E7] text-[#2F4F3E]">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="font-black">{title}</p>
        <p className="mt-1 text-sm leading-6 text-[#5B6B73]">{text}</p>
      </div>
    </div>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-3 font-black text-[#1F2933]">{title}</p>
      <div className="space-y-2 text-[#5B6B73]">
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
}