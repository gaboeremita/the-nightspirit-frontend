"use client";

import React, {
  type InputHTMLAttributes,
  type ReactNode,
  useState,
  useId,
} from "react";

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  size?: "sm" | "md" | "lg";
  leftIcon?: ReactNode;
}

const sizeClasses = {
  sm: "h-8 text-sm",
  md: "h-10 text-base",
  lg: "h-[52px] text-lg",
};

export function Input({
  label,
  hint,
  error,
  size = "md",
  leftIcon,
  disabled = false,
  id,
  className = "",
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const autoId = useId();
  const fieldId = id || autoId;

  const borderColor = error
    ? "border-ember-500"
    : focused
      ? "border-gold-400 shadow-[var(--glow-gold-sm)]"
      : "border-ink-500";

  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      {label && (
        <label
          htmlFor={fieldId}
          className={[
            "font-[family-name:var(--font-display)] font-semibold text-xs uppercase tracking-[0.16em]",
            error ? "text-ember-300" : "text-ash-300",
          ].join(" ")}
        >
          {label}
        </label>
      )}
      <div
        className={[
          "flex items-center gap-2 px-4 rounded-[2px]",
          "bg-[var(--surface-inset)] border",
          "transition-all duration-200 ease-[var(--ease-out)]",
          "shadow-[var(--shadow-inset)]",
          sizeClasses[size],
          borderColor,
          disabled ? "opacity-50" : "",
        ].join(" ")}
      >
        {leftIcon && (
          <span className="text-ash-400 flex items-center">{leftIcon}</span>
        )}
        <input
          id={fieldId}
          disabled={disabled}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className={[
            "flex-1 w-full h-full bg-transparent border-none outline-none",
            "text-[var(--text-body)] font-[family-name:var(--font-ui)] tracking-[0.06em]",
            "placeholder:text-ash-500",
          ].join(" ")}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <span
          className={[
            "font-[family-name:var(--font-ui)] text-xs",
            error ? "text-ember-300" : "text-ash-400",
          ].join(" ")}
        >
          {error || hint}
        </span>
      )}
    </div>
  );
}
