import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppSidebar } from "@/components/app-shell/app-sidebar";
import { AppTopbar } from "@/components/app-shell/app-topbar";
import { getSessionUser } from "@/lib/supabase/server";

export default async function ProtectedAppLayout({ children }: { children: ReactNode }) {
  const user = await getSessionUser();

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && !user) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(140deg,#090806_0%,#14100c_48%,#070605_100%)] text-stone-100">
      <div className="flex">
        <AppSidebar />
        <div className="min-w-0 flex-1">
          <AppTopbar />
          <main className="px-4 py-6 sm:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
