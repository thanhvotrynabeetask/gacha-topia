import type { ElementType, Rarity } from "@/types/game";

export const ELEMENT_ORDER: ElementType[] = ["kim", "moc", "thuy", "hoa", "tho"];

export interface ElementMeta {
  id: ElementType;
  label: string;
  short: string;
  color: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  gemBg: string;
  symbol: string;
  beats: ElementType;
  weakTo: ElementType;
}

/**
 * Quy tắc Ngũ hành tương khắc:
 * Kim > Mộc, Mộc > Thổ, Thổ > Thủy, Thủy > Hỏa, Hỏa > Kim
 */
export const ELEMENT_META: Record<ElementType, ElementMeta> = {
  kim: {
    id: "kim",
    label: "Kim",
    short: "KIM",
    color: "#e2e8f0",
    bgClass: "bg-slate-400/15",
    borderClass: "border-slate-300/60",
    textClass: "text-slate-200",
    gemBg: "from-slate-200 via-slate-400 to-slate-600",
    symbol: "⚔",
    beats: "moc",
    weakTo: "hoa",
  },
  moc: {
    id: "moc",
    label: "Mộc",
    short: "MỘC",
    color: "#4ade80",
    bgClass: "bg-emerald-500/15",
    borderClass: "border-emerald-400/60",
    textClass: "text-emerald-300",
    gemBg: "from-emerald-300 via-emerald-500 to-green-700",
    symbol: "✿",
    beats: "tho",
    weakTo: "kim",
  },
  thuy: {
    id: "thuy",
    label: "Thủy",
    short: "THỦY",
    color: "#38bdf8",
    bgClass: "bg-sky-500/15",
    borderClass: "border-sky-400/60",
    textClass: "text-sky-300",
    gemBg: "from-cyan-200 via-sky-500 to-blue-700",
    symbol: "💧",
    beats: "hoa",
    weakTo: "tho",
  },
  hoa: {
    id: "hoa",
    label: "Hỏa",
    short: "HỎA",
    color: "#fb923c",
    bgClass: "bg-orange-500/15",
    borderClass: "border-orange-400/60",
    textClass: "text-orange-300",
    gemBg: "from-yellow-300 via-orange-500 to-red-700",
    symbol: "🔥",
    beats: "kim",
    weakTo: "thuy",
  },
  tho: {
    id: "tho",
    label: "Thổ",
    short: "THỔ",
    color: "#f59e0b",
    bgClass: "bg-amber-500/15",
    borderClass: "border-amber-400/60",
    textClass: "text-amber-300",
    gemBg: "from-amber-200 via-amber-500 to-amber-800",
    symbol: "◆",
    beats: "thuy",
    weakTo: "moc",
  },
};

export interface RarityMeta {
  id: Rarity;
  label: string;
  hex: string;
  borderClass: string;
  badgeClass: string;
  glowClass: string;
  textClass: string;
  bgTintClass: string;
}

export const RARITY_ORDER: Rarity[] = ["C", "B", "A", "S"];

export const RARITY_META: Record<Rarity, RarityMeta> = {
  C: {
    id: "C",
    label: "Common",
    hex: "#9aa5b1",
    borderClass: "border-[#9aa5b1]",
    badgeClass: "bg-[#3a434d] text-[#e5ebf0] border-[#9aa5b1]",
    glowClass: "shadow-[0_3px_0_#180e16]",
    textClass: "text-[#cbd5e1]",
    bgTintClass: "from-[#444e59]/80 to-[#241b28]",
  },
  B: {
    id: "B",
    label: "Rare",
    hex: "#38bdf8",
    borderClass: "border-[#38bdf8]",
    badgeClass: "bg-[#0c4a6e] text-[#bae6fd] border-[#38bdf8]",
    glowClass: "shadow-[0_3px_0_#180e16,0_0_14px_rgba(56,189,248,0.28)]",
    textClass: "text-[#38bdf8]",
    bgTintClass: "from-[#144a75]/80 to-[#1c1b2e]",
  },
  A: {
    id: "A",
    label: "Epic",
    hex: "#a855f7",
    borderClass: "border-[#a855f7]",
    badgeClass: "bg-[#4c1d95] text-[#e9d5ff] border-[#a855f7]",
    glowClass: "shadow-[0_3px_0_#180e16,0_0_18px_rgba(168,85,247,0.4)]",
    textClass: "text-[#c084fc]",
    bgTintClass: "from-[#47216b]/85 to-[#22152e]",
  },
  S: {
    id: "S",
    label: "Legendary",
    hex: "#fbbf24",
    borderClass: "border-[#fbbf24]",
    badgeClass: "bg-[#78350f] text-[#fef08a] border-[#fbbf24]",
    glowClass: "shadow-[0_3px_0_#180e16,0_0_24px_rgba(251,191,36,0.52)]",
    textClass: "text-[#fbbf24]",
    bgTintClass: "from-[#6e4512]/90 via-[#42271b]/85 to-[#241524]",
  },
};

export interface ElementAdvantageResult {
  multiplier: number;
  relation: "advantage" | "disadvantage" | "neutral";
  label: string;
}

/** Tính hệ số khắc hệ: x1.3 khi khắc, x0.8 khi bị khắc, x1.0 trung tính */
export function getElementMultiplier(
  attacker: ElementType,
  defender: ElementType
): ElementAdvantageResult {
  if (ELEMENT_META[attacker].beats === defender) {
    return { multiplier: 1.3, relation: "advantage", label: "KHẮC HỆ x1.3" };
  }
  if (ELEMENT_META[attacker].weakTo === defender) {
    return { multiplier: 0.8, relation: "disadvantage", label: "BỊ KHẮC x0.8" };
  }
  return { multiplier: 1.0, relation: "neutral", label: "" };
}
