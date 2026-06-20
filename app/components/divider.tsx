import React, { type HTMLAttributes, type ReactNode } from "react";

interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  ornament?: boolean;
  label?: ReactNode;
}

export function Divider({
  ornament = false,
  label,
  className = "",
  ...rest
}: DividerProps) {
  return (
    <div
      role="separator"
      className={`flex items-center gap-4 w-full ${className}`}
      {...rest}
    >
      <span className="flex-1 h-px bg-gradient-to-r from-transparent to-gold-600" />
      {label ? (
        <span className="font-[family-name:var(--font-display)] font-semibold text-xs uppercase tracking-[0.32em] text-gold-300 whitespace-nowrap">
          {label}
        </span>
      ) : ornament ? (
        <span
          aria-hidden
          className="w-1.5 h-1.5 shrink-0 rotate-45 bg-gold-400 shadow-[var(--glow-gold-sm)]"
        />
      ) : null}
      <span className="flex-1 h-px bg-gradient-to-l from-transparent to-gold-600" />
    </div>
  );
}
