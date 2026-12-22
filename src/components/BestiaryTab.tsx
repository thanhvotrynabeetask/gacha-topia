"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  PxArrowLeft,
  PxArrowRight,
  PxArrowUp,
  PxBookOpen,
  PxCheck,
  PxClose,
  PxFeather,
  PxLock,
  PxMapPin,
  PxPlay,
  PxShield,
  PxSparkles,
  PxSword,
  PxUsers,
  PxWarning,
} from "@/components/PixelIcons";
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
import { ElementPixelIcon } from "@/components/ElementIcons";
import { PixelFxCanvas } from "@/components/PixelFxCanvas";

interface BestiaryTabProps {
  save: PlayerSaveState;
  onUpdateSave: (next: PlayerSaveState) => void;
  onNotify: (msg: string, tone?: "success" | "warn" | "info") => void;
}

type TeamMode = "active" | "defense";

const MAX_TEAM_COST = 15;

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
  const isOverCost = currentTeamCost > MAX_TEAM_COST;

  const flipTo = (idx: number) => {
    if (filteredCreatures.length === 0) return;
    const wrapped = (idx + filteredCreatures.length) % filteredCreatures.length;
    sfx.playClick();
    setPageIndex(wrapped);
  };

  const assignToTeam = (creatureId: string, targetTeam: TeamMode, preferredSlot?: number) => {
    if (!save.creatures[creatureId]) {
      sfx.playInvalidSwap();
      onNotify("Hãy quay Gacha để sở hữu chiến thú này trước khi xếp đội!", "warn");
      return;
    }
    const key = targetTeam === "active" ? "activeTeam" : "defenseTeam";
    const nextTeam = [...save[key]];

    const existingIdx = nextTeam.indexOf(creatureId);
    if (existingIdx !== -1) {
      const nonNullCount = nextTeam.filter(Boolean).length;
      if (targetTeam === "active" && nonNullCount <= 1) {
        sfx.playInvalidSwap();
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
    const nextCost = nextTeam.reduce(
      (sum, id) => sum + (id ? (getCreatureById(id)?.cost ?? 0) : 0),
      0
    );
    if (nextCost > MAX_TEAM_COST) {
      sfx.playCostWarn();
      onNotify(`Cảnh báo: Cost đội hình (${nextCost} / ${MAX_TEAM_COST}) đã vượt ngưỡng!`, "warn");
    } else {
      sfx.playClick();
      onNotify(
        `Đã xếp vào slot ${slot + 1} (${targetTeam === "active" ? "Ra trận" : "Phòng thủ PvP"}).`,
        "success"
      );
    }
    onUpdateSave({ ...save, [key]: nextTeam });
  };

  const handleClearSlot = (slotIdx: number) => {
    const key = teamMode === "active" ? "activeTeam" : "defenseTeam";
    const nextTeam = [...save[key]];
    if (!nextTeam[slotIdx]) return;
    if (teamMode === "active" && nextTeam.filter(Boolean).length <= 1) {
      sfx.playInvalidSwap();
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
      {/* ==================== EXPEDITION TEAM BOARD (UNIFIED WOOD FRAME) ==================== */}
      <section className="pixel-panel-wood rounded-2xl px-3.5 py-3 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2">
              <PxUsers className="h-5 w-5 text-[#fbbf24]" />
              <h2 className="font-display text-base font-extrabold text-[#fef3c7]">
                Đội Hình Thám Hiểm
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 font-num text-xs font-bold">
              <span className="rounded-lg border-2 border-[#180e16] bg-[#1e1526] px-2 py-0.5 text-emerald-300">
                HP {activeStats.totalHp.toLocaleString("vi-VN")}
              </span>
              <span className="rounded-lg border-2 border-[#180e16] bg-[#1e1526] px-2 py-0.5 text-orange-300">
                ATK {activeStats.totalAtk.toLocaleString("vi-VN")}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-lg border-2 px-2.5 py-0.5 font-extrabold ${
                  isOverCost
                    ? "animate-cost-pulse border-[#180e16] bg-rose-600 text-white shadow-[0_2px_0_#180e16]"
                    : "border-[#180e16] bg-[#1e1526] text-[#fde68a]"
                }`}
                title={
                  isOverCost
                    ? `Vượt giới hạn Cost (${currentTeamCost} / ${MAX_TEAM_COST})!`
                    : "Tổng Cost đội hình"
                }
              >
                {isOverCost && <PxWarning className="h-3.5 w-3.5 text-amber-200" />}
                <span>
                  Cost {currentTeamCost} / {MAX_TEAM_COST}
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setTeamMode("active");
              }}
              className={`btn-pixel px-2.5 py-1 text-xs ${
                teamMode === "active" ? "btn-pixel-sky" : "btn-pixel-wood"
              }`}
            >
              <PxSword className="h-3.5 w-3.5" />
              Ra trận
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setTeamMode("defense");
              }}
              className={`btn-pixel px-2.5 py-1 text-xs ${
                teamMode === "defense" ? "btn-pixel-royal" : "btn-pixel-wood"
              }`}
            >
              <PxShield className="h-3.5 w-3.5" />
              Phòng thủ
            </button>
            {teamMode === "defense" && (
              <button
                type="button"
                onClick={handleCopyActiveToDefense}
                className="btn-pixel btn-pixel-gold px-2.5 py-1 text-xs"
              >
                Chép từ Ra trận
              </button>
            )}
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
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
                className={`relative flex cursor-pointer items-center gap-2.5 rounded-xl border-[3px] px-3 py-2 transition ${
                  def && rMeta
                    ? `${rMeta.borderClass} bg-[#211728] shadow-[0_3px_0_#180e16]`
                    : "border-dashed border-[#875436] bg-[#2a1a14]/70 hover:border-[#e5a93c]"
                } ${isSelected ? "ring-2 ring-[#fde68a]" : ""}`}
              >
                <span className="font-num text-xs font-extrabold text-[#bfa282]">
                  #{slotIdx + 1}
                </span>
                {def && owned ? (
                  <>
                    {canCreatureEvolve(save, def.id) && (
                      <span
                        title="Đủ mảnh tiến hóa!"
                        className="animate-evo-pulse absolute -right-1.5 -top-2 z-10 inline-flex items-center gap-0.5 rounded-full border-2 border-[#180e16] bg-emerald-400 px-1.5 py-0.5 font-display text-[10px] font-extrabold text-[#05251a]"
                      >
                        <PxArrowUp className="h-3 w-3" />
                        LÊN CẤP
                      </span>
                    )}
                    <CreatureSprite creatureId={def.id} stage={owned.stage} size={44} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold text-[#fef3c7] leading-tight">
                        {def.name}
                      </p>
                      <div className="mt-0.5 flex items-center gap-1.5 font-num text-[11px] font-bold text-[#fde047]">
                        <ElementPixelIcon element={def.element} size={13} />
                        <span>{"★".repeat(owned.stage)}</span>
                        <span className="text-[#c7ae90]">• Cost {def.cost}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClearSlot(slotIdx);
                      }}
                      className="rounded-lg border-2 border-[#180e16] bg-[#3b222a] p-1 text-rose-300 hover:bg-rose-600 hover:text-white"
                      title="Gỡ khỏi đội"
                      aria-label={`Gỡ ${def.name} khỏi đội`}
                    >
                      <PxClose className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <span className="font-display text-xs font-bold text-[#c2a482]">
                    Slot trống — chọn thú để xếp
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== FILTER INDEX BAR (UNIFIED WOOD FRAME) ==================== */}
      <div className="pixel-panel-wood flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sfx.playClick();
              setElementFilter("all");
              setPageIndex(0);
            }}
            className={`btn-pixel px-2.5 py-1 text-xs ${
              elementFilter === "all" ? "btn-pixel-gold" : "btn-pixel-wood"
            }`}
          >
            Tất cả hệ
          </button>
          {ELEMENT_ORDER.map((el) => {
            const meta = ELEMENT_META[el];
            const active = elementFilter === el;
            return (
              <button
                key={el}
                type="button"
                onClick={() => {
                  sfx.playClick();
                  setElementFilter(el);
                  setPageIndex(0);
                }}
                className={`btn-pixel px-2 py-1 text-xs ${
                  active ? "btn-pixel-parchment" : "btn-pixel-wood"
                }`}
              >
                <ElementPixelIcon element={el} size={14} />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              sfx.playClick();
              setRarityFilter("all");
              setPageIndex(0);
            }}
            className={`btn-pixel px-2 py-1 text-[11px] font-pixel-en ${
              rarityFilter === "all" ? "btn-pixel-gold" : "btn-pixel-wood"
            }`}
          >
            ALL
          </button>
          {RARITY_ORDER.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                sfx.playClick();
                setRarityFilter(r);
                setPageIndex(0);
              }}
              className={`rounded-lg border-2 border-[#180e16] px-2 py-1 font-pixel-en text-[10px] shadow-[0_2px_0_#180e16] transition active:translate-y-0.5 ${
                rarityFilter === r
                  ? RARITY_META[r].badgeClass
                  : "bg-[#2c1a14] text-[#d6be9c] hover:text-white"
              }`}
            >
              {r}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              sfx.playClick();
              setOwnedFilter((prev) =>
                prev === "all" ? "owned" : prev === "owned" ? "unowned" : "all"
              );
              setPageIndex(0);
            }}
            className={`btn-pixel px-2.5 py-1 text-xs ${
              ownedFilter === "owned"
                ? "btn-pixel-emerald"
                : ownedFilter === "unowned"
                  ? "btn-pixel-crimson"
                  : "btn-pixel-wood"
            }`}
          >
            <span className="font-num">
              {ownedFilter === "owned"
                ? "Đã sở hữu"
                : ownedFilter === "unowned"
                  ? "Chưa có"
                  : `${ownedCount} / ${visibleCreatures.length}`}
            </span>
          </button>

          {evolvableIds.size > 0 && (
            <button
              type="button"
              onClick={() => {
                sfx.playClick();
                setOwnedFilter((prev) => (prev === "evolvable" ? "all" : "evolvable"));
                setPageIndex(0);
              }}
              className={`btn-pixel px-2.5 py-1 text-xs ${
                ownedFilter === "evolvable"
                  ? "btn-pixel-emerald"
                  : "animate-evo-pulse btn-pixel-emerald"
              }`}
            >
              <PxArrowUp className="h-3.5 w-3.5" />
              <span className="font-num">Đủ mảnh ({evolvableIds.size})</span>
            </button>
          )}
        </div>
      </div>

      {/* ==================== OPEN ANCIENT FIELD CODEX ==================== */}
      {!currentCreature ? (
        <div className="pixel-panel-wood rounded-2xl py-12 text-center font-display text-base font-bold text-[#e5cba8]">
          Không tìm thấy chiến thú nào khớp bộ lọc.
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
          const isInTeam = currentTeam.includes(currentCreature.id);

          return (
            <div className="pixel-panel-wood flex flex-1 flex-col rounded-[22px] p-2.5 sm:p-3.5">
              {/* Top codex header */}
              <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 min-w-0">
                  <PxBookOpen className="h-5 w-5 shrink-0 text-[#fbbf24]" />
                  <span className="truncate font-display text-base font-extrabold text-[#fef3c7] sm:text-lg">
                    Cổ Thư Chiến Thú • Tập I
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => flipTo(safePageIndex - 1)}
                    className="btn-pixel btn-pixel-wood px-2.5 py-1 text-xs"
                  >
                    <PxArrowLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Trước</span>
                  </button>
                  <span className="rounded-lg border-2 border-[#180e16] bg-[#1e1526] px-2.5 py-1 font-num text-xs font-extrabold text-[#fde68a]">
                    {safePageIndex + 1} / {filteredCreatures.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => flipTo(safePageIndex + 1)}
                    className="btn-pixel btn-pixel-wood px-2.5 py-1 text-xs"
                  >
                    <span className="hidden sm:inline">Sau</span>
                    <PxArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Double-page Parchment Spread */}
              <div className="relative grid flex-1 grid-cols-1 overflow-hidden rounded-xl border-[3px] border-[#180e16] lg:grid-cols-2">
                {/* Center spine shadow */}
                <div className="journal-spine pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-8 -translate-x-1/2 lg:block" />

                {/* ========== LEFT PAGE: Elemental Scenic Stage ========== */}
                <div className="journal-page relative flex flex-col gap-3 p-4 lg:pr-7">
                  {/* Top metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#a67c4e]/60 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-num text-xs font-extrabold tracking-wide text-[#5c3618]">
                        MÃ {note.code}
                      </span>
                      <RarityBadge rarity={currentCreature.rarity} size="xs" full />
                    </div>
                    <span
                      className={`journal-stamp rounded px-2 py-0.5 font-display text-[11px] font-extrabold ${
                        currentOwned ? "text-emerald-800" : "text-rose-800"
                      }`}
                    >
                      {currentOwned ? "ĐÃ GHI NHẬN" : "CHƯA THU PHỤC"}
                    </span>
                  </div>

                  {/* Full-width Elemental Biome Sprite Stage (no blank white polaroid padding!) */}
                  <div
                    className={`stage-bg-${currentCreature.element} relative flex min-h-[210px] flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border-[3px] border-[#180e16] p-4 shadow-[inset_0_4px_0_rgba(255,255,255,0.2),0_4px_0_#180e16] sm:min-h-[240px]`}
                  >
                    {/* Subtle ground shadow ellipse */}
                    <div
                      className="pointer-events-none absolute bottom-10 h-6 w-36 rounded-full opacity-40"
                      style={{
                        background:
                          "radial-gradient(ellipse, #09060d 0%, transparent 72%)",
                      }}
                    />

                    {/* Element & Cost corner pills */}
                    <div className="absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5">
                      <ElementBadge element={currentCreature.element} size="sm" />
                    </div>
                    <span className="absolute right-2.5 top-2.5 z-10 rounded-lg border-2 border-[#180e16] bg-[#1e1526]/90 px-2 py-0.5 font-num text-xs font-extrabold text-[#fde68a]">
                      Cost {currentCreature.cost}
                    </span>

                    <div className="relative z-10 animate-float-idle">
                      <CreatureSprite
                        creatureId={currentCreature.id}
                        stage={previewStage}
                        state={evolveFlash ? "attack" : "idle"}
                        size={136}
                        silhouette={!currentOwned}
                      />
                    </div>

                    {!currentOwned && (
                      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-1.5 bg-[#120b18]/35">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-[#180e16] bg-[#2a1c2e]/95 text-[#fde68a] shadow-[0_3px_0_#180e16]">
                          <PxLock className="h-6 w-6" />
                        </div>
                        <span className="rounded-lg border-2 border-[#180e16] bg-[#180e16]/90 px-2.5 py-0.5 font-display text-xs font-bold text-[#fde68a]">
                          Chưa thu phục
                        </span>
                      </div>
                    )}

                    {evolveFlash && (
                      <PixelFxCanvas
                        fxId="levelUp"
                        triggerKey={`evo-${evolveFxKey}`}
                        paletteKey="gold"
                        speed={1.3}
                        className="pointer-events-none absolute -inset-10 z-20 m-auto h-[calc(100%+5rem)] w-[calc(100%+5rem)] object-contain"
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
                        className="pointer-events-none absolute -inset-12 z-20 m-auto h-[calc(100%+6rem)] w-[calc(100%+6rem)] object-contain"
                      />
                    )}
                    {!isCreatureActive(currentCreature) && (
                      <span className="absolute bottom-2.5 left-2.5 z-20 rounded border-2 border-[#180e16] bg-slate-900/90 px-2 py-0.5 font-display text-[11px] font-bold text-slate-200">
                        TẠM ẨN
                      </span>
                    )}
                  </div>

                  {/* Stage selector tabs */}
                  <div className="flex items-center justify-center gap-2">
                    {([1, 2, 3] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          sfx.playClick();
                          setPreviewStage(st);
                        }}
                        className={`btn-pixel px-3.5 py-1 text-xs ${
                          previewStage === st ? "btn-pixel-wood" : "btn-pixel-parchment"
                        }`}
                      >
                        <span className="font-num">Dạng {st}</span>
                      </button>
                    ))}
                  </div>

                  {/* Sticky Note Margin Observation with crisp pixel icons */}
                  <div className="journal-sticky relative rounded-lg border-[3px] border-[#92400e] p-3 shadow-[0_3px_0_rgba(44,27,16,0.35)]">
                    <p className="font-display text-sm font-bold leading-snug text-[#422a06]">
                      Ghi chú thực địa: “{note.marginNote}”
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 font-num text-xs font-extrabold text-[#5c3d0a]">
                      <span className="inline-flex items-center gap-1">
                        Khắc: <ElementPixelIcon element={beatsMeta.id} size={14} />{" "}
                        {beatsMeta.label} (x1.3)
                      </span>
                      <span className="inline-flex items-center gap-1">
                        Sợ: <ElementPixelIcon element={weakMeta.id} size={14} />{" "}
                        {weakMeta.label} (x0.8)
                      </span>
                    </div>
                  </div>
                </div>

                {/* ========== RIGHT PAGE: Lore, Crisp Tabular Stats, Skills & Actions ========== */}
                <div className="journal-page relative flex flex-col gap-3 border-t-[3px] border-[#8f6840] p-4 lg:border-t-0 lg:pl-7">
                  <div>
                    <div className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#7a4f25]">
                      <PxFeather className="h-4 w-4" />
                      <span>Hồ Sơ Nghiên Cứu</span>
                    </div>
                    <h2 className="mt-0.5 font-display text-2xl font-extrabold leading-tight text-[#2a180c] sm:text-[28px]">
                      {evoStats.name}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-[#614021]">
                      <span className="inline-flex items-center gap-1">
                        <PxMapPin className="h-3.5 w-3.5 text-rose-700" />
                        {note.habitat}
                      </span>
                      <span>• Tính khí: {note.temperament}</span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-[#3a2618]">
                      {currentCreature.lore} {note.evolutionNote}
                    </p>
                  </div>

                  {/* Crisp High-Contrast Stats Table (Be Vietnam Pro + tabular-nums) */}
                  <div className="grid grid-cols-4 gap-2 rounded-xl border-[3px] border-[#180e16] bg-[#faf2dc] p-2.5 text-center shadow-[0_3px_0_rgba(24,14,22,0.2)]">
                    <div className="rounded-lg bg-[#e9f7ee] px-1 py-1.5">
                      <div className="text-[11px] font-extrabold text-emerald-900">HP</div>
                      <div className="font-num text-lg font-extrabold tracking-tight text-emerald-800">
                        {currentOwned ? evoStats.hp.toLocaleString("vi-VN") : "???"}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#fff1e6] px-1 py-1.5">
                      <div className="text-[11px] font-extrabold text-orange-900">ATK</div>
                      <div className="font-num text-lg font-extrabold tracking-tight text-orange-800">
                        {currentOwned ? evoStats.atk.toLocaleString("vi-VN") : "??"}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#e8f4fe] px-1 py-1.5">
                      <div className="text-[11px] font-extrabold text-sky-900">SPD</div>
                      <div className="font-num text-lg font-extrabold tracking-tight text-sky-800">
                        {currentOwned ? evoStats.spd.toLocaleString("vi-VN") : "??"}
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#fef6d8] px-1 py-1.5">
                      <div className="text-[11px] font-extrabold text-amber-900">LỰC</div>
                      <div className="font-num text-lg font-extrabold tracking-tight text-amber-800">
                        {currentOwned ? power.toLocaleString("vi-VN") : "???"}
                      </div>
                    </div>
                  </div>

                  {/* 3 Skill Cards */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-wider text-[#6e4621]">
                        <PxSparkles className="h-4 w-4 text-amber-700" />
                        {currentOwned ? "Kỹ Năng Chiến Đấu" : "Kỹ Năng (Đang niêm phong)"}
                      </span>
                      <span className="font-num text-[11px] font-semibold text-[#6e4621]">
                        {note.discoveredAt}
                      </span>
                    </div>

                    {currentOwned ? (
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {getCreatureSkillCards(currentCreature).map((card) => (
                          <div
                            key={card.id}
                            className="group flex flex-col justify-between rounded-xl border-[2px] border-[#8f6840] bg-[#fffaf0] p-2.5 shadow-[0_2px_0_rgba(44,27,16,0.2)] transition hover:-translate-y-0.5 hover:border-[#4a2c1c] hover:shadow-[0_4px_0_rgba(44,27,16,0.3)]"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-1.5">
                                <div className="flex items-center gap-1 min-w-0">
                                  <ElementPixelIcon
                                    element={currentCreature.element}
                                    size={14}
                                  />
                                  <span className="font-display text-xs font-extrabold leading-tight text-[#2a180c]">
                                    {card.name}
                                  </span>
                                </div>
                                <span className="shrink-0 rounded-md border border-[#180e16] bg-[#5c3618] px-1.5 py-0.5 font-num text-[10px] font-extrabold text-[#fef3c7]">
                                  {card.manaCost} MP
                                </span>
                              </div>
                              <p className="mt-1.5 text-[11px] leading-snug text-[#4f3620]">
                                {card.desc}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                sfx.playSkill();
                                const fxId: FxId = isValidFxId(card.fxId)
                                  ? card.fxId
                                  : "manaBurst";
                                setPreviewSkillFx({
                                  key: Date.now() + Math.floor(Math.random() * 1000),
                                  id: fxId,
                                  pal: card.fxPalette,
                                });
                              }}
                              className="btn-pixel btn-pixel-gold mt-2 w-full py-1 text-[11px]"
                            >
                              <PxPlay className="h-3 w-3" />
                              <span>Thử FX</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="relative overflow-hidden rounded-xl border-2 border-dashed border-[#9b764d] bg-[#e9d7b3]">
                        <div className="pointer-events-none grid select-none grid-cols-3 gap-2 p-2.5 opacity-35 blur-[4px]">
                          {[1, 2, 3].map((k) => (
                            <div
                              key={k}
                              className="h-24 rounded-lg border-2 border-[#8f6840] bg-[#fdf6e7]"
                            />
                          ))}
                        </div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-3 text-center">
                          <PxLock className="h-6 w-6 text-[#5c3618]" />
                          <span className="font-display text-sm font-extrabold text-[#3d2511]">
                            Thu phục từ Máy Gacha để mở khóa hồ sơ!
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Evolution Progress & 3D Bevel Action Buttons */}
                  <div className="mt-auto space-y-2.5 border-t-2 border-dashed border-[#a67c4e]/60 pt-3">
                    {currentOwned ? (
                      <>
                        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#3f2814]">
                          <span className="font-display text-sm font-extrabold">
                            Tiến hóa:{" "}
                            <span className="text-amber-700">
                              {"★".repeat(currentOwned.stage)}
                              {"☆".repeat(3 - currentOwned.stage)}
                            </span>
                          </span>
                          <span className="rounded-md border border-[#b59467] bg-[#faf2dc] px-2 py-0.5 font-num text-xs font-extrabold text-[#4a2e16]">
                            {reqShards === null
                              ? "ĐÃ ĐẠT CẤP 3 TỐI ĐA"
                              : `Mảnh hiện có: ${currentOwned.shards} / ${reqShards}`}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <button
                            type="button"
                            disabled={!canEvolve}
                            onClick={() => handleEvolve(currentCreature)}
                            className={`btn-pixel px-3 py-2.5 text-sm ${
                              canEvolve
                                ? "animate-evo-pulse btn-pixel-emerald"
                                : "btn-pixel-parchment"
                            }`}
                          >
                            <PxArrowUp className="h-4 w-4" />
                            <span className="font-num">
                              {reqShards === null
                                ? "Đã MAX Cấp 3"
                                : canEvolve
                                  ? `Tiến Hóa Cấp ${currentOwned.stage + 1}`
                                  : `Thiếu ${reqShards - currentOwned.shards} Mảnh`}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => assignToTeam(currentCreature.id, teamMode)}
                            className={`btn-pixel px-3 py-2.5 text-sm ${
                              isInTeam ? "btn-pixel-crimson" : "btn-pixel-sky"
                            }`}
                          >
                            <PxCheck className="h-4 w-4" />
                            <span>
                              {isInTeam
                                ? `Gỡ khỏi ${teamMode === "active" ? "Ra trận" : "Phòng thủ"}`
                                : `Xếp vào ${teamMode === "active" ? "Ra trận" : "Phòng thủ"}`}
                            </span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="rounded-xl border-2 border-dashed border-[#a47747] bg-[#faefd6] px-3 py-2.5 text-center font-display text-sm font-bold text-[#5e3a18]">
                        Quay <strong>Máy Gacha</strong> để thu phục {currentCreature.name}!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ==================== CLEAN AVATAR INDEX STRIP (NO REPEATED "● ĐÃ CÓ", NO TRUNCATED NAMES) ==================== */}
              <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1.5 pt-1.5">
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
                      title={`${c.name} (${c.rarity} • ${ELEMENT_META[c.element].label})${owned ? " — Đã sở hữu" : " — Chưa có"}`}
                      aria-label={c.name}
                      className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-[3px] transition ${
                        active
                          ? "border-[#fde047] bg-[#fdf3d7] ring-2 ring-[#fbbf24] -translate-y-1 shadow-[0_4px_0_#180e16]"
                          : readyToEvolve
                            ? "border-emerald-400 bg-[#153126] shadow-[0_3px_0_#180e16] hover:-translate-y-0.5"
                            : owned
                              ? `${meta.borderClass} bg-[#211728] shadow-[0_3px_0_#180e16] hover:-translate-y-0.5`
                              : "border-[#3f2c25] bg-[#1a131a] opacity-75 hover:opacity-100"
                      }`}
                    >
                      {readyToEvolve && (
                        <span
                          title="Đủ mảnh tiến hóa!"
                          className="animate-evo-pulse absolute -right-1.5 -top-2 z-20 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#180e16] bg-emerald-400 text-[#05251a]"
                        >
                          <PxArrowUp className="h-3 w-3" />
                        </span>
                      )}

                      {/* Rarity corner badge */}
                      <span
                        className="absolute left-0 top-0 z-10 rounded-br-md border-b border-r border-[#180e16] bg-[#180e16]/90 px-1 font-pixel-en text-[7px]"
                        style={{ color: meta.hex }}
                      >
                        {c.rarity}
                      </span>

                      <CreatureSprite
                        creatureId={c.id}
                        stage={owned ? owned.stage : 1}
                        size={46}
                        silhouette={!owned}
                      />

                      {!owned && (
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[#fde68a]/90 drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
                          <PxLock className="h-5 w-5" />
                        </span>
                      )}

                      {/* Tiny Element icon corner badge */}
                      <span className="absolute bottom-0 right-0 z-10 flex h-5 w-5 items-center justify-center rounded-tl-md border-l border-t border-[#180e16] bg-[#180e16]/85">
                        <ElementPixelIcon element={c.element} size={12} />
                      </span>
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
