"use client";

import React from "react";
import type { ElementType, Rarity } from "@/types/game";
import { ELEMENT_META, RARITY_META } from "@/lib/elements";

export function ElementBadge({
  element,
  size = "sm",
  showLabel = true,
}: {
  element: ElementType;
  size?: "xs" | "sm" | "md";
  showLabel?: boolean;
}) {
  const meta = ELEMENT_META[element];
  const sizeClass =
    size === "xs"
      ? "text-[10px] px-1.5 py-0.5 gap-0.5"
      : size === "md"
        ? "text-xs px-2.5 py-1 gap-1.5"
        : "text-[11px] px-2 py-0.5 gap-1";

  return (
    <span
      className={`inline-flex items-center rounded-md border font-semibold tracking-wide ${meta.bgClass} ${meta.borderClass} ${meta.textClass} ${sizeClass}`}
    >
      <span className="leading-none">{meta.symbol}</span>
      {showLabel && <span className="leading-none">{meta.label}</span>}
    </span>
  );
}

export function RarityBadge({
  rarity,
  size = "sm",
  full = false,
}: {
  rarity: Rarity;
  size?: "xs" | "sm" | "md";
  full?: boolean;
}) {
  const meta = RARITY_META[rarity];
  const sizeClass =
    size === "xs"
      ? "text-[10px] px-1.5 py-0.5"
      : size === "md"
        ? "text-xs px-2.5 py-1"
        : "text-[11px] px-2 py-0.5";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md border font-mono font-extrabold tracking-wider leading-none ${meta.badgeClass} ${sizeClass}`}
    >
      {full ? `${rarity} • ${meta.label}` : rarity}
    </span>
  );
}
