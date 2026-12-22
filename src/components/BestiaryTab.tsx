"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpCircle,
  BookOpen,
  CheckCircle2,
  Feather,
  Lock,
  MapPin,
  Shield,
  Sparkles,
  Swords,
  Users,
  X,
} from "lucide-react";
import type { CreatureDef, ElementType, PlayerSaveState, Rarity } from "@/types/game";
import {
  CREATURES,
  calcCreaturePower,
  calcTeamStats,
  canCreatureEvolve,
  getCreatureById,
  getEvolutionStats,
  getEvolvableCreatureIds,
  getNextEvolutionShards,
  isCreatureActive,
} from "@/lib/gameData";
import { ELEMENT_META, ELEMENT_ORDER, RARITY_META, RARITY_ORDER } from "@/lib/elements";
import { getCreatureSkillCards } from "@/lib/skillCards";
import { getFieldNote } from "@/lib/fieldNotes";
import { isValidFxId, type FxId } from "@/lib/fxMap";
import { sfx } from "@/lib/sfx";
import { CreatureSprite } from "@/components/CreatureSprite";
import { ElementBadge, RarityBadge } from "@/components/Badges";
import { PixelFxCanvas } from "@/components/PixelFxCanvas";

interface BestiaryTabProps {
  save: PlayerSaveState;
  onUpdateSave: (next: PlayerSaveState) => void;
  onNotify: (msg: string, tone?: "success" | "warn" | "info") => void;
}

type TeamMode = "active" | "defense";

