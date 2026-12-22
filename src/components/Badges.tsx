"use client";

import React from "react";
import type { ElementType, Rarity } from "@/types/game";
import { ELEMENT_META, RARITY_META } from "@/lib/elements";
import { ElementPixelIcon } from "@/components/ElementIcons";

export function ElementBadge({
  element,
  size = "sm",
  showLabel = true,
  className = "",
}: {
  element: ElementType;
  size?: "xs" | "sm" | "md";
  showLabel?: boolean;
  className?: string;
}) {
  const meta = ELEMENT_META[element];
  const iconSize = size === "xs" ? 13 : size === "md" ? 17 : 15;
  const sizeClass =
    size === "xs"
      ? "text-[11px] px-1.5 py-0.5 gap-1"
      : size === "md"
        ? "text-[13px] px-2.5 py-1 gap-1.5"
        : "text-xs px-2 py-0.5 gap-1";

  return (
    <span
      className={`inline-flex items-center rounded-md border-2 border-[#180e16] font-display font-bold leading-none shadow-[0_2px_0_#180e16] ${meta.bgClass} ${meta.textClass} ${sizeClass} ${className}`}
      style={{
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18), 0 2px 0 #180e16`,
      }}
    >
      <ElementPixelIcon element={element} size={iconSize} />
      {showLabel && <span className="leading-none">{meta.label}</span>}
    </span>
  );
}

export function RarityBadge({
  rarity,
  size = "sm",
  full = false,
  className = "",
}: {
  rarity: Rarity;
  size?: "xs" | "sm" | "md";
  full?: boolean;
  className?: string;
}) {
  const meta = RARITY_META[rarity];
  const sizeClass =
    size === "xs"
      ? "text-[9px] px-1.5 py-0.5"
      : size === "md"
        ? "text-[11px] px-2.5 py-1"
        : "text-[10px] px-2 py-0.5";

  return (
    <span
      className={`inline-flex items-center justify-center rounded-md border-2 font-pixel-en leading-none shadow-[0_2px_0_#180e16] ${meta.badgeClass} ${sizeClass} ${className}`}
    >
      {full ? `${rarity}·${meta.label.toUpperCase()}` : rarity}
    </span>
  );
}
