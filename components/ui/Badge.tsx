import { HTMLAttributes } from "react";
import clsx from "clsx";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "default" | "success" | "warning" | "danger" | "brand";
}

export function Badge({ tone = "default", className, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors",
        tone === "default" && "bg-white/10 text-white/70",
        tone === "success" && "bg-lit-green/15 text-lit-green",
        tone === "warning" && "bg-lit-yellow/15 text-lit-yellow",
        tone === "danger" && "bg-lit-pink/15 text-lit-pink",
        tone === "brand" && "bg-brand-500/20 text-brand-300",
        className
      )}
      {...props}
    />
  );
}
