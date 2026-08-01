import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-all duration-200 ease-out disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 active:scale-[0.97]",
        variant === "primary" &&
          "bg-gradient-to-br from-brand-500 to-lit-pink text-white shadow-soft hover:shadow-glow hover:scale-[1.02] hover:brightness-110",
        variant === "secondary" &&
          "bg-white/[0.04] text-white/85 border border-white/15 hover:bg-white/[0.08] hover:border-white/25 hover:scale-[1.01]",
        variant === "ghost" && "bg-transparent text-white/50 hover:bg-white/[0.06] hover:text-white",
        variant === "danger" && "bg-red-500/90 text-white hover:bg-red-500 hover:scale-[1.02]",
        size === "sm" && "px-3.5 py-1.5 text-xs",
        size === "md" && "px-5 py-2.5 text-sm",
        size === "lg" && "px-6 py-3.5 text-sm",
        className
      )}
      {...props}
    />
  );
}
