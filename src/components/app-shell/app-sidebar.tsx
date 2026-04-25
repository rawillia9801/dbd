import Image from "next/image";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { appNavItems } from "@/lib/constants";
import { signOut } from "@/app/auth/actions";

export function AppSidebar() {
  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-[#314236]/15 bg-[linear-gradient(180deg,#314236_0%,#3b4c3f_100%)] p-5 lg:block">
      <Link href="/app" className="block">
        <Image
          src="/dog-breeder-docs-logo-cropped.png"
          alt="Dog Breeder Docs Online"
          width={220}
          height={88}
          priority
          className="h-auto w-[190px] object-contain"
        />
        <span className="mt-2 block text-xs text-[#d3dbd0]">Breeder workspace</span>
      </Link>
      <nav className="mt-8 grid gap-1">
        {appNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-3 py-2.5 text-sm font-medium text-[#dce2d7] transition hover:bg-white/10 hover:text-[#fff8eb]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <form action={signOut} className="mt-8">
        <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#b9c2b7] transition hover:bg-white/10 hover:text-[#f1f5ec]">
          <LogOut size={16} />
          Sign out
        </button>
      </form>
    </aside>
  );
}
