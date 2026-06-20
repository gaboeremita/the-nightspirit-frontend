"use client";

import React, { type HTMLAttributes, type ReactNode, useState } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  framed?: boolean;
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  grain?: boolean;
  children?: ReactNode;
}

const padClasses = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

function CornerTick({
  position,
  bright,
}: {
  position: "tl" | "tr" | "bl" | "br";
  bright: boolean;
}) {
  const pos = {
    tl: "top-2 left-2 border-t-2 border-l-2",
    tr: "top-2 right-2 border-t-2 border-r-2",
    bl: "bottom-2 left-2 border-b-2 border-l-2",
    br: "bottom-2 right-2 border-b-2 border-r-2",
  }[position];

  return (
    <span
      aria-hidden
      className={[
        "absolute w-3 h-3 border-gold-400 transition-opacity duration-200",
        pos,
        bright ? "opacity-100" : "opacity-80",
      ].join(" ")}
    />
  );
}

const GrainOverlay = () => (
  <div
    aria-hidden
    className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay z-[1]"
    style={{ backgroundImage: "var(--texture-grain)" }}
  />
);

export function Card({
  framed = false,
  interactive = false,
  padding = "lg",
  grain = false,
  className = "",
  children,
  ...rest
}: CardProps) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={[
        "relative overflow-hidden",
        "bg-[var(--surface-card)] border",
        "transition-all duration-200 ease-[var(--ease-out)]",
        framed
          ? "border-gold-700 rounded-none p-1.5"
          : `${padClasses[padding]} rounded-[3px]`,
        interactive && hover
          ? "border-ink-400 -translate-y-0.5 shadow-[var(--shadow-lg),var(--glow-gold-sm)] cursor-pointer"
          : interactive
            ? "border-ink-600 shadow-[var(--shadow-md)] cursor-pointer"
            : "border-ink-600 shadow-[var(--shadow-md)]",
        className,
      ].join(" ")}
      {...rest}
    >
      {framed ? (
        <div
          className={`relative border border-gold-700 h-full ${padClasses[padding]}`}
        >
          <CornerTick position="tl" bright={hover && interactive} />
          <CornerTick position="tr" bright={hover && interactive} />
          <CornerTick position="bl" bright={hover && interactive} />
          <CornerTick position="br" bright={hover && interactive} />
          {children}
          {grain && <GrainOverlay />}
        </div>
      ) : (
        <>
          {children}
          {grain && <GrainOverlay />}
        </>
      )}
    </div>
  );
}
