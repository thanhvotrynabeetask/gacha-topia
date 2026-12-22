"use client";

import React from "react";
import type { ElementType } from "@/types/game";

interface ElementIconProps {
  element: ElementType;
  size?: number;
  className?: string;
}

/**
 * 5 icon Ngũ Hành pixel SVG 16x16 tự vẽ sắc nét (shape-rendering: crispEdges)
 * Thay thế hoàn toàn emoji / ký tự Unicode cũ (⚔, ✿, 💧, 🔥, ◆).
 */
export function ElementPixelIcon({ element, size = 16, className = "" }: ElementIconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: `shrink-0 pixel-crisp ${className}`,
    "aria-hidden": true,
  } as const;

  switch (element) {
    // KIM: Thanh kiếm bạc & chuôi vàng
    case "kim":
      return (
        <svg {...shared}>
          {/* Blade outline */}
          <rect x="11" y="1" width="3" height="3" fill="#180e16" />
          <rect x="9" y="3" width="3" height="3" fill="#180e16" />
          <rect x="7" y="5" width="3" height="3" fill="#180e16" />
          <rect x="5" y="7" width="3" height="3" fill="#180e16" />
          {/* Steel blade */}
          <rect x="12" y="2" width="2" height="1" fill="#f8fafc" />
          <rect x="11" y="2" width="1" height="2" fill="#cbd5e1" />
          <rect x="10" y="3" width="2" height="2" fill="#f1f5f9" />
          <rect x="9" y="4" width="2" height="2" fill="#94a3b8" />
          <rect x="8" y="5" width="2" height="2" fill="#e2e8f0" />
          <rect x="7" y="6" width="2" height="2" fill="#94a3b8" />
          <rect x="6" y="7" width="2" height="2" fill="#cbd5e1" />
          {/* Crossguard gold */}
          <rect x="3" y="6" width="2" height="2" fill="#f59e0b" />
          <rect x="4" y="7" width="2" height="2" fill="#fde047" />
          <rect x="5" y="8" width="2" height="2" fill="#f59e0b" />
          <rect x="6" y="9" width="2" height="2" fill="#b45309" />
          <rect x="7" y="10" width="2" height="2" fill="#f59e0b" />
          {/* Hilt & pommel */}
          <rect x="3" y="9" width="2" height="2" fill="#78350f" />
          <rect x="2" y="10" width="2" height="2" fill="#92400e" />
          <rect x="1" y="12" width="3" height="3" fill="#fbbf24" />
          <rect x="2" y="13" width="1" height="1" fill="#fef3c7" />
          {/* Sparkle */}
          <rect x="4" y="3" width="1" height="1" fill="#ffffff" />
          <rect x="12" y="7" width="1" height="1" fill="#e2e8f0" />
        </svg>
      );

    // MỘC: Chiếc lá ngọc bích có gân sáng
    case "moc":
      return (
        <svg {...shared}>
          {/* Leaf silhouette */}
          <rect x="9" y="1" width="5" height="2" fill="#180e16" />
          <rect x="6" y="2" width="8" height="4" fill="#180e16" />
          <rect x="4" y="4" width="10" height="5" fill="#180e16" />
          <rect x="3" y="6" width="9" height="5" fill="#180e16" />
          <rect x="4" y="9" width="6" height="3" fill="#180e16" />
          {/* Outer greens */}
          <rect x="9" y="2" width="4" height="2" fill="#22c55e" />
          <rect x="7" y="3" width="6" height="3" fill="#16a34a" />
          <rect x="5" y="5" width="7" height="3" fill="#15803d" />
          <rect x="4" y="7" width="6" height="3" fill="#15803d" />
          {/* Highlights */}
          <rect x="10" y="2" width="2" height="1" fill="#bbf7d0" />
          <rect x="8" y="3" width="3" height="2" fill="#4ade80" />
          <rect x="6" y="5" width="4" height="2" fill="#4ade80" />
          <rect x="5" y="7" width="3" height="1" fill="#86efac" />
          {/* Center vein */}
          <rect x="10" y="4" width="1" height="1" fill="#dcfce7" />
          <rect x="8" y="6" width="1" height="1" fill="#dcfce7" />
          <rect x="6" y="8" width="1" height="1" fill="#bbf7d0" />
          {/* Stem */}
          <rect x="3" y="11" width="2" height="2" fill="#78350f" />
          <rect x="2" y="13" width="2" height="2" fill="#451a03" />
          <rect x="3" y="12" width="1" height="1" fill="#a16207" />
        </svg>
      );

    // THỦY: Giọt nước pha lê xanh lam có bóng sáng
    case "thuy":
      return (
        <svg {...shared}>
          {/* Outline */}
          <rect x="7" y="1" width="2" height="2" fill="#180e16" />
          <rect x="6" y="3" width="4" height="2" fill="#180e16" />
          <rect x="4" y="5" width="8" height="3" fill="#180e16" />
          <rect x="3" y="7" width="10" height="5" fill="#180e16" />
          <rect x="4" y="11" width="8" height="3" fill="#180e16" />
          <rect x="6" y="13" width="4" height="2" fill="#180e16" />
          {/* Deep water body */}
          <rect x="7" y="2" width="2" height="2" fill="#38bdf8" />
          <rect x="6" y="4" width="4" height="2" fill="#0ea5e9" />
          <rect x="5" y="6" width="6" height="3" fill="#0284c7" />
          <rect x="4" y="8" width="8" height="3" fill="#0369a1" />
          <rect x="5" y="11" width="6" height="2" fill="#075985" />
          <rect x="6" y="13" width="4" height="1" fill="#0c4a6e" />
          {/* Bright inner wave */}
          <rect x="6" y="6" width="3" height="2" fill="#38bdf8" />
          <rect x="5" y="8" width="3" height="2" fill="#38bdf8" />
          <rect x="7" y="10" width="3" height="2" fill="#0ea5e9" />
          {/* Specular highlight */}
          <rect x="5" y="7" width="2" height="2" fill="#e0f2fe" />
          <rect x="7" y="4" width="1" height="1" fill="#bae6fd" />
          <rect x="6" y="11" width="2" height="1" fill="#7dd3fc" />
        </svg>
      );

    // HỎA: Ngọn lửa rực 3 lớp (đỏ -> cam -> vàng trắng)
    case "hoa":
      return (
        <svg {...shared}>
          {/* Outline */}
          <rect x="7" y="1" width="2" height="2" fill="#180e16" />
          <rect x="6" y="3" width="4" height="2" fill="#180e16" />
          <rect x="4" y="5" width="8" height="3" fill="#180e16" />
          <rect x="3" y="7" width="10" height="5" fill="#180e16" />
          <rect x="4" y="12" width="8" height="2" fill="#180e16" />
          <rect x="6" y="14" width="4" height="1" fill="#180e16" />
          {/* Outer red flame */}
          <rect x="7" y="2" width="2" height="2" fill="#dc2626" />
          <rect x="6" y="4" width="4" height="2" fill="#ef4444" />
          <rect x="5" y="6" width="6" height="3" fill="#dc2626" />
          <rect x="4" y="8" width="8" height="4" fill="#b91c1c" />
          <rect x="5" y="12" width="6" height="1" fill="#991b1b" />
          {/* Orange mid tongue */}
          <rect x="7" y="5" width="2" height="2" fill="#f97316" />
          <rect x="6" y="7" width="4" height="4" fill="#fb923c" />
          <rect x="5" y="9" width="6" height="3" fill="#f97316" />
          {/* Yellow hot core */}
          <rect x="7" y="8" width="2" height="2" fill="#fde047" />
          <rect x="6" y="10" width="4" height="2" fill="#facc15" />
          <rect x="7" y="11" width="2" height="2" fill="#fef9c3" />
          {/* Floating ember */}
          <rect x="11" y="3" width="1" height="1" fill="#fbbf24" />
          <rect x="4" y="4" width="1" height="1" fill="#f97316" />
        </svg>
      );

    // THỔ: Tinh thể đất đá / kim cương hổ phách
    case "tho":
      return (
        <svg {...shared}>
          {/* Outline */}
          <rect x="6" y="1" width="4" height="2" fill="#180e16" />
          <rect x="4" y="3" width="8" height="2" fill="#180e16" />
          <rect x="2" y="5" width="12" height="5" fill="#180e16" />
          <rect x="3" y="9" width="10" height="3" fill="#180e16" />
          <rect x="5" y="12" width="6" height="2" fill="#180e16" />
          <rect x="7" y="14" width="2" height="1" fill="#180e16" />
          {/* Facets */}
          <rect x="6" y="2" width="4" height="2" fill="#fcd34d" />
          <rect x="4" y="4" width="4" height="2" fill="#fbbf24" />
          <rect x="8" y="4" width="4" height="2" fill="#d97706" />
          <rect x="3" y="6" width="5" height="3" fill="#f59e0b" />
          <rect x="8" y="6" width="5" height="3" fill="#b45309" />
          <rect x="4" y="9" width="4" height="2" fill="#d97706" />
          <rect x="8" y="9" width="4" height="2" fill="#78350f" />
          <rect x="6" y="11" width="4" height="2" fill="#92400e" />
          <rect x="7" y="13" width="2" height="1" fill="#451a03" />
          {/* Top-left bright facet */}
          <rect x="6" y="2" width="2" height="2" fill="#fef3c7" />
          <rect x="4" y="5" width="2" height="2" fill="#fde68a" />
          <rect x="7" y="6" width="1" height="4" fill="#fef08a" />
        </svg>
      );
  }
}

