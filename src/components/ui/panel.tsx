import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-white/10 bg-stone-950/70 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur",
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
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">{eyebrow}</p> : null}
      <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-stone-50 sm:text-5xl">{title}</h1>
      {description ? <p className="max-w-3xl text-base leading-8 text-stone-300">{description}</p> : null}
    </div>
  );
}

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-amber-300/20 bg-amber-300/10 px-2.5 py-1 text-xs font-medium text-amber-100",
        className,
      )}
    >
      {children}
    </span>
  );
}
