"use client";

import React, { type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-[0.6875rem]",
  md: "h-10 px-6 text-sm",
  lg: "h-[52px] px-10 text-base",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gold-400 text-ink-900 border-gold-300 shadow-[var(--glow-gold-sm)] hover:bg-gold-300 hover:shadow-[var(--glow-gold)] active:translate-y-px",
  secondary:
    "bg-transparent text-gold-200 border-gold-600 hover:bg-gold-400/[0.08] hover:border-gold-400 hover:text-gold-100 active:translate-y-px",
  ghost:
    "bg-transparent text-ash-200 border-transparent hover:bg-ink-650 hover:text-bone-50 active:translate-y-px",
  danger:
    "bg-transparent text-ember-300 border-ember-600 hover:bg-ember-400/[0.12] hover:border-ember-400 active:translate-y-px",
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center gap-2",
        "font-[family-name:var(--font-ui)] font-semibold uppercase tracking-[0.16em] leading-none",
        "border rounded-[2px] cursor-pointer select-none whitespace-nowrap",
        "transition-all duration-200 ease-[var(--ease-out)]",
        sizeClasses[size],
        variantClasses[variant],
        fullWidth ? "w-full" : "",
        disabled ? "opacity-45 cursor-not-allowed pointer-events-none" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
