import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
};

const variants = {
  primary: "bg-red-600 text-white hover:bg-red-700",
  secondary: "border border-white/25 text-white hover:border-white/50 hover:bg-white/10",
  dark: "bg-zinc-950 text-white hover:bg-zinc-800",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-sm px-6 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
