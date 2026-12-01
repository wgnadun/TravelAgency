import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "gold" | "emerald" | "outline" | "stone";
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider transition-colors";

  const variantStyles = {
    default: "bg-emerald-100 text-emerald-900 border border-emerald-200",
    emerald: "bg-emerald-900 text-emerald-100 border border-emerald-700",
    gold: "bg-amber-100 text-amber-900 border border-amber-300",
    stone: "bg-stone-100 text-stone-800 border border-stone-200",
    outline: "border border-stone-300 text-stone-700",
  };

  return (
    <span
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
