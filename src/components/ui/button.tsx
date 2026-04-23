import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "border border-amber-300/50 bg-amber-300 text-stone-950 shadow-[0_0_30px_rgba(245,190,87,0.18)] hover:bg-amber-200",
  secondary: "border border-white/10 bg-white/[0.06] text-stone-100 hover:border-amber-300/40 hover:bg-white/[0.09]",
  ghost: "border border-transparent text-stone-300 hover:bg-white/[0.06] hover:text-white",
  danger: "border border-rose-400/40 bg-rose-500/10 text-rose-100 hover:bg-rose-500/20",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
};

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: keyof typeof variants;
  children: ReactNode;
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-amber-300/60 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function LinkButton({ className, variant = "primary", href, children, ...props }: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-amber-300/60",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
