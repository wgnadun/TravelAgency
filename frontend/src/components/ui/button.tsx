import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer rounded-lg";

    const variantStyles = {
      primary:
        "bg-emerald-900 text-white hover:bg-emerald-800 shadow-sm focus-visible:ring-emerald-800",
      secondary:
        "bg-stone-100 text-stone-900 hover:bg-stone-200 focus-visible:ring-stone-400",
      outline:
        "border border-stone-300 bg-transparent text-stone-800 hover:bg-stone-100 hover:border-stone-400 focus-visible:ring-stone-400",
      ghost:
        "text-stone-700 hover:bg-stone-100 hover:text-stone-900 focus-visible:ring-stone-400",
      gold:
        "bg-amber-600 text-white hover:bg-amber-500 shadow-md focus-visible:ring-amber-500",
    };

    const sizeStyles = {
      sm: "h-9 px-3.5 text-xs font-semibold tracking-wide",
      md: "h-11 px-5 text-sm font-medium tracking-wide",
      lg: "h-13 px-7 text-base font-medium tracking-wide",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
