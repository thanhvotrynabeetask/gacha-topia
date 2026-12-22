"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  PxClose,
  PxCoins,
  PxCrown,
  PxInfo,
  PxSparkles,
  PxStar,
  PxZap,
} from "@/components/PixelIcons";
import type { BannerDef, GachaPullResult, PlayerSaveState, Rarity } from "@/types/game";
import {
  BANNERS,
  CREATURES,
  getCreatureById,
  isCreatureActive,
} from "@/lib/gameData";
import { RARITY_META, RARITY_ORDER } from "@/lib/elements";
import { executeGachaPull } from "@/lib/gacha";
import { sfx } from "@/lib/sfx";
import { CreatureSprite } from "@/components/CreatureSprite";
import { ElementBadge, RarityBadge } from "@/components/Badges";
import { PixelFxCanvas } from "@/components/PixelFxCanvas";
import { RARITY_PALETTE_KEY } from "@/lib/fxMap";

interface GachaTabProps {
  save: PlayerSaveState;
  onUpdateSave: (next: PlayerSaveState) => void;
  onNotify: (msg: string, tone?: "success" | "warn" | "info") => void;
}

type PullPhase = "idle" | "shaking" | "dropping" | "revealed";

const RARITY_RANK: Record<Rarity, number> = { C: 1, B: 2, A: 3, S: 4 };

/** Pixel Egg/Capsule miniature SVG inside the machine dome */
function PixelCapsule({
  color,
  highlight,
  delay = "0s",
  className = "",
}: {
  color: string;
  highlight: string;
  delay?: string;
  className?: string;
}) {
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 14 14"
      fill="none"
      style={{ animationDelay: delay }}
      className={`pixel-crisp animate-capsule-bounce ${className}`}
      aria-hidden="true"
    >
      {/* Outer ink */}
      <rect x="4" y="1" width="6" height="1" fill="#180e16" />
      <rect x="2" y="2" width="10" height="2" fill="#180e16" />
      <rect x="1" y="4" width="12" height="6" fill="#180e16" />
      <rect x="2" y="10" width="10" height="2" fill="#180e16" />
      <rect x="4" y="12" width="6" height="1" fill="#180e16" />
      {/* Top half colored */}
      <rect x="4" y="2" width="6" height="1" fill={color} />
      <rect x="3" y="3" width="8" height="2" fill={color} />
      <rect x="2" y="5" width="10" height="2" fill={color} />
      {/* Highlight */}
      <rect x="4" y="3" width="2" height="2" fill={highlight} />
      <rect x="3" y="5" width="1" height="1" fill={highlight} />
      {/* Belt */}
      <rect x="2" y="7" width="10" height="1" fill="#180e16" />
      {/* Bottom half cream */}
      <rect x="2" y="8" width="10" height="2" fill="#f3e7ce" />
      <rect x="3" y="10" width="8" height="1" fill="#dfd0b2" />
      <rect x="4" y="11" width="6" height="1" fill="#cbb996" />
      {/* Center button */}
      <rect x="6" y="6" width="2" height="2" fill="#180e16" />
      <rect x="6" y="7" width="2" height="1" fill="#fef3c7" />
    </svg>
  );
}

