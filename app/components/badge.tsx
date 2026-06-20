import React, { type HTMLAttributes, type ReactNode } from "react";

type BadgeVariant = "neutral" | "gold" | "ember" | "solid" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md";
  dot?: boolean;
  children?: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-ink-650 text-ash-200 border-ink-500",
  gold: "bg-gold-400/[0.12] text-gold-200 border-gold-600",
  ember: "bg-ember-400/[0.16] text-ember-300 border-ember-600",
  solid: "bg-gold-400 text-ink-900 border-gold-300",
  outline: "bg-transparent text-ash-300 border-ink-500",
};

const sizeClasses = {
  sm: "text-[0.625rem] px-[7px] py-[2px] gap-[5px]",
  md: "text-[0.6875rem] px-[9px] py-[3px] gap-[6px]",
};

export function Badge({
  variant = "neutral",
  size = "md",
  dot = false,
  className = "",
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border",
        "font-[family-name:var(--font-ui)] font-semibold uppercase tracking-[0.06em] leading-none whitespace-nowrap",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(" ")}
      {...rest}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor] shrink-0" />
      )}
      {children}
    </span>
  );
}
