import type { ReactNode } from "react";
import { Panel } from "@/components/ui/panel";

export function StatCard({ label, value, detail, icon }: { label: string; value: string; detail: string; icon: ReactNode }) {
  return (
    <Panel className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-[#677064]">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-[#263128]">{value}</p>
        </div>
        <span className="flex size-10 items-center justify-center rounded-md bg-[#e9e1d1] text-[#72583c]">{icon}</span>
      </div>
      <p className="mt-4 text-sm text-[#7a8076]">{detail}</p>
    </Panel>
  );
}
