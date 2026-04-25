import Image from "next/image";
import Link from "next/link";
import { Bell, ShieldCheck } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { currentOrganization } from "@/lib/mock-data";

export function AppTopbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#cfc5b3] bg-[#f7f3eb]/92 backdrop-blur-xl">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/app" className="lg:hidden">
            <Image
              src="/dog-breeder-docs-logo-cropped.png"
              alt="Dog Breeder Docs Online"
              width={176}
              height={70}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#7d6445]">Professional Plan</p>
            <p className="text-sm text-[#586355]">{currentOrganization.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/app/billing"
            className="hidden items-center gap-2 rounded-md border border-[#d1c6b5] bg-[#fdfaf2] px-3 py-2 text-xs font-medium text-[#566453] sm:flex"
          >
            <ShieldCheck size={15} className="text-emerald-600" />
            Tenant-secured workspace
          </Link>
          <button className="flex size-10 items-center justify-center rounded-md border border-[#d1c6b5] bg-[#fdfaf2] text-[#566453] transition hover:text-[#263128]">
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
