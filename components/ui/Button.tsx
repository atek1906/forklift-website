import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
};

const variants = {
  primary:
    "bg-amber-400 text-slate-950 shadow-[0_18px_40px_rgba(245,158,11,0.28)] hover:bg-amber-300",
  secondary:
    "border border-white/20 bg-white/8 text-white hover:border-amber-300/60 hover:bg-white/12",
  dark: "bg-slate-950 text-white hover:bg-slate-800",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-bold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
