import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "border border-[#5c6d57] bg-[#5c6d57] text-[#f7f3eb] shadow-[0_0_30px_rgba(92,109,87,0.16)] hover:bg-[#52634d]",
  secondary: "border border-[#c6beae] bg-[#f8f4eb] text-[#314034] hover:border-[#8a7451] hover:bg-[#f1eadb]",
  ghost: "border border-transparent text-[#5d655b] hover:bg-[#ebe4d7] hover:text-[#263128]",
  danger: "border border-rose-300/50 bg-rose-50 text-rose-700 hover:bg-rose-100",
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
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#8a7451]/35 disabled:cursor-not-allowed disabled:opacity-50",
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
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[#8a7451]/35",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
