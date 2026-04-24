import type { ReactNode } from "react";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f2efe7_0%,#e7eadf_54%,#ede6da_100%)] text-[#263128]">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
