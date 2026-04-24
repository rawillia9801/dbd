import Link from "next/link";
import { FileSignature } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

const nav = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/demo", label: "Demo" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#cfc5b3] bg-[#f5f1e8]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-[#263128]">
          <span className="flex size-9 items-center justify-center rounded-md border border-[#bca98e] bg-[#ece3d0] text-[#6f593c]">
            <FileSignature size={18} />
          </span>
          <span className="font-semibold tracking-tight">DogBreederDocs.online</span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-[#607060] transition hover:text-[#263128]">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/sign-in" className="hidden px-3 py-2 text-sm font-medium text-[#607060] transition hover:text-[#263128] sm:block">
            Sign in
          </Link>
          <LinkButton href="/sign-up" className="min-h-9 px-3">
            Start building
          </LinkButton>
        </div>
      </div>
    </header>
  );
}