/** Icon trái tim pixel 16x16 dùng cho ngọc hồi máu Match-3 */
export function HeartPixelIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 pixel-crisp ${className}`}
      aria-hidden="true"
    >
      <rect x="3" y="2" width="4" height="2" fill="#180e16" />
      <rect x="9" y="2" width="4" height="2" fill="#180e16" />
      <rect x="2" y="3" width="12" height="6" fill="#180e16" />
      <rect x="3" y="8" width="10" height="3" fill="#180e16" />
      <rect x="5" y="10" width="6" height="3" fill="#180e16" />
      <rect x="7" y="12" width="2" height="2" fill="#180e16" />
      <rect x="3" y="3" width="4" height="2" fill="#fb7185" />
      <rect x="9" y="3" width="4" height="2" fill="#f43f5e" />
      <rect x="3" y="5" width="10" height="3" fill="#f43f5e" />
      <rect x="4" y="8" width="8" height="2" fill="#e11d48" />
      <rect x="6" y="10" width="4" height="2" fill="#be123c" />
      <rect x="7" y="12" width="2" height="1" fill="#881337" />
      <rect x="4" y="4" width="2" height="1" fill="#ffe4e6" />
      <rect x="4" y="5" width="1" height="1" fill="#fecdd3" />
    </svg>
  );
}