export function BestiaryTab({ save, onUpdateSave, onNotify }: BestiaryTabProps) {
  const [elementFilter, setElementFilter] = useState<ElementType | "all">("all");
  const [rarityFilter, setRarityFilter] = useState<Rarity | "all">("all");
  const [ownedFilter, setOwnedFilter] = useState<"all" | "owned" | "unowned" | "evolvable">("all");
  const [teamMode, setTeamMode] = useState<TeamMode>("active");
  const [selectedSlot, setSelectedSlot] = useState<number>(0);
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [previewStage, setPreviewStage] = useState<1 | 2 | 3>(1);
  const [evolveFlash, setEvolveFlash] = useState(false);
  const [evolveFxKey, setEvolveFxKey] = useState(0);
  const [previewSkillFx, setPreviewSkillFx] = useState<{
    key: number;
    id: FxId;
    pal: string;
  } | null>(null);

  const visibleCreatures = useMemo(
    () => CREATURES.filter((c) => isCreatureActive(c) || Boolean(save.creatures[c.id])),
    [save.creatures]
  );

  const evolvableIds = useMemo(() => new Set(getEvolvableCreatureIds(save)), [save]);

  const filteredCreatures = useMemo(() => {
    return visibleCreatures
      .filter((c) => {
        if (elementFilter !== "all" && c.element !== elementFilter) return false;
        if (rarityFilter !== "all" && c.rarity !== rarityFilter) return false;
        const isOwned = Boolean(save.creatures[c.id]);
        if (ownedFilter === "owned" && !isOwned) return false;
        if (ownedFilter === "unowned" && isOwned) return false;
        if (ownedFilter === "evolvable" && !evolvableIds.has(c.id)) return false;
        return true;
      })
      .sort((a, b) => {
        const evoDiff = Number(evolvableIds.has(b.id)) - Number(evolvableIds.has(a.id));
        if (evoDiff !== 0) return evoDiff;
        const rank: Record<Rarity, number> = { S: 4, A: 3, B: 2, C: 1 };
        return rank[b.rarity] - rank[a.rarity];
      });
  }, [visibleCreatures, elementFilter, rarityFilter, ownedFilter, save.creatures, evolvableIds]);

  const safePageIndex =
    filteredCreatures.length === 0
      ? 0
      : Math.min(pageIndex, filteredCreatures.length - 1);
  const currentCreature: CreatureDef | undefined = filteredCreatures[safePageIndex];
  const currentOwned = currentCreature ? save.creatures[currentCreature.id] : undefined;

  useEffect(() => {
    if (currentCreature) {
      setPreviewStage(currentOwned ? currentOwned.stage : 1);
      setPreviewSkillFx(null);
    }
  }, [currentCreature?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const ownedCount = Object.keys(save.creatures).length;
  const activeStats = useMemo(() => calcTeamStats(save), [save]);
  const currentTeam = teamMode === "active" ? save.activeTeam : save.defenseTeam;
  const currentTeamCost = currentTeam.reduce((sum, id) => {
    if (!id) return sum;
    return sum + (getCreatureById(id)?.cost ?? 0);
  }, 0);

  const flipTo = (idx: number) => {
    if (filteredCreatures.length === 0) return;
    const wrapped = (idx + filteredCreatures.length) % filteredCreatures.length;
    sfx.playClick();
    setPageIndex(wrapped);
  };

  const assignToTeam = (creatureId: string, targetTeam: TeamMode, preferredSlot?: number) => {
    if (!save.creatures[creatureId]) {
      onNotify("Hãy quay Gacha để sở hữu chiến thú này trước khi xếp đội!", "warn");
      return;
    }
    const key = targetTeam === "active" ? "activeTeam" : "defenseTeam";
    const nextTeam = [...save[key]];

    const existingIdx = nextTeam.indexOf(creatureId);
    if (existingIdx !== -1) {
      const nonNullCount = nextTeam.filter(Boolean).length;
      if (targetTeam === "active" && nonNullCount <= 1) {
        onNotify("Đội hình ra trận phải có ít nhất 1 chiến thú!", "warn");
        return;
      }
      nextTeam[existingIdx] = null;
      sfx.playClick();
      onUpdateSave({ ...save, [key]: nextTeam });
      onNotify(
        `Đã gỡ khỏi ${targetTeam === "active" ? "Đội ra trận" : "Đội phòng thủ"}.`,
        "info"
      );
      return;
    }

    const emptyIdx = nextTeam.findIndex((s) => s === null);
    const slot =
      preferredSlot !== undefined
        ? preferredSlot
        : emptyIdx !== -1
          ? emptyIdx
          : Math.min(2, selectedSlot);

    nextTeam[slot] = creatureId;
    sfx.playClick();
    onUpdateSave({ ...save, [key]: nextTeam });
    onNotify(
      `Đã xếp vào slot ${slot + 1} (${targetTeam === "active" ? "Ra trận" : "Phòng thủ PvP"}).`,
      "success"
    );
  };

  const handleClearSlot = (slotIdx: number) => {
    const key = teamMode === "active" ? "activeTeam" : "defenseTeam";
    const nextTeam = [...save[key]];
    if (!nextTeam[slotIdx]) return;
    if (teamMode === "active" && nextTeam.filter(Boolean).length <= 1) {
      onNotify("Đội hình ra trận phải có ít nhất 1 chiến thú!", "warn");
      return;
    }
    nextTeam[slotIdx] = null;
    sfx.playClick();
    onUpdateSave({ ...save, [key]: nextTeam });
  };

  const handleCopyActiveToDefense = () => {
    sfx.playCoin();
    onUpdateSave({ ...save, defenseTeam: [...save.activeTeam] });
    onNotify("Đã đồng bộ đội hình Ra trận → Phòng thủ (Async PvP)!", "success");
  };

  const handleEvolve = (creature: CreatureDef) => {
    const owned = save.creatures[creature.id];
    if (!owned || owned.stage >= 3) return;
    const req = getNextEvolutionShards(creature, owned.stage);
    if (req === null || owned.shards < req) {
      sfx.playInvalidSwap();
      onNotify(`Cần ${req} mảnh để tiến hóa!`, "warn");
      return;
    }

    const nextStage = (owned.stage + 1) as 2 | 3;
    const nextSave: PlayerSaveState = {
      ...save,
      creatures: {
        ...save.creatures,
        [creature.id]: {
          ...owned,
          stage: nextStage,
          shards: owned.shards - req,
        },
      },
    };
    sfx.playEvolve();
    setEvolveFlash(true);
    setEvolveFxKey((n) => n + 1);
    setPreviewStage(nextStage);
    onUpdateSave(nextSave);
    onNotify(
      `${creature.name} tiến hóa lên Cấp ${nextStage} (${creature.evolutions[nextStage - 1].name})!`,
      "success"
    );
    window.setTimeout(() => setEvolveFlash(false), 950);
  };

  return (
    <div className="flex flex-1 flex-col gap-3">
      {/* Expedition Team Board */}
      <section className="rounded-2xl border border-amber-700/50 bg-[#141117]/90 px-3.5 py-2.5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-amber-400" />
            <h2 className="text-sm font-extrabold text-amber-100">
              Đội Hình Thám Hiểm (3 Slot)
            </h2>
            <span className="font-mono text-[11px] text-amber-300/90">
              HP {activeStats.totalHp} • ATK {activeStats.totalAtk} • Cost {currentTeamCost}/15
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setTeamMode("active");
              }}
              className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                teamMode === "active"
                  ? "border-sky-400 bg-sky-500/20 text-sky-200"
                  : "border-slate-700 bg-slate-900 text-slate-400 hover:text-white"
              }`}
            >
              <Swords className="h-3 w-3" />
              Ra trận
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setTeamMode("defense");
              }}
              className={`flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                teamMode === "defense"
                  ? "border-purple-400 bg-purple-500/20 text-purple-200"
                  : "border-slate-700 bg-slate-900 text-slate-400 hover:text-white"
              }`}
            >
              <Shield className="h-3 w-3" />
              Phòng thủ PvP
            </button>
            {teamMode === "defense" && (
              <button
                type="button"
                onClick={handleCopyActiveToDefense}
                className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-[10px] font-bold text-amber-200 hover:bg-amber-500/25"
              >
                Chép từ Ra trận
              </button>
            )}
          </div>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((slotIdx) => {
            const cId = currentTeam[slotIdx];
            const def = cId ? getCreatureById(cId) : undefined;
            const owned = cId ? save.creatures[cId] : undefined;
            const isSelected = selectedSlot === slotIdx;
            const rMeta = def ? RARITY_META[def.rarity] : null;

            return (
              <div
                key={slotIdx}
                onClick={() => {
                  setSelectedSlot(slotIdx);
                  if (cId) {
                    const idx = filteredCreatures.findIndex((c) => c.id === cId);
                    if (idx !== -1) setPageIndex(idx);
                  }
                }}
                className={`relative flex items-center gap-2 rounded-xl border-2 px-2.5 py-2 cursor-pointer transition ${
                  def && rMeta
                    ? `${rMeta.borderClass} bg-slate-950/85`
                    : "border-dashed border-amber-900/60 bg-slate-950/50 hover:border-amber-600/70"
                } ${isSelected ? "ring-2 ring-amber-300/60" : ""}`}
              >
                <span className="font-mono text-[10px] font-bold text-slate-500">
                  #{slotIdx + 1}
                </span>
                {def && owned ? (
                  <>
                    {canCreatureEvolve(save, def.id) && (
                      <span
                        title="Đủ mảnh tiến hóa!"
                        className="animate-evo-pulse absolute -right-1.5 -top-1.5 z-10 inline-flex items-center gap-0.5 rounded-full border border-emerald-200 bg-emerald-500 px-1.5 py-0.5 font-mono text-[8px] font-black text-slate-950 shadow-md"
                      >
                        <ArrowUpCircle className="h-2.5 w-2.5" />
                        NÂNG
                      </span>
                    )}
                    <CreatureSprite creatureId={def.id} stage={owned.stage} size={40} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-extrabold text-white">
                        {def.name}
                      </p>
                      <span className="font-mono text-[10px] text-yellow-300">
                        {"★".repeat(owned.stage)} • C{def.cost}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClearSlot(slotIdx);
                      }}
                      className="rounded p-0.5 text-slate-400 hover:text-rose-300"
                      title="Gỡ khỏi đội"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <span className="text-[11px] font-semibold text-slate-500">Slot trống</span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Index Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-800/50 bg-[#1a1310]/90 px-3 py-1.5">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setElementFilter("all");
              setPageIndex(0);
            }}
            className={`rounded-md border px-2 py-1 text-[11px] font-bold transition ${
              elementFilter === "all"
                ? "border-amber-300 bg-amber-300/20 text-amber-100"
                : "border-amber-900/60 bg-black/30 text-amber-200/60 hover:text-amber-100"
            }`}
          >
            Tất cả hệ
          </button>
          {ELEMENT_ORDER.map((el) => {
            const meta = ELEMENT_META[el];
            return (
              <button
                key={el}
                type="button"
                onClick={() => {
                  setElementFilter(el);
                  setPageIndex(0);
                }}
                className={`rounded-md border px-2 py-1 text-[11px] font-bold transition ${
                  elementFilter === el
                    ? `${meta.borderClass} ${meta.bgClass} ${meta.textClass}`
                    : "border-amber-900/50 bg-black/25 text-amber-200/60 hover:text-white"
                }`}
              >
                {meta.symbol} {meta.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setRarityFilter("all");
              setPageIndex(0);
            }}
            className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold ${
              rarityFilter === "all"
                ? "border-amber-300 bg-amber-300/20 text-amber-100"
                : "border-amber-900/50 bg-black/25 text-amber-200/60"
            }`}
          >
            ALL
          </button>
          {RARITY_ORDER.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRarityFilter(r);
                setPageIndex(0);
              }}
              className={`rounded-md border px-2 py-1 font-mono text-[11px] font-extrabold ${
                rarityFilter === r
                  ? RARITY_META[r].badgeClass
                  : "border-amber-900/50 bg-black/25 text-amber-200/60"
              }`}
            >
              {r}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setOwnedFilter((prev) =>
                prev === "all" ? "owned" : prev === "owned" ? "unowned" : "all"
              );
              setPageIndex(0);
            }}
            className={`ml-1 rounded-md border px-2 py-1 text-[11px] font-bold transition ${
              ownedFilter === "owned"
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                : ownedFilter === "unowned"
                  ? "border-rose-400 bg-rose-500/20 text-rose-200"
                  : "border-amber-900/60 bg-black/30 text-amber-200/80 hover:text-white"
            }`}
          >
            {ownedFilter === "owned"
              ? "Đã sở hữu"
              : ownedFilter === "unowned"
                ? "Chưa có"
                : `Sở hữu: ${ownedCount}/${visibleCreatures.length}`}
          </button>
          {evolvableIds.size > 0 && (
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setOwnedFilter((prev) => (prev === "evolvable" ? "all" : "evolvable"));
                setPageIndex(0);
              }}
              className={`ml-1 inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-extrabold transition ${
                ownedFilter === "evolvable"
                  ? "border-emerald-200 bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(52,211,153,0.5)]"
                  : "animate-evo-pulse border-emerald-400 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/35"
              }`}
            >
              <ArrowUpCircle className="h-3.5 w-3.5" />
              Đủ mảnh ({evolvableIds.size})
            </button>
          )}
        </div>
      </div>

      {/* ==================== OPEN SCRAPBOOK FIELD JOURNAL ==================== */}
      {!currentCreature ? (
        <div className="rounded-2xl border border-amber-800/50 bg-[#1a1310] py-12 text-center text-sm text-amber-200/80">
          Không tìm thấy mẫu vật chiến thú nào khớp bộ lọc.
        </div>
      ) : (
        (() => {
          const rMeta = RARITY_META[currentCreature.rarity];
          const elMeta = ELEMENT_META[currentCreature.element];
          const beatsMeta = ELEMENT_META[elMeta.beats];
          const weakMeta = ELEMENT_META[elMeta.weakTo];
          const note = getFieldNote(currentCreature);
          const evoStats = getEvolutionStats(currentCreature, previewStage);
          const power = calcCreaturePower(currentCreature, previewStage);
          const reqShards = currentOwned
            ? getNextEvolutionShards(currentCreature, currentOwned.stage)
            : null;
          const canEvolve =
            currentOwned && reqShards !== null && currentOwned.shards >= reqShards;
          const isInTeam = (teamMode === "active" ? save.activeTeam : save.defenseTeam).includes(
            currentCreature.id
          );

          return (
            <div className="journal-cover flex flex-1 flex-col rounded-[26px] border-2 border-[#6e4b2e] p-2.5 sm:px-4 sm:py-2.5">
              {/* Top journal ribbon header */}
              <div className="mb-2 flex items-center justify-between gap-2 px-1 text-amber-100/90">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-amber-300" />
                  <span
                    className="text-sm sm:text-base tracking-wide font-bold"
                    style={{ fontFamily: "var(--font-hand)" }}
                  >
                    Bản Thảo Nghiên Cứu Chiến Thú • Tập I
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => flipTo(safePageIndex - 1)}
                    className="flex items-center gap-1 rounded-lg border border-amber-400/40 bg-black/30 px-2.5 py-1 text-[11px] font-bold text-amber-100 hover:bg-amber-400/20"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Trước</span>
                  </button>
                  <span className="rounded-md bg-black/35 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-200">
                    {safePageIndex + 1}/{filteredCreatures.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => flipTo(safePageIndex + 1)}
                    className="flex items-center gap-1 rounded-lg border border-amber-400/40 bg-black/30 px-2.5 py-1 text-[11px] font-bold text-amber-100 hover:bg-amber-400/20"
                  >
                    <span className="hidden sm:inline">Sau</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Double-page spread */}
              <div className="relative grid flex-1 grid-cols-1 overflow-hidden rounded-2xl border border-[#8f6840] lg:grid-cols-2">
                {/* Center spine shadow on desktop */}
                <div className="journal-spine pointer-events-none hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 z-10" />

                {/* ========== LEFT PAGE: Polaroid Specimen & Margin Notes ========== */}
                <div className="journal-page relative p-4 sm:px-5 sm:py-2.5 lg:pr-7 flex flex-col gap-2.5">
                  {/* Top metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#9b764d]/60 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-extrabold tracking-widest text-[#6b4423]">
                        MÃ {note.code}
                      </span>
                      <span className="text-[#8b5e34]">•</span>
                      <span className="inline-flex rounded-md bg-[#1e1612] p-0.5 shadow-sm">
                        <RarityBadge rarity={currentCreature.rarity} size="xs" full />
                      </span>
                    </div>
                    <span
                      className={`journal-stamp -rotate-2 rounded px-2 py-0.5 font-mono text-[10px] font-black tracking-wider ${
                        currentOwned ? "text-emerald-800" : "text-rose-800"
                      }`}
                    >
                      {currentOwned ? "ĐÃ GHI NHẬN" : "CHƯA THU PHỤC"}
                    </span>
                  </div>

                  {/* Taped Polaroid Frame with LIVE Animated Sprite */}
                  <div className="relative mx-auto w-full max-w-[260px]">
                    {/* Masking tape strips */}
                    <div className="journal-tape pointer-events-none absolute -top-2.5 left-4 h-5 w-14 -rotate-6 z-20" />
                    <div className="journal-tape pointer-events-none absolute -top-2.5 right-4 h-5 w-14 rotate-6 z-20" />

                    <div
                      className={`journal-polaroid relative rounded-sm p-2.5 pb-3 -rotate-1 border ${
                        currentOwned ? "border-[#c4a47a]" : "border-dashed border-[#a6855b]"
                      }`}
                    >
                      <div
                        className="relative flex h-32 sm:h-36 flex-col items-center justify-center rounded-sm border border-[#d6c2a0] bg-[#161e34]"
                        style={{
                          boxShadow: `inset 0 0 24px ${rMeta.hex}33`,
                        }}
                      >
                        <CreatureSprite
                          creatureId={currentCreature.id}
                          stage={previewStage}
                          state={evolveFlash ? "attack" : "idle"}
                          size={112}
                          silhouette={!currentOwned}
                        />
                        {!currentOwned && (
                          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                            <span className="font-mono text-5xl font-black text-amber-200/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                              ?
                            </span>
                            <span className="rounded bg-black/75 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-200/90">
                              Chưa giải mã
                            </span>
                          </div>
                        )}
                        {evolveFlash && (
                          <PixelFxCanvas
                            fxId="levelUp"
                            triggerKey={`evo-${evolveFxKey}`}
                            paletteKey="gold"
                            speed={1.3}
                            className="absolute -inset-10 m-auto h-[calc(100%+5rem)] w-[calc(100%+5rem)] object-contain z-20"
                          />
                        )}
                        {previewSkillFx && currentOwned && (
                          <PixelFxCanvas
                            fxId={previewSkillFx.id}
                            triggerKey={`sk-${previewSkillFx.key}`}
                            paletteKey={previewSkillFx.pal}
                            speed={1.2}
                            onComplete={() =>
                              setPreviewSkillFx((cur) =>
                                cur?.key === previewSkillFx.key ? null : cur
                              )
                            }
                            className="pointer-events-none absolute -inset-12 m-auto h-[calc(100%+6rem)] w-[calc(100%+6rem)] object-contain z-20"
                          />
                        )}
                        {!isCreatureActive(currentCreature) && (
                          <span className="absolute left-1.5 top-1.5 rounded bg-slate-900/90 px-1.5 py-0.5 font-mono text-[9px] font-bold text-slate-300">
                            TẠM ẨN
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                        <span
                          className="text-lg font-bold text-[#2b1a10] leading-none truncate"
                          style={{ fontFamily: "var(--font-hand)" }}
                        >
                          {evoStats.name}
                        </span>
                        <span className="inline-flex shrink-0 rounded-md bg-[#1e1612] p-0.5 shadow-sm">
                          <ElementBadge element={currentCreature.element} size="xs" />
                        </span>
                      </div>
                      <p className="mt-1 px-1 font-mono text-[10px] text-[#7c5c3e]">
                        Cấp {previewStage}: {currentCreature.name} • Cost {currentCreature.cost}
                      </p>
                    </div>
                  </div>

                  {/* Stage selector tabs */}
                  <div className="flex items-center justify-center gap-1.5">
                    {([1, 2, 3] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          sfx.playClick();
                          setPreviewStage(st);
                        }}
                        className={`rounded-md border px-3 py-1 font-mono text-[11px] font-bold transition ${
                          previewStage === st
                            ? "border-[#5c3618] bg-[#5c3618] text-[#fef3c7] shadow-sm"
                            : "border-[#b59467] bg-[#fbf3df] text-[#5c3b1e] hover:bg-[#efe0bb]"
                        }`}
                      >
                        Dạng {st}
                      </button>
                    ))}
                  </div>

                  {/* Sticky Note Margin Observation */}
                  <div className="journal-sticky relative mt-auto rounded-sm p-3 rotate-1 border border-[#eab308]/60">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-rose-600 shadow-sm border border-rose-900" />
                    <div
                      className="text-sm font-bold text-[#4a3208] leading-snug"
                      style={{ fontFamily: "var(--font-hand)" }}
                    >
                      Ghi chú thực địa: “{note.marginNote}”
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] font-bold text-[#61420e]">
                      <span>
                        Khắc: {beatsMeta.symbol} {beatsMeta.label} (x1.3)
                      </span>
                      <span>•</span>
                      <span>
                        Sợ: {weakMeta.symbol} {weakMeta.label} (x0.8)
                      </span>
                    </div>
                  </div>
                </div>

                {/* ========== RIGHT PAGE: Manuscript Lore, Stats & Skill Cards ========== */}
                <div className="journal-page relative p-4 sm:px-5 sm:py-2.5 lg:pl-7 border-t lg:border-t-0 border-[#b59467]/60 flex flex-col gap-2.5">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7a4f25]">
                      <Feather className="h-3.5 w-3.5" />
                      <span>Hồ Sơ Bối Cảnh</span>
                    </div>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#2a180c]">
                      {evoStats.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#6e4b2a]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-rose-700" />
                        {note.habitat}
                      </span>
                      <span>• Tính khí: {note.temperament}</span>
                    </div>
                    <p
                      className="mt-1.5 text-[14px] leading-snug text-[#3a2618]"
                      style={{ fontFamily: "var(--font-hand)" }}
                    >
                      {currentCreature.lore} {note.evolutionNote}
                    </p>
                  </div>

                  {/* Inked Stats Table */}
                  <div className="grid grid-cols-4 gap-2 rounded-xl border border-[#b59467] bg-[#fbf4e4]/90 p-2.5 text-center">
                    <div>
                      <div className="text-[10px] font-bold text-[#7c5c3e]">HP</div>
                      <div className="font-mono text-base font-extrabold text-emerald-800">
                        {currentOwned ? evoStats.hp : "???"}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#7c5c3e]">ATK</div>
                      <div className="font-mono text-base font-extrabold text-orange-800">
                        {currentOwned ? evoStats.atk : "??"}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#7c5c3e]">SPD</div>
                      <div className="font-mono text-base font-extrabold text-sky-800">
                        {currentOwned ? evoStats.spd : "??"}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#7c5c3e]">LỰC</div>
                      <div className="font-mono text-base font-extrabold text-amber-800">
                        {currentOwned ? power : "???"}
                      </div>
                    </div>
                  </div>

                  {/* Skill Cards Study Deck (Locked until owned!) */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#7a4f25]">
                        <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                        {currentOwned
                          ? "Sơ Đồ Kỹ Năng (bấm để xem FX!)"
                          : "Sơ Đồ Kỹ Năng (Đang niêm phong)"}
                      </span>
                      <span className="font-mono text-[10px] text-[#7c5c3e]">
                        {note.discoveredAt}
                      </span>
                    </div>

                    {currentOwned ? (
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                        {getCreatureSkillCards(currentCreature).map((card) => (
                          <button
                            key={card.id}
                            type="button"
                            onClick={() => {
                              sfx.playSkill();
                              const fxId: FxId = isValidFxId(card.fxId) ? card.fxId : "manaBurst";
                              setPreviewSkillFx({
                                key: Date.now() + Math.floor(Math.random() * 1000),
                                id: fxId,
                                pal: card.fxPalette,
                              });
                            }}
                            className="flex flex-col rounded-lg border border-[#b59467] bg-[#fffaf0] p-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#6b4423] active:scale-[0.98]"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate text-[11px] font-extrabold text-[#2a180c]">
                                {card.name}
                              </span>
                              <span className="shrink-0 rounded bg-[#5c3618] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#fef3c7]">
                                {card.manaCost}MP
                              </span>
                            </div>
                            <p className="mt-1 text-[10px] leading-snug text-[#5b4028]">
                              {card.desc}
                            </p>
                            <span className="mt-1 text-[9px] font-extrabold text-amber-800">
                              ▶ Thử FX: {card.fxId}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="relative overflow-hidden rounded-xl border border-dashed border-[#a68156] bg-[#ede0c2]">
                        <div className="grid grid-cols-3 gap-1.5 p-2 blur-[4px] opacity-40 select-none pointer-events-none">
                          {[1, 2, 3].map((k) => (
                            <div
                              key={k}
                              className="h-20 rounded-lg border border-[#9b764d] bg-[#fdf6e7]"
                            />
                          ))}
                        </div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-[#2c1c10]/20 text-center px-3">
                          <Lock className="h-5 w-5 text-[#5c3618]" />
                          <span className="text-xs font-extrabold text-[#3d2511]">
                            Kỹ năng &amp; Hình dáng đang bị khóa
                          </span>
                          <span className="text-[10px] font-semibold text-[#5e3d21]">
                            Thu phục chiến thú từ Máy Gacha để mở khóa toàn bộ hồ sơ!
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Evolution & Team Actions */}
                  <div className="mt-auto space-y-2 border-t border-dashed border-[#9b764d]/60 pt-3">
                    {currentOwned ? (
                      <>
                        <div className="flex items-center justify-between text-xs font-bold text-[#4a321a]">
                          <span>
                            Tiến hóa:{" "}
                            <span className="text-amber-700">
                              {"★".repeat(currentOwned.stage)}
                              {"☆".repeat(3 - currentOwned.stage)}
                            </span>
                          </span>
                          <span className="font-mono text-[#6b4423]">
                            {reqShards === null
                              ? "ĐÃ ĐẠT CẤP 3 TỐI ĐA"
                              : `Mảnh hiện có: ${currentOwned.shards} / ${reqShards}`}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <button
                            type="button"
                            disabled={!canEvolve}
                            onClick={() => handleEvolve(currentCreature)}
                            className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold transition ${
                              canEvolve
                                ? "animate-evo-pulse border border-emerald-300 bg-emerald-600 text-emerald-50 shadow-[0_0_14px_rgba(52,211,153,0.45)] hover:bg-emerald-500"
                                : "cursor-not-allowed border border-[#c4a982] bg-[#e6d6b5] text-[#8d7453]"
                            }`}
                          >
                            <ArrowUpCircle className="h-4 w-4" />
                            {reqShards === null
                              ? "Đã MAX Cấp 3"
                              : canEvolve
                                ? `Tiến Hóa Lên Cấp ${currentOwned.stage + 1}`
                                : `Thiếu ${reqShards - currentOwned.shards} Mảnh`}
                          </button>

                          <button
                            type="button"
                            onClick={() => assignToTeam(currentCreature.id, teamMode)}
                            className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-extrabold transition ${
                              isInTeam
                                ? "bg-rose-700 text-rose-50 hover:bg-rose-600"
                                : "bg-[#2a4a78] text-sky-50 hover:bg-[#355d96]"
                            }`}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            {isInTeam
                              ? `Gỡ khỏi ${teamMode === "active" ? "Ra trận" : "Phòng thủ"}`
                              : `Xếp vào ${teamMode === "active" ? "Ra trận" : "Phòng thủ"}`}
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="rounded-xl border border-dashed border-[#a47747] bg-[#faefd6] px-3 py-2.5 text-center text-xs font-bold text-[#6e4621]">
                        Mẫu vật này chưa có trong đội — quay <strong>Máy Gacha</strong> để thu phục &amp; mở khóa tiến hóa!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bookmark Index Strip (All visible specimens with LIVE animations!) */}
              <div className="mt-1.5 flex gap-2 overflow-x-auto pb-0.5 pt-1">
                {filteredCreatures.map((c, idx) => {
                  const owned = save.creatures[c.id];
                  const active = idx === safePageIndex;
                  const meta = RARITY_META[c.rarity];
                  const readyToEvolve = evolvableIds.has(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => flipTo(idx)}
                      className={`relative flex w-[78px] shrink-0 flex-col items-center rounded-xl border-2 p-1 text-center transition ${
                        active
                          ? "border-yellow-300 bg-[#fdf3d7] text-[#2a180c] shadow-[0_0_16px_rgba(250,204,21,0.4)] -translate-y-0.5"
                          : readyToEvolve
                            ? "border-emerald-400 bg-emerald-950/60 text-emerald-100 shadow-[0_0_12px_rgba(52,211,153,0.35)] hover:bg-emerald-900/60"
                            : owned
                              ? `${meta.borderClass}/80 bg-[#1a151c]/90 text-slate-200 hover:bg-[#2a212d]`
                              : "border-amber-900/60 bg-black/45 text-amber-100/70 hover:border-amber-500/70"
                      }`}
                    >
                      {readyToEvolve && (
                        <span
                          title="Đủ mảnh tiến hóa!"
                          className="animate-evo-pulse absolute -right-1.5 -top-2 z-20 inline-flex items-center gap-0.5 rounded-full border border-emerald-100 bg-emerald-500 px-1.5 py-0.5 font-mono text-[8px] font-black text-slate-950 shadow-md"
                        >
                          <ArrowUpCircle className="h-2.5 w-2.5" />
                          UP
                        </span>
                      )}
                      <span
                        className={`absolute left-1 top-0.5 font-mono text-[9px] font-black ${
                          active ? "text-[#6b4423]" : meta.textClass
                        }`}
                      >
                        {c.rarity}
                      </span>
                      <div className="relative">
                        <CreatureSprite
                          creatureId={c.id}
                          stage={owned ? owned.stage : 1}
                          size={36}
                          silhouette={!owned}
                        />
                        {!owned && (
                          <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-lg font-black text-amber-200/90">
                            ?
                          </span>
                        )}
                      </div>
                      <span className="mt-0.5 w-full truncate text-[9px] font-bold">
                        {c.name}
                      </span>
                      {readyToEvolve ? (
                        <span className="text-[8px] text-emerald-400 font-black">▲ TIẾN HÓA</span>
                      ) : owned ? (
                        <span className="text-[8px] text-emerald-500 font-black">● ĐÃ CÓ</span>
                      ) : (
                        <span className="text-[8px] text-amber-400/70 font-bold">🔒 CHƯA CÓ</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()
      )}
    </div>
  );
}
