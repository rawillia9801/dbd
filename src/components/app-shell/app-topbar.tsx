import Link from "next/link";
import { Bell, ShieldCheck } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { currentOrganization } from "@/lib/mock-data";

export function AppTopbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#100d0a]/90 backdrop-blur-xl">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-amber-300">Professional Plan</p>
          <p className="text-sm text-stone-300">{currentOrganization.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/app/billing"
            className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-stone-300 sm:flex"
          >
            <ShieldCheck size={15} className="text-emerald-300" />
            Tenant-secured workspace
          </Link>
          <button className="flex size-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-stone-300 transition hover:text-white">
            <Bell size={17} />
          </button>
          <LinkButton href="/app/create" className="min-h-10">
            Create
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
