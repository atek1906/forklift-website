import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-sm border border-zinc-200 bg-white ${className}`}>
      {children}
    </div>
  );
}