/** Mini icon representing the banner machine */
function BannerThumb({ isPremium }: { isPremium: boolean }) {
  return (
    <div
      className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-[3px] border-[#180e16] shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_3px_0_#180e16] ${
        isPremium
          ? "bg-gradient-to-b from-[#6b21a8] via-[#4c1d95] to-[#2e1065]"
          : "bg-gradient-to-b from-[#38bdf8] via-[#0284c7] to-[#0c4a6e]"
      }`}
    >
      <CreatureSprite
        creatureId={isPremium ? "kim_long_vuong" : "tho_than"}
        stage={1}
        state="idle"
        size={46}
      />
      {isPremium && (
        <span className="animate-sparkle-twinkle absolute -right-1 -top-1 text-[#fde047]">
          <PxSparkles className="h-4 w-4" />
        </span>
      )}
    </div>
  );
}

export function GachaTab({ save, onUpdateSave, onNotify }: GachaTabProps) {
  const [selectedBannerId, setSelectedBannerId] = useState<BannerDef["id"]>("standard");
  const [pullPhase, setPullPhase] = useState<PullPhase>("idle");
  const [lastResults, setLastResults] = useState<GachaPullResult[]>([]);
  const [flashRarity, setFlashRarity] = useState<Rarity>("C");
  const [fxTrigger, setFxTrigger] = useState(0);
  const [leverPulled, setLeverPulled] = useState(false);
  const [showRatesModal, setShowRatesModal] = useState(false);
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

  useEffect(() => {
    if (!showRatesModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowRatesModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showRatesModal]);

  const banner = useMemo(
    () => BANNERS.find((b) => b.id === selectedBannerId) ?? BANNERS[0],
    [selectedBannerId]
  );

  const isPremium = banner.id === "premium";
  const pity = save.pity[banner.id];
  const pityBPct = Math.min(100, Math.round((pity.pityB / banner.pityB) * 100));
  const pitySPct = Math.min(100, Math.round((pity.pityS / banner.pityS) * 100));
  const isBusy = pullPhase === "shaking" || pullPhase === "dropping";

  const selectedLog = useMemo(() => {
    if (!save.gachaLogs.length) return null;
    return save.gachaLogs.find((l) => l.id === selectedLogId) ?? save.gachaLogs[0];
  }, [save.gachaLogs, selectedLogId]);

  // Featured S-rank mascots flanking the capsule machine
  const leftShowcaseId = isPremium ? "kim_long_vuong" : "moc_phung";
  const rightShowcaseId = isPremium ? "tho_than" : "hoa_long_chua";
  const leftShowcase = getCreatureById(leftShowcaseId) ?? CREATURES.find((c) => c.rarity === "S");
  const rightShowcase = getCreatureById(rightShowcaseId) ?? CREATURES.find((c) => c.rarity === "S");

  const handlePull = (count: number) => {
    if (isBusy) return;
    const cost = count === banner.multiCount ? banner.multiCost : banner.singleCost * count;
    if (save.coins < cost) {
      sfx.playInvalidSwap();
      onNotify(`Không đủ Xu! Cần ${cost.toLocaleString("vi-VN")} Xu.`, "warn");
      return;
    }

    const { nextSave, results } = executeGachaPull(save, banner, count);
    const topRarity = results.reduce<Rarity>(
      (best, r) => (RARITY_RANK[r.creature.rarity] > RARITY_RANK[best] ? r.creature.rarity : best),
      "C"
    );

    setFlashRarity(topRarity);
    setFxTrigger((n) => n + 1);
    setLastResults([]);
    setLeverPulled(true);
    setPullPhase("shaking");
    sfx.playGachaShake();

    window.setTimeout(() => setLeverPulled(false), 480);

    // Lưu ngay để tránh mất lượt nếu user reload giữa chừng
    onUpdateSave(nextSave);

    window.setTimeout(() => {
      setPullPhase("dropping");
    }, topRarity === "S" ? 720 : 600);

    window.setTimeout(() => {
      setLastResults(results);
      setPullPhase("revealed");
      if (topRarity === "S") {
        sfx.playHighRarityBurst(true);
      } else if (topRarity === "A") {
        sfx.playHighRarityBurst(false);
      } else if (topRarity === "B") {
        sfx.playCapsuleOpen(true);
      } else {
        sfx.playCapsuleOpen(false);
      }
    }, topRarity === "S" ? 1520 : 1180);
  };

  const flashMeta = RARITY_META[flashRarity];

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-3.5">
      {/* ==================== 2 COMPACT BANNER SELECTOR CARDS ==================== */}
      <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2">
        {BANNERS.map((b) => {
          const active = b.id === selectedBannerId;
          const bPrem = b.id === "premium";
          return (
            <button
              key={b.id}
              type="button"
              disabled={isBusy}
              onClick={() => {
                sfx.playClick();
                setSelectedBannerId(b.id);
              }}
              className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl p-3.5 text-left transition ${
                bPrem
                  ? active
                    ? "pixel-panel-royal ring-2 ring-[#fbbf24]"
                    : "pixel-panel-royal opacity-75 hover:opacity-100"
                  : active
                    ? "pixel-panel-sky ring-2 ring-[#38bdf8]"
                    : "pixel-panel-sky opacity-75 hover:opacity-100"
              }`}
            >
              {/* Idle sparkle on premium selector */}
              {bPrem && active && (
                <PixelFxCanvas
                  fxId="powerStar"
                  triggerKey="banner-prem-star"
                  paletteKey="gold"
                  width={90}
                  height={90}
                  originY={48}
                  light={0.95}
                  loop
                  className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 opacity-65"
                />
              )}

              <BannerThumb isPremium={bPrem} />

              <div className="min-w-0 flex-1">
                <span
                  className={`inline-flex items-center gap-1 rounded-md border-2 border-[#180e16] px-2 py-0.5 font-display text-[11px] font-extrabold leading-none shadow-[0_2px_0_#180e16] ${
                    bPrem
                      ? "bg-gradient-to-b from-[#fde047] to-[#f59e0b] text-[#261405]"
                      : "bg-gradient-to-b from-[#7dd3fc] to-[#0284c7] text-[#051a2e]"
                  }`}
                >
                  {bPrem ? <PxCrown className="h-3 w-3" /> : <PxStar className="h-3 w-3" />}
                  {b.badgeText}
                </span>
                <h2 className="mt-1 truncate font-display text-lg font-extrabold leading-tight text-[#fef3c7] drop-shadow-[0_2px_0_#180e16]">
                  {b.name}
                </h2>
              </div>

              <div className="relative z-10 shrink-0 rounded-xl border-2 border-[#180e16] bg-[#1a1020]/90 px-3 py-2 text-right shadow-[inset_0_2px_0_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-end gap-1 font-num text-sm font-extrabold text-[#fde68a]">
                  <PxCoins className="h-4 w-4 text-[#fbbf24]" />
                  {b.singleCost.toLocaleString("vi-VN")}
                </div>
                <div className="font-num text-[11px] font-semibold text-[#d6be9c]">
                  x{b.multiCount}: {b.multiCost.toLocaleString("vi-VN")}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ==================== MAIN CAPSULE MACHINE STAGE ==================== */}
      <section
        className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl p-4 sm:p-5 ${
          isPremium ? "pixel-panel-royal" : "pixel-panel-sky"
        } ${pullPhase === "shaking" ? "animate-arena-shake" : ""}`}
      >
        {/* Top stage bar */}
        <div className="relative z-20 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="flex items-center gap-2 font-display text-xl font-extrabold leading-tight text-[#fef3c7] drop-shadow-[0_2px_0_#180e16] sm:text-2xl">
              {isPremium ? (
                <PxCrown className="h-5 w-5 shrink-0 text-[#fbbf24]" />
              ) : (
                <PxSparkles className="h-5 w-5 shrink-0 text-[#7dd3fc]" />
              )}
              <span className="truncate">{banner.name}</span>
            </h3>
            <p className="text-xs font-medium text-[#e6d1b5]">
              {isPremium
                ? "Lò luyện linh thú hoàng kim — Tỷ lệ S x3 • Ánh sáng cổ đại"
                : "Cỗ máy gỗ đồng — Tiết kiệm Xu & tích mảnh tiến hóa"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              sfx.playClick();
              setShowRatesModal(true);
            }}
            className="btn-pixel btn-pixel-wood shrink-0 px-3 py-1.5 text-xs sm:text-[13px]"
            title="Xem bảng tỷ lệ rơi & danh sách chiến thú"
          >
            <PxInfo className="h-4 w-4 text-[#fde68a]" />
            <span>Tỷ lệ</span>
          </button>
        </div>

        {/* Center Capsule Machine Arena */}
        <div className="relative mt-4 flex flex-1 min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-2xl border-[3px] border-[#180e16] bg-[#170f24]/90 p-4 shadow-[inset_0_6px_0_rgba(0,0,0,0.45)] sm:min-h-[340px]">
          {/* Elemental aura backdrop behind machine */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: isPremium
                ? "radial-gradient(circle at 50% 48%, rgba(251,191,36,0.28) 0%, rgba(168,85,247,0.18) 38%, transparent 72%)"
                : "radial-gradient(circle at 50% 48%, rgba(56,189,248,0.26) 0%, rgba(74,222,128,0.12) 40%, transparent 72%)",
            }}
          />

          {/* Subtle pixel stage pedestal floor */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 border-t-[3px] border-[#180e16]"
            style={{
              background: isPremium
                ? "linear-gradient(180deg, #4b2b1d 0%, #2c1813 100%)"
                : "linear-gradient(180deg, #3f2d21 0%, #261b16 100%)",
            }}
          />

          {/* Ambient pixelfx sparkle on Premium */}
          {pullPhase === "idle" && isPremium && (
            <PixelFxCanvas
              fxId="powerStar"
              triggerKey="idle-prem-ambient"
              paletteKey="gold"
              width={240}
              height={180}
              originY={96}
              light={0.9}
              loop
              className="pointer-events-none absolute inset-0 m-auto h-64 w-64 opacity-70"
            />
          )}

          {/* Flanking S-Rank Idle Showcase Creatures (visible on idle & shaking) */}
          {(pullPhase === "idle" || pullPhase === "shaking") && (
            <>
              {leftShowcase && (
                <div className="pointer-events-none absolute left-3 bottom-6 hidden flex-col items-center md:flex lg:left-12">
                  <div
                    className="relative flex h-32 w-32 items-center justify-center rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(251,191,36,0.28) 0%, transparent 70%)",
                    }}
                  >
                    <CreatureSprite
                      creatureId={leftShowcase.id}
                      stage={leftShowcase.id === "kim_long_vuong" ? 3 : 1}
                      state="idle"
                      size={118}
                      flipX
                      className="animate-float-idle drop-shadow-[0_6px_0_rgba(0,0,0,0.45)]"
                    />
                  </div>
                  <span className="mt-1 rounded-md border-2 border-[#180e16] bg-[#2a1a1f]/90 px-2 py-0.5 font-display text-[11px] font-bold text-[#fde68a]">
                    ★ {leftShowcase.name}
                  </span>
                </div>
              )}

              {rightShowcase && (
                <div className="pointer-events-none absolute right-3 bottom-6 hidden flex-col items-center md:flex lg:right-12">
                  <div
                    className="relative flex h-32 w-32 items-center justify-center rounded-full"
                    style={{
                      background: isPremium
                        ? "radial-gradient(circle, rgba(245,158,11,0.3) 0%, transparent 70%)"
                        : "radial-gradient(circle, rgba(251,146,60,0.28) 0%, transparent 70%)",
                    }}
                  >
                    <CreatureSprite
                      creatureId={rightShowcase.id}
                      stage={1}
                      state="idle"
                      size={104}
                      flipX
                      className="animate-float-idle drop-shadow-[0_6px_0_rgba(0,0,0,0.45)]"
                    />
                  </div>
                  <span className="mt-1 rounded-md border-2 border-[#180e16] bg-[#2a1a1f]/90 px-2 py-0.5 font-display text-[11px] font-bold text-[#fde68a]">
                    ★ {rightShowcase.name}
                  </span>
                </div>
              )}
            </>
          )}

          {/* Dropping FX */}
          {pullPhase === "dropping" && (
            <>
              <div
                className="pointer-events-none absolute inset-0 animate-pulse opacity-45"
                style={{
                  background: `radial-gradient(circle, ${flashMeta.hex} 0%, transparent 65%)`,
                }}
              />
              {flashRarity === "S" ? (
                <>
                  <PixelFxCanvas
                    fxId="chestOpen"
                    triggerKey={`drop-chest-${fxTrigger}`}
                    paletteKey="gold"
                    light={1.35}
                    speed={1.35}
                    className="pointer-events-none absolute inset-0 m-auto h-full w-full object-contain"
                  />
                  <PixelFxCanvas
                    fxId="magicCircle"
                    triggerKey={`drop-mc-${fxTrigger}`}
                    paletteKey="gold"
                    light={1.3}
                    speed={1.35}
                    className="pointer-events-none absolute inset-0 m-auto h-full w-full object-contain"
                  />
                </>
              ) : (
                <PixelFxCanvas
                  fxId="eggHatch"
                  triggerKey={`drop-egg-${fxTrigger}`}
                  paletteKey={RARITY_PALETTE_KEY[flashRarity]}
                  light={1.25}
                  speed={1.65}
                  className="pointer-events-none absolute inset-0 m-auto h-full w-full object-contain"
                />
              )}
            </>
          )}

          {/* Reveal Celebration FX */}
          {pullPhase === "revealed" && flashRarity === "S" && (
            <>
              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-amber-200/75 via-amber-400/40 to-transparent animate-legendary-flash" />
              <PixelFxCanvas
                fxId="sunburst"
                triggerKey={`sun-${fxTrigger}`}
                paletteKey="gold"
                light={1.4}
                loop
                className="pointer-events-none absolute inset-0 m-auto h-80 w-80 opacity-85"
              />
              <PixelFxCanvas
                fxId="confetti"
                triggerKey={`cf-${fxTrigger}`}
                paletteKey="gold"
                light={1.25}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            </>
          )}
          {pullPhase === "revealed" && flashRarity === "A" && (
            <>
              <PixelFxCanvas
                fxId="manaBurst"
                triggerKey={`rev-a-${fxTrigger}`}
                paletteKey="arcane"
                speed={1.1}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
              <PixelFxCanvas
                fxId="confetti"
                triggerKey={`cf-a-${fxTrigger}`}
                paletteKey="arcane"
                light={1.1}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
              />
            </>
          )}

          {/* ===== PIXEL GACHA CAPSULE MACHINE (Idle & Shaking) ===== */}
          {(pullPhase === "idle" || pullPhase === "shaking") && (
            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`relative flex items-end ${
                  pullPhase === "shaking" ? "animate-gacha-shake" : ""
                }`}
              >
                {/* Main Machine Body */}
                <div className="flex flex-col items-center">
                  {/* Crown / Top Cap */}
                  <div
                    className={`relative z-20 flex h-7 w-40 items-center justify-center rounded-t-2xl border-[3px] border-[#180e16] shadow-[inset_0_3px_0_rgba(255,255,255,0.4)] ${
                      isPremium
                        ? "bg-gradient-to-b from-[#fde047] via-[#f59e0b] to-[#b45309]"
                        : "bg-gradient-to-b from-[#9c6644] via-[#7c4d32] to-[#563422]"
                    }`}
                  >
                    <span className="font-pixel-en text-[8px] text-[#261405]">
                      {isPremium ? "ROYAL" : "TOPIA"}
                    </span>
                  </div>

                  {/* Glass Dome with bouncing Pixel Capsules */}
                  <div
                    className={`relative z-10 -mt-[3px] flex h-36 w-48 flex-col items-center justify-end overflow-hidden rounded-t-[44px] rounded-b-2xl border-[4px] border-[#180e16] p-2.5 sm:h-40 sm:w-52 ${
                      isPremium
                        ? "bg-gradient-to-b from-[#f5d0fe]/30 via-[#581c87]/55 to-[#2e1065]/90"
                        : "bg-gradient-to-b from-[#e0f2fe]/35 via-[#0369a1]/45 to-[#082f49]/85"
                    }`}
                    style={{
                      boxShadow: isPremium
                        ? "inset 0 8px 0 rgba(255,255,255,0.22), inset -8px -8px 0 rgba(20,8,40,0.45), 0 0 28px rgba(251,191,36,0.32)"
                        : "inset 0 8px 0 rgba(255,255,255,0.25), inset -8px -8px 0 rgba(6,24,42,0.45), 0 0 22px rgba(56,189,248,0.28)",
                    }}
                  >
                    {/* Glass specular reflection streak */}
                    <div className="pointer-events-none absolute left-4 top-3 h-16 w-3 rounded-full bg-white/30" />
                    <div className="pointer-events-none absolute left-8 top-2 h-6 w-2 rounded-full bg-white/25" />

                    {/* Capsules piling inside dome */}
                    <div className="relative z-10 flex items-end justify-center gap-1 -mb-1">
                      <PixelCapsule color="#a855f7" highlight="#e9d5ff" delay="0.1s" />
                      <PixelCapsule
                        color="#fbbf24"
                        highlight="#fef08a"
                        delay="0.45s"
                        className="scale-110 -translate-y-1"
                      />
                      <PixelCapsule color="#38bdf8" highlight="#bae6fd" delay="0.25s" />
                    </div>
                    <div className="relative z-10 flex items-end justify-center gap-1.5">
                      <PixelCapsule color="#4ade80" highlight="#bbf7d0" delay="0.6s" />
                      <PixelCapsule color="#fb923c" highlight="#fed7aa" delay="0.3s" />
                      <PixelCapsule color="#f43f5e" highlight="#fecdd3" delay="0.75s" />
                      <PixelCapsule color="#9aa5b1" highlight="#e2e8f0" delay="0.05s" />
                    </div>
                  </div>

                  {/* Wooden / Brass Base Pedestal with Chute */}
                  <div
                    className={`relative z-20 -mt-1 flex h-14 w-44 items-center justify-between rounded-b-2xl border-[4px] border-[#180e16] px-4 shadow-[inset_0_3px_0_rgba(255,255,255,0.25),0_6px_0_#180e16] ${
                      isPremium
                        ? "bg-gradient-to-b from-[#d97706] via-[#92400e] to-[#451a03]"
                        : "bg-gradient-to-b from-[#875436] via-[#623b24] to-[#3b2216]"
                    }`}
                  >
                    {/* Rotary dial */}
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handlePull(1)}
                      title="Gạt nhanh Quay x1!"
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-[#180e16] bg-gradient-to-b from-[#fde047] to-[#ca8a04] shadow-[0_2px_0_#180e16] transition-transform ${
                        leverPulled ? "rotate-90 scale-95" : "hover:rotate-12"
                      }`}
                    >
                      <span className="h-1 w-4 rounded bg-[#180e16]" />
                    </button>

                    {/* Chute slot */}
                    <div className="h-8 w-16 rounded-lg border-[3px] border-[#180e16] bg-[#140b14] shadow-[inset_0_4px_0_rgba(0,0,0,0.75)] flex items-center justify-center">
                      <span className="h-1.5 w-10 rounded bg-[#2d1e2f]" />
                    </div>
                  </div>
                </div>

                {/* Crank Lever on the right side */}
                <div className="relative -ml-1 mb-5 flex flex-col items-center">
                  <div
                    className={`origin-bottom transition-transform duration-200 ${
                      leverPulled || pullPhase === "shaking" ? "rotate-[42deg]" : "rotate-[12deg]"
                    }`}
                  >
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handlePull(1)}
                      aria-label="Kéo cần gạt Quay x1"
                      className="block h-5 w-5 -translate-x-1 rounded-full border-[3px] border-[#180e16] bg-gradient-to-b from-rose-400 to-rose-700 shadow-[0_2px_0_#180e16] hover:brightness-110"
                    />
                    <div className="mx-auto h-10 w-2.5 border-x-[2px] border-[#180e16] bg-gradient-to-r from-slate-200 to-slate-400" />
                  </div>
                  <div className="-mt-1 h-4 w-5 rounded-r-md border-[3px] border-[#180e16] bg-[#5c3621]" />
                </div>
              </div>

              {/* Compact Pity Energy Bars directly attached below machine dome */}
              <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2.5">
                <div className="rounded-xl border-[3px] border-[#180e16] bg-[#1e1526]/95 px-2.5 py-1.5 shadow-[0_3px_0_#180e16]">
                  <div className="mb-1 flex items-center justify-between gap-1 text-[11px] font-bold">
                    <span className="flex items-center gap-1 font-display text-sky-300">
                      <PxStar className="h-3 w-3" />
                      Pity B+
                    </span>
                    <span className="font-num text-[#fef3c7]">
                      {pity.pityB}/{banner.pityB}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full border-2 border-[#180e16] bg-[#120b18]">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-300"
                      style={{ width: `${pityBPct}%` }}
                    />
                  </div>
                </div>

                <div className="rounded-xl border-[3px] border-[#180e16] bg-[#1e1526]/95 px-2.5 py-1.5 shadow-[0_3px_0_#180e16]">
                  <div className="mb-1 flex items-center justify-between gap-1 text-[11px] font-bold">
                    <span className="flex items-center gap-1 font-display text-[#fbbf24]">
                      <PxCrown className="h-3 w-3" />
                      Pity S
                    </span>
                    <span className="font-num text-[#fef3c7]">
                      {pity.pityS}/{banner.pityS}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full border-2 border-[#180e16] bg-[#120b18]">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-200 transition-all duration-300"
                      style={{ width: `${pitySPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {pullPhase === "shaking" && (
                <p className="mt-2.5 font-display text-sm font-extrabold tracking-wide text-[#fde047] animate-pulse">
                  Đang lắc máy triệu hồi...
                </p>
              )}
            </div>
          )}

          {/* ===== DROPPING CAPSULE ===== */}
          {pullPhase === "dropping" && (
            <div className="relative z-10 flex flex-col items-center gap-3 animate-capsule-drop">
              <div
                className="relative h-28 w-28 overflow-hidden rounded-full border-[5px] border-[#180e16] shadow-2xl"
                style={{
                  boxShadow: `0 0 42px ${flashMeta.hex}`,
                }}
              >
                <div className="h-1/2 w-full" style={{ backgroundColor: flashMeta.hex }} />
                <div className="h-1/2 w-full bg-[#f5ead4]" />
                <div className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 bg-[#180e16]" />
                <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#180e16] bg-white animate-ping" />
              </div>
              <span
                className="rounded-lg border-[3px] border-[#180e16] bg-[#180e16]/85 px-3 py-1 font-display text-sm font-extrabold"
                style={{ color: flashMeta.hex }}
              >
                Tín hiệu cấp {flashRarity}!
              </span>
            </div>
          )}

          {/* ===== REVEALED RESULTS ===== */}
          {pullPhase === "revealed" && lastResults.length > 0 && (
            <div className="relative z-20 w-full space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-extrabold text-[#fef3c7]">
                    Kết quả triệu hồi ({lastResults.length})
                  </span>
                  {flashRarity === "S" && (
                    <span className="rounded-md border-2 border-[#180e16] bg-gradient-to-r from-[#fde047] via-[#fbbf24] to-[#f59e0b] px-2.5 py-0.5 font-pixel-en text-[9px] text-[#261405] shadow-[0_2px_0_#180e16] animate-pulse">
                      LEGENDARY S!
                    </span>
                  )}
                  {flashRarity === "A" && (
                    <span className="rounded-md border-2 border-[#180e16] bg-[#a855f7] px-2.5 py-0.5 font-pixel-en text-[9px] text-white shadow-[0_2px_0_#180e16]">
                      EPIC A!
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPullPhase("idle")}
                  className="btn-pixel btn-pixel-wood px-2.5 py-1 text-xs"
                >
                  Đóng kết quả
                </button>
              </div>

              <div
                className={`grid gap-2.5 ${
                  lastResults.length === 1
                    ? "mx-auto max-w-[260px] grid-cols-1"
                    : "grid-cols-2 sm:grid-cols-5"
                }`}
              >
                {lastResults.map((res, idx) => {
                  const rMeta = RARITY_META[res.creature.rarity];
                  return (
                    <div
                      key={`${res.creature.id}-${idx}`}
                      style={{ animationDelay: `${idx * 65}ms` }}
                      className={`relative flex flex-col items-center rounded-xl border-[3px] bg-gradient-to-b p-2.5 text-center animate-pop-in ${rMeta.borderClass} ${rMeta.bgTintClass} ${
                        res.creature.rarity === "S"
                          ? "animate-legendary-glow"
                          : rMeta.glowClass
                      }`}
                    >
                      <div className="mb-1 flex w-full items-center justify-between gap-1">
                        <RarityBadge rarity={res.creature.rarity} size="xs" />
                        {res.isNew ? (
                          <span className="rounded border-2 border-[#180e16] bg-emerald-400 px-1.5 py-0.5 font-pixel-en text-[7px] text-[#05251a]">
                            NEW
                          </span>
                        ) : res.coinsRefunded > 0 ? (
                          <span className="rounded border-2 border-[#180e16] bg-amber-400 px-1 py-0.5 font-num text-[10px] font-extrabold text-[#261405]">
                            +{res.coinsRefunded}
                          </span>
                        ) : (
                          <span className="rounded border-2 border-[#180e16] bg-sky-300 px-1 py-0.5 font-num text-[10px] font-extrabold text-[#062033]">
                            +{res.shardsGained}M
                          </span>
                        )}
                      </div>

                      <CreatureSprite
                        creatureId={res.creature.id}
                        stage={1}
                        state="idle"
                        size={lastResults.length === 1 ? 92 : 68}
                      />

                      <p className="mt-1 line-clamp-1 font-display text-xs font-bold text-[#fef3c7]">
                        {res.creature.name}
                      </p>
                      <div className="mt-1">
                        <ElementBadge element={res.creature.element} size="xs" />
                      </div>

                      {(res.wasPityS || res.wasPityB) && (
                        <span className="mt-1 rounded border border-[#180e16] bg-[#fbbf24]/25 px-1.5 py-0.5 font-pixel-en text-[7px] text-[#fde68a]">
                          {res.wasPityS ? "PITY S" : "PITY B+"}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ===== BIG 3D BEVEL PULL BUTTONS ===== */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={isBusy}
            onClick={() => handlePull(1)}
            className={`btn-pixel px-4 py-3.5 text-base ${
              save.coins >= banner.singleCost ? "btn-pixel-wood" : "btn-pixel-wood opacity-60"
            }`}
          >
            <PxSparkles className="h-5 w-5 text-[#7dd3fc]" />
            <span>Quay x1</span>
            <span className="ml-1 inline-flex items-center gap-1 rounded-lg border-2 border-[#180e16] bg-[#1a1020] px-2.5 py-0.5 font-num text-sm font-extrabold text-[#fde68a]">
              <PxCoins className="h-4 w-4 text-[#fbbf24]" />
              {banner.singleCost.toLocaleString("vi-VN")}
            </span>
          </button>

          <button
            type="button"
            disabled={isBusy}
            onClick={() => handlePull(banner.multiCount)}
            className={`btn-pixel px-4 py-3.5 text-base ${
              isPremium ? "btn-pixel-gold" : "btn-pixel-sky"
            }`}
          >
            <PxZap className="h-5 w-5" />
            <span>Quay x{banner.multiCount}</span>
            <span className="ml-1 inline-flex items-center gap-1 rounded-lg border-2 border-[#180e16] bg-[#1a1020]/90 px-2.5 py-0.5 font-num text-sm font-extrabold text-[#fde68a]">
              <PxCoins className="h-4 w-4 text-[#fbbf24]" />
              {banner.multiCost.toLocaleString("vi-VN")}
            </span>
          </button>
        </div>
      </section>

      {/* ==================== AVATAR-ONLY GACHA HISTORY STRIP ==================== */}
      <section className="pixel-panel-wood rounded-2xl p-3.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PxStar className="h-4 w-4 text-[#fbbf24]" />
            <h3 className="font-display text-sm font-extrabold text-[#fef3c7]">
              Lịch Sử Quay Gần Đây
            </h3>
            <span className="font-num text-xs text-[#d6be9c]">
              ({save.gachaLogs.length} lượt)
            </span>
          </div>

          {selectedLog &&
            (() => {
              const def = getCreatureById(selectedLog.creatureId);
              if (!def) return null;
              return (
                <div className="flex items-center gap-2 rounded-lg border-2 border-[#180e16] bg-[#1e1526] px-2.5 py-1 text-xs">
                  <RarityBadge rarity={selectedLog.rarity} size="xs" />
                  <span className="font-display font-bold text-[#fef3c7]">{def.name}</span>
                  <ElementBadge element={def.element} size="xs" showLabel={false} />
                  {selectedLog.isNew ? (
                    <span className="font-pixel-en text-[8px] text-emerald-300">NEW</span>
                  ) : selectedLog.coinsRefunded > 0 ? (
                    <span className="font-num font-bold text-[#fde047]">
                      +{selectedLog.coinsRefunded} Xu
                    </span>
                  ) : (
                    <span className="font-num font-bold text-sky-300">
                      +{selectedLog.shardsGained} Mảnh
                    </span>
                  )}
                </div>
              );
            })()}
        </div>

        {save.gachaLogs.length === 0 ? (
          <p className="py-3 text-center text-xs text-[#d6be9c]">
            Chưa có lượt quay nào. Hãy gạt cần để triệu hồi chiến thú đầu tiên!
          </p>
        ) : (
          <div className="flex gap-2 overflow-x-auto pb-1.5 pt-1">
            {save.gachaLogs.slice(0, 24).map((log) => {
              const def = getCreatureById(log.creatureId);
              if (!def) return null;
              const meta = RARITY_META[log.rarity];
              const isSelected = selectedLog?.id === log.id;
              return (
                <button
                  key={log.id}
                  type="button"
                  onClick={() => {
                    sfx.playClick();
                    setSelectedLogId(log.id);
                  }}
                  title={`${def.name} (${log.rarity})`}
                  className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-[3px] bg-[#1e1526] transition hover:-translate-y-0.5 ${meta.borderClass} ${
                    isSelected
                      ? "ring-2 ring-[#fef3c7] -translate-y-0.5"
                      : "opacity-90 hover:opacity-100"
                  }`}
                >
                  <CreatureSprite creatureId={def.id} stage={1} size={42} />
                  <span
                    className="absolute bottom-0 left-0 rounded-tr-md border-t border-r border-[#180e16] bg-[#180e16]/90 px-1 font-pixel-en text-[7px]"
                    style={{ color: meta.hex }}
                  >
                    {log.rarity}
                  </span>
                  {log.isNew && (
                    <span className="absolute -right-1 -top-1.5 rounded border-2 border-[#180e16] bg-emerald-400 px-1 font-pixel-en text-[6px] text-[#05251a]">
                      NEW
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ==================== RATES MODAL ==================== */}
      {showRatesModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0814]/82 p-4 backdrop-blur-xs"
          onClick={() => setShowRatesModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="pixel-panel-wood relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-5 animate-pop-in"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-display text-xl font-extrabold text-[#fef3c7]">
                  Bảng Tỷ Lệ Rơi • {banner.name}
                </h2>
                <p className="mt-1 text-xs text-[#e0c8a8]">
                  Bảo hiểm: <strong className="font-num text-sky-300">{banner.pityB} lượt</strong> chắc chắn B+ •{" "}
                  <strong className="font-num text-[#fbbf24]">{banner.pityS} lượt</strong> chắc chắn S.
                  Quay trùng nhận +1 Mảnh; đã Cấp 3 quy đổi thành Xu.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRatesModal(false)}
                className="btn-pixel btn-pixel-wood h-9 w-9 shrink-0 !p-0"
                aria-label="Đóng"
              >
                <PxClose className="h-4 w-4" />
              </button>
            </div>

            {/* Rate summary */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {RARITY_ORDER.map((r) => {
                const meta = RARITY_META[r];
                return (
                  <div
                    key={r}
                    className={`rounded-xl border-[3px] bg-[#1e1526] p-3 text-center shadow-[0_3px_0_#180e16] ${meta.borderClass}`}
                  >
                    <div className={`font-pixel-en text-[10px] ${meta.textClass}`}>
                      {r}·{meta.label.toUpperCase()}
                    </div>
                    <div className="mt-1.5 font-num text-2xl font-extrabold text-[#fef3c7]">
                      {banner.rates[r]}%
                    </div>
                    <div className="mt-1 flex items-center justify-center gap-1 font-num text-[11px] text-[#d6be9c]">
                      <PxCoins className="h-3 w-3 text-[#fbbf24]" />+{banner.dupeRefundCoins[r]} Xu
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pool List */}
            <div className="mt-5 space-y-4">
              {[...RARITY_ORDER].reverse().map((r) => {
                const list = CREATURES.filter((c) => c.rarity === r && isCreatureActive(c));
                const meta = RARITY_META[r];
                return (
                  <div key={r}>
                    <div className="mb-2 flex items-center gap-2">
                      <RarityBadge rarity={r} full />
                      <span className="font-num text-xs text-[#d6be9c]">
                        {list.length > 0
                          ? `${list.length} loài (${(banner.rates[r] / list.length).toFixed(2)}% / loài)`
                          : "Tạm tắt trong Admin"}
                      </span>
                    </div>
                    {list.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {list.map((c) => (
                          <div
                            key={c.id}
                            className={`flex flex-col items-center rounded-xl border-2 bg-[#1e1526] p-2 text-center ${meta.borderClass}`}
                          >
                            <CreatureSprite creatureId={c.id} stage={1} size={50} />
                            <p className="mt-1 line-clamp-1 font-display text-xs font-bold text-[#fef3c7]">
                              {c.name}
                            </p>
                            <div className="mt-1">
                              <ElementBadge element={c.element} size="xs" />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
