import * as React from "react";

interface KSWordmarkProps {
  className?: string;
  size?: "hero" | "sm";
}

export function KSWordmark({ className = "", size = "sm" }: KSWordmarkProps) {
  if (size === "hero") {
    return (
      <span
        aria-label="K.S."
        className={`-ml-[0.055em] inline-block select-none font-display text-[clamp(4.25rem,18vw,14.5rem)] leading-[0.84] tracking-[-0.03em] text-ink ${className}`}
      >
        K.S.
      </span>
    );
  }

  return (
    <span
      aria-label="K.S."
      className={`inline-block select-none font-display text-base leading-none tracking-[-0.02em] text-ink ${className}`}
    >
      K.S.
    </span>
  );
}
