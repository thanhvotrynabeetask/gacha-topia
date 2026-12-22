"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Coins,
  Gift,
  History,
  Info,
  Sparkles,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import type { BannerDef, GachaPullResult, PlayerSaveState, Rarity } from "@/types/game";
import {
  BANNERS,
  CREATURES,
  getCreatureById,
  getNextDailyReward,
  isCreatureActive,
  isDailyAvailable,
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
  onOpenDaily: () => void;
  onDevAddCoins: () => void;
  onNotify: (msg: string, tone?: "success" | "warn" | "info") => void;
}

type PullPhase = "idle" | "shaking" | "dropping" | "revealed";

const RARITY_RANK: Record<Rarity, number> = { C: 1, B: 2, A: 3, S: 4 };

export function GachaTab({
  save,
  onUpdateSave,
  onOpenDaily,
  onDevAddCoins,
  onNotify,
}: GachaTabProps) {
  const [selectedBannerId, setSelectedBannerId] = useState<BannerDef["id"]>("standard");
  const [pullPhase, setPullPhase] = useState<PullPhase>("idle");
  const [lastResults, setLastResults] = useState<GachaPullResult[]>([]);
  const [flashRarity, setFlashRarity] = useState<Rarity>("C");
  const [fxTrigger, setFxTrigger] = useState(0);
  const [showRatesModal, setShowRatesModal] = useState(false);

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

  const pity = save.pity[banner.id];
  const pityBPct = Math.min(100, Math.round((pity.pityB / banner.pityB) * 100));
  const pitySPct = Math.min(100, Math.round((pity.pityS / banner.pityS) * 100));
  const canDaily = isDailyAvailable(save);
  const nextDaily = getNextDailyReward(save);

  const isBusy = pullPhase === "shaking" || pullPhase === "dropping";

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
    setPullPhase("shaking");
    sfx.playGachaShake();

    // Lưu ngay để tránh mất lượt nếu user reload giữa chừng
    onUpdateSave(nextSave);

    window.setTimeout(() => {
      setPullPhase("dropping");
    }, topRarity === "S" ? 720 : 620);

    window.setTimeout(() => {
      setLastResults(results);
      setPullPhase("revealed");
      if (topRarity === "S") {
        sfx.playHighRarityBurst(true);
      } else if (topRarity === "A") {
        sfx.playHighRarityBurst(false);
      } else {
        sfx.playCapsuleOpen();
      }
    }, topRarity === "S" ? 1480 : 1150);
  };

  const flashMeta = RARITY_META[flashRarity];

  return (
    <div className="flex flex-1 flex-col gap-4">
      {/* Banner Selector */}
      <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4">
        {BANNERS.map((b) => {
          const active = b.id === selectedBannerId;
          const bPity = save.pity[b.id];
          return (
            <button
              key={b.id}
              type="button"
              disabled={isBusy}
              onClick={() => {
                sfx.playClick();
                setSelectedBannerId(b.id);
              }}
              className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition ${
                active
                  ? b.id === "premium"
                    ? "border-yellow-400 bg-gradient-to-br from-yellow-500/20 via-amber-900/20 to-[#0e1730] shadow-[0_0_24px_rgba(250,204,21,0.22)]"
                    : "border-sky-400 bg-gradient-to-br from-sky-500/20 via-blue-950/30 to-[#0e1730] shadow-[0_0_24px_rgba(56,189,248,0.2)]"
                  : "border-slate-800 bg-[#0c142a]/80 hover:border-slate-600"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-wider ${
                      b.id === "premium"
                        ? "border-yellow-400/60 bg-yellow-400/15 text-yellow-300"
                        : "border-sky-400/60 bg-sky-400/15 text-sky-300"
                    }`}
                  >
                    {b.badgeText}
                  </span>
                  <h2 className="mt-1.5 text-base font-extrabold text-white">{b.name}</h2>
                  <p className="mt-0.5 text-xs text-slate-400">{b.subtitle}</p>
                </div>
                <div className="shrink-0 text-right font-mono text-xs">
                  <div className="font-extrabold text-yellow-300">{b.singleCost} Xu</div>
                  <div className="text-[10px] text-slate-400">
                    x{b.multiCount}: {b.multiCost}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                <span className="text-[#4ade80]">C:{b.rates.C}%</span>
                <span className="text-[#38bdf8]">B:{b.rates.B}%</span>
                <span className="text-[#c084fc]">A:{b.rates.A}%</span>
                <span className="text-[#facc15]">S:{b.rates.S}%</span>
                <span className="ml-auto text-slate-500">Đã quay: {bPity.totalPulls}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Machine Panel */}
      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        <section
          className={`relative flex flex-col overflow-hidden rounded-2xl border p-4 sm:p-6 lg:col-span-8 ${
            banner.id === "premium"
              ? "border-yellow-400/50 bg-gradient-to-b from-[#1a1830] via-[#0e162f] to-[#0a1022]"
              : "border-sky-400/40 bg-gradient-to-b from-[#0e1f38] via-[#0e162f] to-[#0a1022]"
          }`}
        >
          {/* Header & Info button */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-white sm:text-xl">{banner.name}</h3>
              <p className="text-xs text-slate-300">
                Chiến thú <strong className="text-yellow-300">chỉ nhận được duy nhất</strong> từ máy Gacha
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setShowRatesModal(true);
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-600/80 bg-slate-800/90 px-2.5 py-1.5 text-xs font-bold text-slate-200 transition hover:border-sky-400 hover:text-white"
              title="Xem bảng tỷ lệ rơi & danh sách thú"
            >
              <Info className="h-4 w-4 text-sky-300" />
              <span>Tỷ lệ</span>
            </button>
          </div>

          {/* Pity Bars */}
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-sky-400/30 bg-slate-950/60 p-2.5">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold">
                <span className="text-sky-300">Bảo hiểm B+</span>
                <span className="font-mono text-slate-200">
                  {pity.pityB}/{banner.pityB}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-300"
                  style={{ width: `${pityBPct}%` }}
                />
              </div>
              <p className="mt-1 text-[10px] text-slate-400">
                Còn <strong className="text-sky-300">{Math.max(1, banner.pityB - pity.pityB)}</strong> lượt chắc chắn B+
              </p>
            </div>

            <div className="rounded-xl border border-yellow-400/35 bg-slate-950/60 p-2.5">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold">
                <span className="text-yellow-300">Bảo hiểm Legendary (S)</span>
                <span className="font-mono text-slate-200">
                  {pity.pityS}/{banner.pityS}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-yellow-200 transition-all duration-300"
                  style={{ width: `${pitySPct}%` }}
                />
              </div>
              <p className="mt-1 text-[10px] text-slate-400">
                Còn <strong className="text-yellow-300">{Math.max(1, banner.pityS - pity.pityS)}</strong> lượt chắc chắn S
              </p>
            </div>
          </div>

          {/* Gacha Capsule Stage */}
          <div className="relative mt-5 flex flex-1 min-h-[240px] flex-col items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/70 p-4 sm:min-h-[280px] sm:p-6 overflow-hidden">
            {/* Radial flash on drop */}
            {pullPhase === "dropping" && (
              <>
                <div
                  className="pointer-events-none absolute inset-0 animate-pulse opacity-50"
                  style={{
                    background: `radial-gradient(circle, ${flashMeta.hex} 0%, transparent 65%)`,
                  }}
                />
                {flashRarity === "S" ? (
                  <>
                    <PixelFxCanvas
                      fxId="magicCircle"
                      triggerKey={`drop-mc-${fxTrigger}`}
                      paletteKey="gold"
                      width={220}
                      height={180}
                      originY={120}
                      light={1.45}
                      speed={1.35}
                      className="absolute inset-0 m-auto h-full w-full object-contain"
                    />
                    <PixelFxCanvas
                      fxId="flamePillar"
                      triggerKey={`drop-fp-${fxTrigger}`}
                      paletteKey="gold"
                      width={220}
                      height={200}
                      originY={175}
                      light={1.6}
                      speed={1.3}
                      className="absolute inset-0 m-auto h-full w-full object-contain"
                    />
                  </>
                ) : (
                  <PixelFxCanvas
                    fxId="manaBurst"
                    triggerKey={`drop-${fxTrigger}`}
                    paletteKey={RARITY_PALETTE_KEY[flashRarity]}
                    width={220}
                    height={160}
                    originY={95}
                    speed={1.25}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                )}
              </>
            )}

            {/* Idle ambient sparkle on Premium banner */}
            {pullPhase === "idle" && banner.id === "premium" && (
              <PixelFxCanvas
                fxId="powerStar"
                triggerKey="idle-premium"
                paletteKey="gold"
                width={160}
                height={140}
                originY={76}
                light={0.9}
                loop
                className="absolute inset-0 m-auto h-44 w-44 opacity-65"
              />
            )}

            {/* Reveal celebration FX for A / S */}
            {pullPhase === "revealed" && flashRarity === "S" && (
              <>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-yellow-200/80 via-amber-400/50 to-transparent animate-legendary-flash z-20" />
                <PixelFxCanvas
                  fxId="sunburst"
                  triggerKey={`sun-${fxTrigger}`}
                  paletteKey="gold"
                  width={180}
                  height={180}
                  originY={90}
                  light={1.45}
                  loop
                  className="absolute inset-0 m-auto h-80 w-80 opacity-85"
                />
                <PixelFxCanvas
                  fxId="holyPillar"
                  triggerKey={`hp-${fxTrigger}`}
                  paletteKey="gold"
                  width={220}
                  height={200}
                  originY={175}
                  light={1.6}
                  speed={1.1}
                  className="absolute inset-0 m-auto h-full w-full object-contain"
                />
                <PixelFxCanvas
                  fxId="fireworkBurst"
                  triggerKey={`fw-${fxTrigger}`}
                  paletteKey="gold"
                  width={240}
                  height={180}
                  originX={55}
                  originY={95}
                  light={1.4}
                  loop
                  className="absolute inset-0 h-full w-full object-cover opacity-90"
                />
                <PixelFxCanvas
                  fxId="confetti"
                  triggerKey={`cf-${fxTrigger}`}
                  paletteKey="gold"
                  width={240}
                  height={160}
                  originY={70}
                  light={1.2}
                  speed={1.0}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </>
            )}
            {pullPhase === "revealed" && flashRarity === "A" && (
              <PixelFxCanvas
                fxId="manaBurst"
                triggerKey={`rev-${fxTrigger}`}
                paletteKey="arcane"
                width={240}
                height={160}
                originY={78}
                speed={1.1}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            {pullPhase === "idle" && (
              <div className="flex flex-col items-center gap-4 text-center">
                {/* Arcade Gacha Machine illustration */}
                <div
                  className={`relative flex h-32 w-32 sm:h-36 sm:w-36 lg:h-40 lg:w-40 flex-col items-center justify-center rounded-3xl border-2 bg-gradient-to-b from-slate-800 to-slate-950 ${
                    banner.id === "premium"
                      ? "border-yellow-400 animate-legendary-glow"
                      : "border-sky-400 shadow-[0_0_28px_rgba(56,189,248,0.3)]"
                  }`}
                >
                  <div className="flex gap-2 -mt-1">
                    <span className="h-5 w-5 rounded-full bg-[#4ade80] border border-white/40" />
                    <span className="h-5 w-5 rounded-full bg-[#38bdf8] border border-white/40" />
                    <span className="h-5 w-5 rounded-full bg-[#c084fc] border border-white/40" />
                  </div>
                  <div className="mt-2 flex gap-2">
                    <span className="h-6 w-6 rounded-full bg-[#facc15] border border-white/60 shadow-[0_0_10px_#facc15]" />
                    <span className="h-5 w-5 rounded-full bg-orange-400 border border-white/40 self-end" />
                  </div>
                  <div className="mt-3 h-3.5 w-16 rounded-full bg-slate-950 border border-slate-600" />
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-300">
                  Chọn <strong className="text-white">Quay x1</strong> hoặc{" "}
                  <strong className="text-yellow-300">Quay x5</strong> để mở bóng chiến thú!
                </p>
              </div>
            )}

            {pullPhase === "shaking" && (
              <div className="flex flex-col items-center gap-4">
                <div
                  className={`flex h-32 w-32 sm:h-36 sm:w-36 lg:h-40 lg:w-40 flex-col items-center justify-center rounded-3xl border-2 bg-gradient-to-b from-slate-700 to-slate-950 animate-gacha-shake ${
                    banner.id === "premium" ? "border-yellow-400" : "border-sky-400"
                  }`}
                >
                  <div className="flex gap-2.5">
                    <span className="h-6 w-6 rounded-full bg-[#facc15]" />
                    <span className="h-6 w-6 rounded-full bg-[#c084fc]" />
                  </div>
                  <div className="mt-2.5 flex gap-2.5">
                    <span className="h-6 w-6 rounded-full bg-[#38bdf8]" />
                    <span className="h-6 w-6 rounded-full bg-[#4ade80]" />
                  </div>
                </div>
                <span className="font-mono text-xs sm:text-sm font-extrabold tracking-widest text-yellow-300 animate-pulse">
                  ĐANG LẮC MÁY...
                </span>
              </div>
            )}

            {pullPhase === "dropping" && (
              <div className="flex flex-col items-center gap-3 animate-capsule-drop">
                <div
                  className="relative h-24 w-24 rounded-full border-4 shadow-2xl overflow-hidden"
                  style={{
                    borderColor: flashMeta.hex,
                    boxShadow: `0 0 36px ${flashMeta.hex}`,
                  }}
                >
                  <div
                    className="h-1/2 w-full"
                    style={{ backgroundColor: flashMeta.hex }}
                  />
                  <div className="h-1/2 w-full bg-slate-900" />
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-slate-950" />
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-full border-4 border-slate-950 bg-white animate-ping"
                  />
                </div>
                <span
                  className="font-mono text-sm font-extrabold tracking-widest"
                  style={{ color: flashMeta.hex }}
                >
                  PHÁT HIỆN BẬC {flashRarity}!
                </span>
              </div>
            )}

            {pullPhase === "revealed" && lastResults.length > 0 && (
              <div className="relative z-10 w-full space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-yellow-300">
                      KẾT QUẢ ({lastResults.length} LƯỢT)
                    </span>
                    {flashRarity === "S" && (
                      <span className="rounded-md border border-yellow-200 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 px-2 py-0.5 font-mono text-[10px] font-black text-slate-950 shadow-[0_0_16px_rgba(250,204,21,0.85)] animate-pulse">
                        ★ LEGENDARY S ★
                      </span>
                    )}
                    {flashRarity === "A" && (
                      <span className="rounded-md border border-purple-300 bg-purple-500/30 px-2 py-0.5 font-mono text-[10px] font-black text-purple-100">
                        ★ EPIC A ★
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setPullPhase("idle")}
                    className="text-[11px] font-semibold text-slate-300 hover:text-white"
                  >
                    Thu gọn
                  </button>
                </div>

                <div
                  className={`grid gap-2.5 ${
                    lastResults.length === 1
                      ? "grid-cols-1 max-w-[280px] mx-auto"
                      : "grid-cols-2 sm:grid-cols-5"
                  }`}
                >
                  {lastResults.map((res, idx) => {
                    const rMeta = RARITY_META[res.creature.rarity];
                    return (
                      <div
                        key={`${res.creature.id}-${idx}`}
                        style={{ animationDelay: `${idx * 65}ms` }}
                        className={`relative flex flex-col items-center rounded-xl border-2 bg-gradient-to-b p-2.5 text-center animate-pop-in ${rMeta.borderClass} ${rMeta.bgTintClass} ${
                          res.creature.rarity === "S"
                            ? "animate-legendary-glow"
                            : rMeta.glowClass
                        }`}
                      >
                        {/* Top status pill */}
                        <div className="mb-1 flex w-full items-center justify-between gap-1">
                          <RarityBadge rarity={res.creature.rarity} size="xs" />
                          {res.isNew ? (
                            <span className="rounded bg-emerald-400 px-1.5 py-0.5 font-mono text-[9px] font-black text-slate-950">
                              NEW!
                            </span>
                          ) : res.coinsRefunded > 0 ? (
                            <span className="rounded bg-yellow-400/90 px-1 py-0.5 font-mono text-[9px] font-black text-slate-950">
                              +{res.coinsRefunded}Xu
                            </span>
                          ) : (
                            <span className="rounded bg-sky-400/90 px-1 py-0.5 font-mono text-[9px] font-black text-slate-950">
                              +{res.shardsGained} Mảnh
                            </span>
                          )}
                        </div>

                        <CreatureSprite
                          creatureId={res.creature.id}
                          stage={1}
                          state="idle"
                          size={lastResults.length === 1 ? 88 : 64}
                        />

                        <p className="mt-1 line-clamp-1 text-[11px] font-extrabold text-white">
                          {res.creature.name}
                        </p>
                        <div className="mt-1">
                          <ElementBadge element={res.creature.element} size="xs" />
                        </div>

                        {(res.wasPityS || res.wasPityB) && (
                          <span className="mt-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-yellow-200">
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

          {/* Pull Buttons */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={isBusy}
              onClick={() => handlePull(1)}
              className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3.5 text-sm font-extrabold transition active:scale-[0.98] disabled:opacity-50 ${
                save.coins >= banner.singleCost
                  ? "border-slate-300/60 bg-slate-800 text-white hover:bg-slate-700"
                  : "border-slate-700 bg-slate-900 text-slate-500"
              }`}
            >
              <Sparkles className="h-4 w-4 text-sky-300" />
              <span>Quay x1</span>
              <span className="ml-1 rounded-md bg-slate-950/70 px-2 py-0.5 font-mono text-xs text-yellow-300">
                {banner.singleCost} Xu
              </span>
            </button>

            <button
              type="button"
              disabled={isBusy}
              onClick={() => handlePull(banner.multiCount)}
              className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3.5 text-sm font-extrabold transition active:scale-[0.98] disabled:opacity-50 ${
                save.coins >= banner.multiCost
                  ? banner.id === "premium"
                    ? "border-yellow-300 bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 text-slate-950 shadow-[0_0_24px_rgba(250,204,21,0.4)] hover:brightness-110"
                    : "border-sky-300 bg-gradient-to-r from-sky-400 to-blue-500 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:brightness-110"
                  : "border-slate-700 bg-slate-900 text-slate-500"
              }`}
            >
              <Zap className="h-4 w-4" />
              <span>Quay x{banner.multiCount}</span>
              <span className="ml-1 rounded-md bg-slate-950/20 px-2 py-0.5 font-mono text-xs">
                {banner.multiCost} Xu
              </span>
            </button>
          </div>
        </section>

        {/* Side Column: Daily + Dev + Logs */}
        <aside className="flex flex-col gap-4 lg:col-span-4">
          {/* Daily Reward Card */}
          <div className="rounded-2xl border border-emerald-400/40 bg-[#0d162c] p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-emerald-400" />
                <h3 className="text-sm font-extrabold text-white">Điểm Danh Daily</h3>
              </div>
              <span className="font-mono text-xs text-emerald-300">
                {save.daily.streak}/7 ngày
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              {canDaily
                ? `Hôm nay nhận ngay +${nextDaily.coins} Xu miễn phí (chuỗi tăng dần 100 → 300).`
                : "Bạn đã nhận xu hôm nay. Quay lại vào ngày mai nhé!"}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  sfx.playClick();
                  onOpenDaily();
                }}
                className={`w-full rounded-xl px-3 py-2.5 text-xs font-extrabold transition ${
                  canDaily
                    ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                    : "border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {canDaily ? `Mở Điểm Danh (+${nextDaily.coins} Xu)` : "Xem chuỗi 7 ngày"}
              </button>

              <button
                type="button"
                onClick={onDevAddCoins}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-amber-400/50 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/20"
              >
                <Wrench className="h-3.5 w-3.5" />
                Test +300 Xu (Dev Mode)
              </button>
            </div>
          </div>

          {/* Recent Logs */}
          <div className="flex min-h-[240px] flex-1 flex-col rounded-2xl border border-slate-800 bg-[#0d162c] p-4">
            <div className="mb-2.5 flex shrink-0 items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-slate-400" />
                <h3 className="text-sm font-extrabold text-white">Lịch Sử Quay Gần Đây</h3>
              </div>
              {save.gachaLogs.length > 0 && (
                <span className="font-mono text-[11px] text-slate-500">
                  {Math.min(save.gachaLogs.length, 30)} lượt gần nhất
                </span>
              )}
            </div>
            {save.gachaLogs.length === 0 ? (
              <p className="flex flex-1 items-center justify-center py-6 text-center text-xs text-slate-500">
                Chưa có lượt quay nào. Hãy thử vận may!
              </p>
            ) : (
              <div className="relative flex-1 min-h-[180px]">
                <div className="max-h-[260px] space-y-1.5 overflow-y-auto pr-1 lg:absolute lg:inset-0 lg:max-h-none">
                  {save.gachaLogs.slice(0, 30).map((log) => {
                    const def = getCreatureById(log.creatureId);
                    if (!def) return null;
                    return (
                      <div
                        key={log.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <RarityBadge rarity={log.rarity} size="xs" />
                          <span className="truncate font-semibold text-slate-200">{def.name}</span>
                        </div>
                        <span className="shrink-0 font-mono text-[10px]">
                          {log.isNew ? (
                            <span className="text-emerald-400 font-bold">NEW</span>
                          ) : log.coinsRefunded > 0 ? (
                            <span className="text-yellow-300">+{log.coinsRefunded}Xu</span>
                          ) : (
                            <span className="text-sky-300">+{log.shardsGained}M</span>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Modal Bảng Tỷ Lệ & Danh Sách Chiến Thú */}
      {showRatesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0d152b] p-5 shadow-2xl animate-pop-in">
            <button
              type="button"
              onClick={() => setShowRatesModal(false)}
              className="absolute right-3.5 top-3.5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-lg font-extrabold text-white">
              Bảng Tỷ Lệ Rơi • {banner.name}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Bảo hiểm: {banner.pityB} lượt chắc chắn <strong className="text-sky-300">B+</strong> •{" "}
              {banner.pityS} lượt chắc chắn <strong className="text-yellow-300">S</strong>. Quay trùng
              nhận +1 Mảnh; đã Cấp 3 quy đổi thành Xu.
            </p>

            {/* Rate summary */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {RARITY_ORDER.map((r) => {
                const meta = RARITY_META[r];
                return (
                  <div
                    key={r}
                    className={`rounded-xl border p-3 text-center ${meta.borderClass} bg-slate-950/70`}
                  >
                    <div className={`font-mono text-sm font-black ${meta.textClass}`}>
                      {r} • {meta.label}
                    </div>
                    <div className="mt-1 font-mono text-xl font-extrabold text-white">
                      {banner.rates[r]}%
                    </div>
                    <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-slate-400">
                      <Coins className="h-3 w-3 text-yellow-400" />
                      Đổi dư: +{banner.dupeRefundCoins[r]} Xu
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pool List */}
            <div className="mt-5 space-y-3">
              {[...RARITY_ORDER].reverse().map((r) => {
                const list = CREATURES.filter((c) => c.rarity === r && isCreatureActive(c));
                const meta = RARITY_META[r];
                return (
                  <div key={r}>
                    <div className="mb-2 flex items-center gap-2">
                      <RarityBadge rarity={r} full />
                      <span className="text-xs text-slate-400">
                        {list.length > 0
                          ? `${list.length} loài đang mở (${(banner.rates[r] / list.length).toFixed(2)}% / loài)`
                          : "Đang tạm tắt toàn bộ bậc này trong Admin"}
                      </span>
                    </div>
                    {list.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {list.map((c) => (
                          <div
                            key={c.id}
                            className={`flex flex-col items-center rounded-xl border bg-slate-950/60 p-2 text-center ${meta.borderClass}/70`}
                          >
                            <CreatureSprite creatureId={c.id} stage={1} size={48} />
                            <p className="mt-1 text-[11px] font-bold text-white line-clamp-1">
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
