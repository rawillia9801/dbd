import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[#b8b2a4]/70 bg-[#faf7f0]/92 shadow-[0_24px_80px_rgba(47,59,48,0.10)] backdrop-blur",
        className,
      )}
      {...props}
    />
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-3", className)}>
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7d6445]">{eyebrow}</p> : null}
      <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-[#263128] sm:text-5xl">{title}</h1>
      {description ? <p className="max-w-3xl text-base leading-8 text-[#5f665b]">{description}</p> : null}
    </div>
  );
}

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-[#c9bea7] bg-[#f4eee2] px-2.5 py-1 text-xs font-medium text-[#72583c]",
        className,
      )}
    >
      {children}
    </span>
  );
}
