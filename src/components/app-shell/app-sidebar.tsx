import Link from "next/link";
import { FileSignature, LogOut } from "lucide-react";
import { appNavItems } from "@/lib/constants";
import { signOut } from "@/app/auth/actions";

export function AppSidebar() {
  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-white/10 bg-[#0b0907] p-5 lg:block">
      <Link href="/app" className="flex items-center gap-3 text-stone-50">
        <span className="flex size-10 items-center justify-center rounded-md border border-amber-300/30 bg-amber-300/10 text-amber-200">
          <FileSignature size={19} />
        </span>
        <span>
          <span className="block text-sm font-semibold">DogBreederDocs</span>
          <span className="block text-xs text-stone-500">Breeder workspace</span>
        </span>
      </Link>
      <nav className="mt-8 grid gap-1">
        {appNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-3 py-2.5 text-sm font-medium text-stone-300 transition hover:bg-white/[0.06] hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <form action={signOut} className="mt-8">
        <button className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-stone-500 transition hover:bg-white/[0.06] hover:text-stone-200">
          <LogOut size={16} />
          Sign out
        </button>
      </form>
    </aside>
  );
}
