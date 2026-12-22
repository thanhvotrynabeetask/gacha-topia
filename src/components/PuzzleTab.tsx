"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Coins,
  Flame,
  Lock,
  RotateCcw,
  Shield,
  Shuffle,
  Skull,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import type {
  PlayerSaveState,
  SkillCardDef,
  SpriteState,
  StageDef,
  StatusEffectKind,
} from "@/types/game";
import { STAGES, calcTeamStats } from "@/lib/gameData";
import {
  ELEMENT_META,
  ELEMENT_ORDER,
  RARITY_META,
  getElementMultiplier,
} from "@/lib/elements";
import {
  BOARD_SIZE,
  areAdjacent,
  chooseAiMove,
  clearAndRefillBoard,
  createInitialBoard,
  findMatches,
  hasValidMoves,
  posKey,
  shuffleBoard,
  swapCells,
  type Board,
  type GemType,
  type GridPos,
} from "@/lib/match3";
import { getCreatureSkillCards } from "@/lib/skillCards";
import { sfx } from "@/lib/sfx";
import { CreatureSprite } from "@/components/CreatureSprite";
import { ElementBadge } from "@/components/Badges";
import { PixelFxCanvas } from "@/components/PixelFxCanvas";
import {
  getCritAttackFx,
  getNormalAttackFx,
  isValidFxId,
  type FxId,
} from "@/lib/fxMap";

interface PuzzleTabProps {
  save: PlayerSaveState;
  onUpdateSave: (next: PlayerSaveState) => void;
  onGoToBestiary: () => void;
  onNotify: (msg: string, tone?: "success" | "warn" | "info") => void;
}

interface FloatingText {
  id: number;
  text: string;
  color: string;
  target: "enemy" | "team";
  isCrit?: boolean;
}

interface ActiveFxEvent {
  key: number;
  id: FxId;
  paletteKey: string;
  isBig?: boolean;
}

interface ActiveStatus {
  kind: StatusEffectKind;
  value: number;
  turns: number;
  label: string;
  baseAtk: number;
}

type BattleOutcome = "ongoing" | "victory" | "defeat";
type TurnOwner = "player" | "enemy";

const sleep = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));

const GEM_STYLE: Record<GemType, { bg: string; border: string; icon: string; label: string }> = {
  kim: { bg: "from-slate-200 via-slate-400 to-slate-600", border: "border-slate-100/80", icon: "⚔", label: "Kim" },
  moc: { bg: "from-emerald-300 via-emerald-500 to-green-700", border: "border-emerald-200/80", icon: "✿", label: "Mộc" },
  thuy: { bg: "from-cyan-200 via-sky-500 to-blue-700", border: "border-cyan-200/80", icon: "💧", label: "Thủy" },
  hoa: { bg: "from-yellow-200 via-orange-500 to-red-700", border: "border-yellow-200/80", icon: "🔥", label: "Hỏa" },
  tho: { bg: "from-amber-200 via-amber-500 to-amber-800", border: "border-amber-200/80", icon: "◆", label: "Thổ" },
  heart: { bg: "from-pink-200 via-rose-500 to-pink-700", border: "border-pink-200/90", icon: "♥", label: "Hồi máu" },
};

const STATUS_BADGE_STYLE: Record<StatusEffectKind, string> = {
  atk_up: "border-orange-400/70 bg-orange-500/20 text-orange-200",
  shield: "border-sky-400/70 bg-sky-500/20 text-sky-200",
  regen: "border-emerald-400/70 bg-emerald-500/20 text-emerald-200",
  burn: "border-red-400/70 bg-red-500/25 text-red-200",
  poison: "border-lime-400/70 bg-lime-500/20 text-lime-200",
  freeze: "border-cyan-300/80 bg-cyan-500/25 text-cyan-100",
  atk_down: "border-purple-400/70 bg-purple-500/20 text-purple-200",
};

const CARD_KIND_BADGE: Record<SkillCardDef["kind"], { label: string; cls: string }> = {
  damage: { label: "CÔNG", cls: "bg-orange-500/25 text-orange-200 border-orange-400/50" },
  heal: { label: "HỒI", cls: "bg-emerald-500/25 text-emerald-200 border-emerald-400/50" },
  buff: { label: "BUFF", cls: "bg-sky-500/25 text-sky-200 border-sky-400/50" },
  debuff: { label: "DEBUFF", cls: "bg-purple-500/25 text-purple-200 border-purple-400/50" },
  hybrid: { label: "CÔNG+BUFF", cls: "bg-yellow-500/25 text-yellow-200 border-yellow-400/50" },
};

const ENEMY_MAX_MANA = 8;
const TURN_TIME_SECONDS = 15;
const CRIT_MULTIPLIER = 1.45;

function isBossStage(stage: StageDef): boolean {
  return (
    stage.id % 10 === 0 ||
    stage.enemyStage === 3 ||
    /boss/i.test(stage.name) ||
    /boss/i.test(stage.description)
  );
}

const ENEMY_BOSS_SKILL_FX: Record<string, { fx: FxId; pal: string; name: string }> = {
  kim: { fx: "lightningStrike", pal: "volt", name: "Lôi Quang Phạt" },
  moc: { fx: "leafStorm", pal: "poison", name: "Bão Bào Tử" },
  thuy: { fx: "waveCrash", pal: "ice", name: "Sóng Hàn Triều" },
  hoa: { fx: "flamePillar", pal: "fire", name: "Cột Lửa Nộ" },
  tho: { fx: "quake", pal: "earth", name: "Địa Chấn Nộ" },
};

const AI_LABEL: Record<"easy" | "normal" | "hard", string> = {
  easy: "AI Dễ",
  normal: "AI Vừa",
  hard: "AI Khó",
};

function upsertStatus(list: ActiveStatus[], incoming: ActiveStatus): ActiveStatus[] {
  const idx = list.findIndex((s) => s.kind === incoming.kind);
  if (idx === -1) return [...list, incoming];
  const copy = [...list];
  copy[idx] = incoming;
  return copy;
}

export function PuzzleTab({
  save,
  onUpdateSave,
  onGoToBestiary,
  onNotify,
}: PuzzleTabProps) {
  const [activeStage, setActiveStage] = useState<StageDef | null>(null);
  const [board, setBoard] = useState<Board>(() => createInitialBoard(BOARD_SIZE));
  const [selectedCell, setSelectedCell] = useState<GridPos | null>(null);
  const [matchedKeys, setMatchedKeys] = useState<Set<string>>(new Set());
  const [enemyPreviewKeys, setEnemyPreviewKeys] = useState<Set<string>>(new Set());
  const [isBusy, setIsBusy] = useState(false);
  const [turnOwner, setTurnOwner] = useState<TurnOwner>("player");
  const [comboCount, setComboCount] = useState(0);
  const [extraTurnBanner, setExtraTurnBanner] = useState<string | null>(null);
  const [shuffleNotice, setShuffleNotice] = useState(false);
  const [turnTimeLeft, setTurnTimeLeft] = useState<number>(TURN_TIME_SECONDS);
  const [showStageIntro, setShowStageIntro] = useState(false);
  const [castingLabel, setCastingLabel] = useState<string | null>(null);
  const [arenaShake, setArenaShake] = useState(false);

  // 1v1 active fighter + individual HP / MP per squad member
  const [activeFighterId, setActiveFighterId] = useState<string | null>(null);
  const [memberHpMap, setMemberHpMap] = useState<Record<string, number>>({});
  const [manaMap, setManaMap] = useState<Record<string, number>>({});
  const [awaitingSwap, setAwaitingSwap] = useState(false);
  const [fighterAnim, setFighterAnim] = useState<SpriteState>("idle");

  // Enemy state
  const [enemyHp, setEnemyHp] = useState(0);
  const [enemyMana, setEnemyMana] = useState(0);
  const [enemyAnim, setEnemyAnim] = useState<SpriteState>("idle");

  // Statuses & FX
  const [teamStatuses, setTeamStatuses] = useState<ActiveStatus[]>([]);
  const [enemyStatuses, setEnemyStatuses] = useState<ActiveStatus[]>([]);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);
  const [enemyFx, setEnemyFx] = useState<ActiveFxEvent | null>(null);
  const [teamFx, setTeamFx] = useState<ActiveFxEvent | null>(null);
  const [battleOutcome, setBattleOutcome] = useState<BattleOutcome>("ongoing");
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [isFirstClearWin, setIsFirstClearWin] = useState(false);
  const [battleLog, setBattleLog] = useState("Lượt của bạn: Nối ngọc hoặc dùng thẻ kỹ năng!");

  const dragStartRef = useRef<{ pos: GridPos; x: number; y: number } | null>(null);
  const floatIdRef = useRef(1);
  const fxIdRef = useRef(1);
  const fxResolversRef = useRef<Map<number, () => void>>(new Map());
  const introTimerRef = useRef<number | null>(null);
  const timeoutHandledRef = useRef(false);
  const boardRef = useRef(board);
  const activeStageRef = useRef<StageDef | null>(activeStage);
  const mountedRef = useRef(true);

  const saveRef = useRef(save);
  const enemyHpRef = useRef(enemyHp);
  const enemyManaRef = useRef(enemyMana);
  const memberHpRef = useRef(memberHpMap);
  const manaMapRef = useRef(manaMap);
  const activeFighterIdRef = useRef<string | null>(activeFighterId);
  const teamStatusesRef = useRef(teamStatuses);
  const enemyStatusesRef = useRef(enemyStatuses);
  const outcomeRef = useRef<BattleOutcome>("ongoing");

  useEffect(() => {
    mountedRef.current = true;
    const resolvers = fxResolversRef.current;
    return () => {
      mountedRef.current = false;
      if (introTimerRef.current) window.clearTimeout(introTimerRef.current);
      resolvers.forEach((resolve) => resolve());
      resolvers.clear();
    };
  }, []);

  useEffect(() => { boardRef.current = board; }, [board]);
  useEffect(() => { activeStageRef.current = activeStage; }, [activeStage]);

  useEffect(() => { saveRef.current = save; }, [save]);
  useEffect(() => { enemyHpRef.current = enemyHp; }, [enemyHp]);
  useEffect(() => { enemyManaRef.current = enemyMana; }, [enemyMana]);
  useEffect(() => { memberHpRef.current = memberHpMap; }, [memberHpMap]);
  useEffect(() => { manaMapRef.current = manaMap; }, [manaMap]);
  useEffect(() => { activeFighterIdRef.current = activeFighterId; }, [activeFighterId]);
  useEffect(() => { teamStatusesRef.current = teamStatuses; }, [teamStatuses]);
  useEffect(() => { enemyStatusesRef.current = enemyStatuses; }, [enemyStatuses]);
  useEffect(() => { outcomeRef.current = battleOutcome; }, [battleOutcome]);

  const teamStats = useMemo(() => calcTeamStats(save), [save]);
  const activeFighter = useMemo(
    () => teamStats.members.find((m) => m.def.id === activeFighterId) ?? teamStats.members[0],
    [teamStats.members, activeFighterId]
  );

  const resolveFxKey = useCallback((key: number) => {
    const resolver = fxResolversRef.current.get(key);
    if (resolver) {
      fxResolversRef.current.delete(key);
      resolver();
    }
  }, []);

  const fireEnemyFx = useCallback((id: FxId, paletteKey: string, isBig = false) => {
    const key = fxIdRef.current++;
    setEnemyFx({ key, id, paletteKey, isBig });
    return key;
  }, []);

  const fireTeamFx = useCallback((id: FxId, paletteKey: string, isBig = false) => {
    const key = fxIdRef.current++;
    setTeamFx({ key, id, paletteKey, isBig });
    return key;
  }, []);

  /** Phát FX và đợi hiệu ứng chạy xong (có giới hạn thời gian tối đa tránh kẹt trận) */
  const playFxAndWait = useCallback(
    async (
      target: "enemy" | "team",
      id: FxId,
      paletteKey: string,
      isBig = true,
      maxMs = 1150
    ) => {
      const key = target === "enemy"
        ? fireEnemyFx(id, paletteKey, isBig)
        : fireTeamFx(id, paletteKey, isBig);

      await Promise.race([
        new Promise<void>((resolve) => {
          fxResolversRef.current.set(key, resolve);
        }),
        sleep(maxMs),
      ]);
      fxResolversRef.current.delete(key);
    },
    [fireEnemyFx, fireTeamFx]
  );

  const triggerArenaShake = useCallback(() => {
    setArenaShake(true);
    window.setTimeout(() => {
      if (mountedRef.current) setArenaShake(false);
    }, 380);
  }, []);

  const spawnFloat = useCallback(
    (text: string, color: string, target: "enemy" | "team", isCrit = false) => {
      const id = floatIdRef.current++;
      setFloatingTexts((prev) => [...prev.slice(-6), { id, text, color, target, isCrit }]);
      window.setTimeout(() => {
        if (!mountedRef.current) return;
        setFloatingTexts((prev) => prev.filter((f) => f.id !== id));
      }, isCrit ? 1100 : 950);
    },
    []
  );

  const flashExtraTurn = useCallback((label: string) => {
    setExtraTurnBanner(label);
    window.setTimeout(() => {
      if (mountedRef.current) setExtraTurnBanner(null);
    }, 1050);
  }, []);

  const isStageUnlocked = (stage: StageDef) =>
    stage.id === 1 || save.clearedStages.includes(stage.id - 1);

  const resetTurnTimer = useCallback(() => {
    timeoutHandledRef.current = false;
    setTurnTimeLeft(TURN_TIME_SECONDS);
  }, []);

  const dismissStageIntro = useCallback(() => {
    if (introTimerRef.current) {
      window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
    setShowStageIntro(false);
    resetTurnTimer();
  }, [resetTurnTimer]);

  const startStage = (stage: StageDef) => {
    if (teamStats.members.length === 0) {
      onNotify("Hãy chọn ít nhất 1 chiến thú ở tab Bộ sưu tập!", "warn");
      onGoToBestiary();
      return;
    }
    if (introTimerRef.current) {
      window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
    const boss = isBossStage(stage);
    sfx.playStageIntro(boss);
    const initHp: Record<string, number> = {};
    const initMana: Record<string, number> = {};
    teamStats.members.forEach((m, idx) => {
      initHp[m.def.id] = m.evo.hp;
      initMana[m.def.id] = idx === 0 ? 3 : 1; // Con đầu vào trận có 3 MP để tung thẻ ngay!
    });
    const firstId = teamStats.members[0].def.id;

    setActiveStage(stage);
    setBoard(createInitialBoard(BOARD_SIZE));
    setSelectedCell(null);
    setMatchedKeys(new Set());
    setEnemyPreviewKeys(new Set());
    setIsBusy(false);
    setAwaitingSwap(false);
    setTurnOwner("player");
    setComboCount(0);
    setExtraTurnBanner(null);
    setShuffleNotice(false);
    setCastingLabel(null);
    setArenaShake(false);
    setActiveFighterId(firstId);
    activeFighterIdRef.current = firstId;
    setMemberHpMap(initHp);
    memberHpRef.current = initHp;
    setManaMap(initMana);
    manaMapRef.current = initMana;
    setFighterAnim("idle");
    setEnemyHp(stage.enemyHp);
    enemyHpRef.current = stage.enemyHp;
    setEnemyMana(0);
    enemyManaRef.current = 0;
    setEnemyAnim("idle");
    setTeamStatuses([]);
    teamStatusesRef.current = [];
    setEnemyStatuses([]);
    enemyStatusesRef.current = [];
    setFloatingTexts([]);
    setEnemyFx(null);
    setTeamFx(null);
    setBattleOutcome("ongoing");
    outcomeRef.current = "ongoing";
    setEarnedCoins(0);
    setIsFirstClearWin(false);
    resetTurnTimer();
    setShowStageIntro(true);
    introTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setShowStageIntro(false);
    }, boss ? 2600 : 2000);
    setBattleLog(`1v1 Bắt đầu! ${teamStats.members[0].def.name} đối đầu ${stage.enemyName}.`);
  };

  const handleVictory = useCallback(
    (stage: StageDef) => {
      if (outcomeRef.current !== "ongoing") return;
      outcomeRef.current = "victory";
      const curSave = saveRef.current;
      const firstClear = !curSave.clearedStages.includes(stage.id);
      const reward = firstClear ? stage.firstClearReward : stage.repeatReward;
      const nextCleared = firstClear
        ? [...curSave.clearedStages, stage.id].sort((a, b) => a - b)
        : curSave.clearedStages;

      setBattleOutcome("victory");
      setEarnedCoins(reward);
      setIsFirstClearWin(firstClear);
      setBattleLog(`Chiến thắng! Nhận +${reward} Xu${firstClear ? " (Thưởng lần đầu)" : ""}.`);
      sfx.playVictory();

      onUpdateSave({
        ...curSave,
        coins: curSave.coins + reward,
        clearedStages: nextCleared,
      });
    },
    [onUpdateSave]
  );

  const handleDefeat = useCallback(() => {
    if (outcomeRef.current !== "ongoing") return;
    outcomeRef.current = "defeat";
    setBattleOutcome("defeat");
    setAwaitingSwap(false);
    setBattleLog("Cả đội hình đã bị hạ gục. Hãy nâng cấp hoặc chọn đội khắc hệ hơn!");
    sfx.playDefeat();
  }, []);

  const checkFighterKo = useCallback(() => {
    const fId = activeFighterIdRef.current;
    if (!fId) return false;
    if ((memberHpRef.current[fId] ?? 0) > 0) return false;

    const aliveOthers = teamStats.members.filter(
      (m) => m.def.id !== fId && (memberHpRef.current[m.def.id] ?? 0) > 0
    );
    if (aliveOthers.length === 0) {
      handleDefeat();
      return true;
    }

    // Còn đồng đội sống -> bật màn hình chọn người thay sân!
    setAwaitingSwap(true);
    setTurnOwner("player");
    setBattleLog("Chiến thú đã bị hạ gục! Chọn 1 trong các đồng đội còn lại để ra thay sân.");
    return true;
  }, [handleDefeat, teamStats.members]);

  const handleSelectReplacement = (creatureId: string) => {
    if ((memberHpRef.current[creatureId] ?? 0) <= 0) return;
    const chosen = teamStats.members.find((m) => m.def.id === creatureId);
    if (!chosen) return;
    sfx.playClick();
    setActiveFighterId(creatureId);
    activeFighterIdRef.current = creatureId;
    setTeamStatuses([]);
    teamStatusesRef.current = [];
    setAwaitingSwap(false);
    setTurnOwner("player");
    setFighterAnim("idle");
    resetTurnTimer();
    fireTeamFx("levelUp", "gold", true);
    setBattleLog(`${chosen.def.name} lao ra thay sân! Lượt của bạn.`);
  };

  const ensurePlayableBoard = useCallback(async (curBoard: Board): Promise<Board> => {
    if (hasValidMoves(curBoard)) return curBoard;
    setShuffleNotice(true);
    sfx.playShuffle();
    setBattleLog("Hết nước đi — đang tự động xáo lại bàn cờ!");
    await sleep(500);
    const shuffled = shuffleBoard(curBoard);
    if (mountedRef.current) {
      setBoard(shuffled);
      await sleep(240);
      setShuffleNotice(false);
    }
    return shuffled;
  }, []);

  const getTeamAtkMult = useCallback(() => {
    const buff = teamStatusesRef.current.find((s) => s.kind === "atk_up");
    return buff ? 1 + buff.value : 1;
  }, []);

  const healActiveFighter = useCallback(
    (amount: number) => {
      const fId = activeFighterIdRef.current;
      const member = teamStats.members.find((m) => m.def.id === fId);
      if (!fId || !member) return 0;
      const next = { ...memberHpRef.current };
      const cur = next[fId] ?? 0;
      const updated = Math.min(member.evo.hp, cur + amount);
      next[fId] = updated;
      // Đồng đội dự bị còn sống cũng hồi nhẹ 25%
      teamStats.members.forEach((m) => {
        if (m.def.id !== fId && (next[m.def.id] ?? 0) > 0) {
          next[m.def.id] = Math.min(m.evo.hp, next[m.def.id] + Math.round(amount * 0.25));
        }
      });
      memberHpRef.current = next;
      setMemberHpMap(next);
      return updated - cur;
    },
    [teamStats.members]
  );

  const applyDamageToFighter = useCallback((rawDmg: number) => {
    const fId = activeFighterIdRef.current;
    if (!fId) return { finalDmg: 0, newHp: 0 };
    const atkDown = enemyStatusesRef.current.find((s) => s.kind === "atk_down");
    const shield = teamStatusesRef.current.find((s) => s.kind === "shield");
    let dmg = rawDmg;
    if (atkDown) dmg *= 1 - atkDown.value;
    if (shield) dmg *= 1 - shield.value;
    const finalDmg = Math.max(4, Math.round(dmg));
    const cur = memberHpRef.current[fId] ?? 0;
    const newHp = Math.max(0, cur - finalDmg);
    const next = { ...memberHpRef.current, [fId]: newHp };
    memberHpRef.current = next;
    setMemberHpMap(next);
    return { finalDmg, newHp };
  }, []);

  // ==================== PLAYER CASCADE (1v1) ====================
  const resolvePlayerCascades = useCallback(
    async (
      startBoard: Board,
      stage: StageDef
    ): Promise<{ board: Board; earnedExtraTurn: boolean; ended: boolean }> => {
      const fId = activeFighterIdRef.current;
      const fighter = teamStats.members.find((m) => m.def.id === fId);
      if (!fighter) return { board: startBoard, earnedExtraTurn: false, ended: true };

      let curBoard = startBoard;
      let combo = 0;
      let earnedExtraTurn = false;

      while (mountedRef.current && outcomeRef.current === "ongoing") {
        const result = findMatches(curBoard);
        if (result.matchedKeys.size === 0) break;

        combo += 1;
        setComboCount(combo);
        setMatchedKeys(result.matchedKeys);
        sfx.playMatch(combo);
        if (result.maxRunLength >= 4) earnedExtraTurn = true;

        const comboMult = 1 + (combo - 1) * 0.25;
        const atkBuffMult = getTeamAtkMult();
        let totalDmg = 0;
        let mpGain = 0;
        let hadAdv = false;
        let primaryEl = fighter.def.element;
        let bestCnt = 0;

        for (const el of ELEMENT_ORDER) {
          const count = result.countsByType[el];
          if (count === 0) continue;
          if (count > bestCnt) {
            bestCnt = count;
            primaryEl = el;
          }
          const isOwn = el === fighter.def.element;
          const gemFactor = 0.65 + (count - 3) * 0.28 + 0.35;
          const adv = getElementMultiplier(el, stage.enemyElement);
          if (adv.relation === "advantage") hadAdv = true;
          totalDmg += Math.round(
            fighter.evo.atk * atkBuffMult * (isOwn ? 1.05 : 0.72) * gemFactor * comboMult * adv.multiplier
          );
          mpGain += isOwn ? count : Math.max(1, Math.floor(count / 2));
        }

        if (mpGain > 0) {
          const nextMp = {
            ...manaMapRef.current,
            [fighter.def.id]: Math.min(10, (manaMapRef.current[fighter.def.id] ?? 0) + mpGain),
          };
          manaMapRef.current = nextMp;
          setManaMap(nextMp);
        }

        if (totalDmg > 0) {
          const critChance = 0.15 + (hadAdv ? 0.1 : 0) + (combo >= 3 ? 0.1 : 0);
          const isCrit = Math.random() < critChance;
          const finalPlayerDmg = isCrit ? Math.round(totalDmg * CRIT_MULTIPLIER) : totalDmg;

          setFighterAnim("attack");
          setEnemyAnim("hit");
          sfx.playAttack(hadAdv, isCrit, primaryEl);
          const atkFx = isCrit ? getCritAttackFx(primaryEl) : getNormalAttackFx(primaryEl);
          fireEnemyFx(atkFx.id, atkFx.paletteKey, isCrit || hadAdv);
          if (isCrit) {
            triggerArenaShake();
          }

          const nextEnemyHp = Math.max(0, enemyHpRef.current - finalPlayerDmg);
          enemyHpRef.current = nextEnemyHp;
          setEnemyHp(nextEnemyHp);
          spawnFloat(
            isCrit
              ? `CHÍ MẠNG -${finalPlayerDmg}!`
              : `${hadAdv ? "★ " : ""}-${finalPlayerDmg}`,
            isCrit ? "#fde047" : hadAdv ? "#fbbf24" : "#fb923c",
            "enemy",
            isCrit
          );
          setBattleLog(
            isCrit
              ? `CHÍ MẠNG! ${fighter.def.name} gây ${finalPlayerDmg} ST${combo > 1 ? ` (Combo x${combo})` : ""}!`
              : combo > 1
                ? `COMBO x${combo}! ${fighter.def.name} gây ${finalPlayerDmg} ST${hadAdv ? " (KHẮC HỆ!)" : ""}`
                : `${fighter.def.name} gây ${finalPlayerDmg} ST • +${mpGain}MP`
          );
        }

        if (result.countsByType.heart > 0) {
          const rawHeal = Math.round(
            fighter.evo.hp * (0.2 + (result.countsByType.heart - 3) * 0.08) * comboMult
          );
          const healed = healActiveFighter(rawHeal);
          fireTeamFx("heal", "heal", true);
          sfx.playHeal();
          spawnFloat(`+${healed > 0 ? healed : rawHeal} HP`, "#4ade80", "team");
        }

        await sleep(340);
        if (!mountedRef.current) return { board: curBoard, earnedExtraTurn, ended: true };

        curBoard = clearAndRefillBoard(curBoard, result.matchedKeys);
        setMatchedKeys(new Set());
        setBoard(curBoard);
        setEnemyAnim("idle");
        setFighterAnim("idle");

        if (enemyHpRef.current <= 0) {
          setComboCount(0);
          handleVictory(stage);
          return { board: curBoard, earnedExtraTurn: false, ended: true };
        }
        await sleep(220);
      }

      setComboCount(0);
      return { board: curBoard, earnedExtraTurn, ended: false };
    },
    [fireEnemyFx, fireTeamFx, getTeamAtkMult, handleVictory, healActiveFighter, spawnFloat, teamStats.members, triggerArenaShake]
  );

  // ==================== ENEMY AI TURN ====================
  const runEnemyAiTurn = useCallback(
    async (startBoard: Board, stage: StageDef): Promise<Board> => {
      if (outcomeRef.current !== "ongoing") return startBoard;
      setTurnOwner("enemy");
      let curBoard = startBoard;

      const regen = teamStatusesRef.current.find((s) => s.kind === "regen");
      if (regen) {
        const healed = healActiveFighter(Math.round(regen.baseAtk * regen.value));
        fireTeamFx("heal", "heal", false);
        spawnFloat(`+${healed} HP`, "#4ade80", "team");
        await sleep(260);
      }

      const dots = enemyStatusesRef.current.filter((s) => s.kind === "burn" || s.kind === "poison");
      if (dots.length > 0) {
        let dotDmg = 0;
        let hasBurn = false;
        for (const d of dots) {
          dotDmg += Math.max(8, Math.round(d.baseAtk * d.value));
          if (d.kind === "burn") hasBurn = true;
        }
        fireEnemyFx(hasBurn ? "smallExplosion" : "acidSplash", hasBurn ? "fire" : "poison", true);
        setEnemyAnim("hit");
        const nextHp = Math.max(0, enemyHpRef.current - dotDmg);
        enemyHpRef.current = nextHp;
        setEnemyHp(nextHp);
        spawnFloat(`${hasBurn ? "ĐỐT" : "ĐỘC"} -${dotDmg}`, hasBurn ? "#fb923c" : "#a3e635", "enemy");
        setBattleLog(`${stage.enemyName} mất ${dotDmg} HP do hiệu ứng bất lợi!`);
        await sleep(460);
        setEnemyAnim("idle");
        if (nextHp <= 0) {
          handleVictory(stage);
          return curBoard;
        }
      }

      const isFrozen = enemyStatusesRef.current.some((s) => s.kind === "freeze");
      if (isFrozen) {
        setBattleLog(`${stage.enemyName} đang bị ĐÓNG BĂNG — MẤT LƯỢT!`);
        fireEnemyFx("iceShatter", "ice", true);
        await sleep(700);
      } else if (enemyManaRef.current >= ENEMY_MAX_MANA) {
        enemyManaRef.current = 0;
        setEnemyMana(0);
        const bossSkill = ENEMY_BOSS_SKILL_FX[stage.enemyElement] ?? ENEMY_BOSS_SKILL_FX.hoa;
        setEnemyAnim("attack");
        setCastingLabel(`${stage.enemyName}: ${bossSkill.name}`);
        setBattleLog(`${stage.enemyName} đang vận NỘ [${bossSkill.name}]...`);
        sfx.playEnemyUltimate();

        // Chờ FX tuyệt chiêu chạy xong rồi mới tính sát thương!
        await playFxAndWait("team", bossSkill.fx, bossSkill.pal, true, 1200);
        if (!mountedRef.current || outcomeRef.current !== "ongoing") return curBoard;

        setCastingLabel(null);
        const fEl = activeFighter?.def.element;
        const adv = fEl ? getElementMultiplier(stage.enemyElement, fEl).multiplier : 1;
        const { finalDmg } = applyDamageToFighter(stage.enemyAtk * 1.65 * adv);
        setFighterAnim("hit");
        sfx.playImpact(true);
        triggerArenaShake();
        spawnFloat(`NỘ -${finalDmg}!`, "#f43f5e", "team", true);
        setBattleLog(`${stage.enemyName} tung tuyệt chiêu [${bossSkill.name}] gây ${finalDmg} ST!`);
        await sleep(520);
        setEnemyAnim("idle");
        setFighterAnim("idle");
        if (checkFighterKo()) return curBoard;
      } else {
        const aiLevel = stage.aiLevel ?? "normal";
        const weakEls = activeFighter ? [ELEMENT_META[activeFighter.def.element].weakTo] : [];

        for (let aiStep = 0; aiStep < 2; aiStep++) {
          curBoard = await ensurePlayableBoard(curBoard);
          if (!mountedRef.current || outcomeRef.current !== "ongoing") return curBoard;

          const chosen = chooseAiMove(curBoard, {
            aiLevel,
            enemyElement: stage.enemyElement,
            enemyHpRatio: enemyHpRef.current / stage.enemyHp,
            playerWeakElements: weakEls,
          });
          if (!chosen) break;

          setEnemyPreviewKeys(new Set([posKey(chosen.a.r, chosen.a.c), posKey(chosen.b.r, chosen.b.c)]));
          setBattleLog(
            aiStep === 0
              ? `Lượt của ${stage.enemyName} (${AI_LABEL[aiLevel]})...`
              : `${stage.enemyName} nối 4+ được THÊM 1 LƯỢT!`
          );
          await sleep(480);
          if (!mountedRef.current) return curBoard;

          setEnemyPreviewKeys(new Set());
          curBoard = swapCells(curBoard, chosen.a, chosen.b);
          setBoard(curBoard);
          await sleep(170);

          let enemyCombo = 0;
          let enemyExtra = false;

          while (mountedRef.current && outcomeRef.current === "ongoing") {
            const res = findMatches(curBoard);
            if (res.matchedKeys.size === 0) break;

            enemyCombo += 1;
            setComboCount(enemyCombo);
            setMatchedKeys(res.matchedKeys);
            if (res.maxRunLength >= 4) enemyExtra = true;
            sfx.playMatch(enemyCombo);

            const comboMult = 1 + (enemyCombo - 1) * 0.2;
            let rawDmg = 0;
            let enemyHeal = 0;
            let manaGain = 0;
            let hitEl = stage.enemyElement;
            let bestCount = 0;

            for (const el of ELEMENT_ORDER) {
              const cnt = res.countsByType[el];
              if (cnt === 0) continue;
              if (cnt > bestCount) { bestCount = cnt; hitEl = el; }
              const isOwn = el === stage.enemyElement;
              const factor = 0.65 + (cnt - 3) * 0.25 + 0.35;
              const fEl = activeFighter?.def.element;
              const adv = fEl ? getElementMultiplier(el, fEl).multiplier : 1;
              rawDmg += stage.enemyAtk * (isOwn ? 1.1 : 0.72) * factor * comboMult * adv;
              manaGain += isOwn ? cnt : 1;
            }

            if (res.countsByType.heart > 0) {
              enemyHeal = Math.round(
                stage.enemyHp * (0.06 + (res.countsByType.heart - 3) * 0.03) * comboMult
              );
            }
            if (manaGain > 0) {
              const nextM = Math.min(ENEMY_MAX_MANA, enemyManaRef.current + manaGain);
              enemyManaRef.current = nextM;
              setEnemyMana(nextM);
            }

            if (rawDmg > 0) {
              const isEnemyCrit = enemyCombo >= 3;
              const { finalDmg } = applyDamageToFighter(isEnemyCrit ? rawDmg * 1.3 : rawDmg);
              setEnemyAnim("attack");
              setFighterAnim("hit");
              sfx.playEnemyHit();
              if (isEnemyCrit) {
                sfx.playImpact(true);
                triggerArenaShake();
                const critFx = getCritAttackFx(hitEl);
                fireTeamFx(critFx.id, critFx.paletteKey, true);
              } else {
                const normalFx = getNormalAttackFx(hitEl);
                fireTeamFx(normalFx.id, normalFx.paletteKey, false);
              }
              spawnFloat(
                isEnemyCrit ? `CHÍ MẠNG -${finalDmg}` : `-${finalDmg}`,
                isEnemyCrit ? "#fda4af" : "#fb7185",
                "team",
                isEnemyCrit
              );
              setBattleLog(`${stage.enemyName} nối ngọc ${ELEMENT_META[hitEl].label} gây ${finalDmg} ST!`);
              await sleep(360);
              setEnemyAnim("idle");
              setFighterAnim("idle");
              if (checkFighterKo()) {
                setMatchedKeys(new Set());
                setComboCount(0);
                return clearAndRefillBoard(curBoard, res.matchedKeys);
              }
            }

            if (enemyHeal > 0) {
              const nextE = Math.min(stage.enemyHp, enemyHpRef.current + enemyHeal);
              enemyHpRef.current = nextE;
              setEnemyHp(nextE);
              fireEnemyFx("heal", "heal", true);
              spawnFloat(`+${enemyHeal} HP`, "#4ade80", "enemy");
            }

            curBoard = clearAndRefillBoard(curBoard, res.matchedKeys);
            setMatchedKeys(new Set());
            setBoard(curBoard);
            await sleep(220);
          }

          setComboCount(0);
          if (!enemyExtra) break;
          flashExtraTurn("QUÁI +1 LƯỢT!");
        }
      }

      const nextTeamSt = teamStatusesRef.current
        .map((s) => ({ ...s, turns: s.turns - 1 }))
        .filter((s) => s.turns > 0);
      const nextEnemySt = enemyStatusesRef.current
        .map((s) => ({ ...s, turns: s.turns - 1 }))
        .filter((s) => s.turns > 0);
      teamStatusesRef.current = nextTeamSt;
      enemyStatusesRef.current = nextEnemySt;
      setTeamStatuses(nextTeamSt);
      setEnemyStatuses(nextEnemySt);

      curBoard = await ensurePlayableBoard(curBoard);
      if (mountedRef.current && outcomeRef.current === "ongoing") {
        setTurnOwner("player");
        resetTurnTimer();
        setBattleLog("Lượt của bạn! Nối ngọc hoặc dùng thẻ kỹ năng (15s).");
      }
      return curBoard;
    },
    [
      activeFighter,
      applyDamageToFighter,
      checkFighterKo,
      ensurePlayableBoard,
      fireEnemyFx,
      fireTeamFx,
      flashExtraTurn,
      handleVictory,
      healActiveFighter,
      playFxAndWait,
      resetTurnTimer,
      spawnFloat,
      triggerArenaShake,
    ]
  );

  // ==================== PLAYER SWAP ====================
  const attemptSwap = useCallback(
    async (a: GridPos, b: GridPos) => {
      if (!activeStage || isBusy || awaitingSwap || battleOutcome !== "ongoing" || turnOwner !== "player") return;
      if (!areAdjacent(a, b)) return;

      setIsBusy(true);
      setSelectedCell(null);

      const swapped = swapCells(board, a, b);
      setBoard(swapped);
      await sleep(140);

      const check = findMatches(swapped);
      if (check.matchedKeys.size === 0) {
        sfx.playInvalidSwap();
        setBattleLog("Nước đi không tạo chuỗi 3 — đã trả về vị trí cũ.");
        await sleep(150);
        if (mountedRef.current) {
          setBoard(board);
          setIsBusy(false);
        }
        return;
      }

      const { board: afterPlayer, earnedExtraTurn, ended } = await resolvePlayerCascades(swapped, activeStage);
      if (ended || !mountedRef.current) {
        setIsBusy(false);
        return;
      }

      if (earnedExtraTurn) {
        const playable = await ensurePlayableBoard(afterPlayer);
        setBoard(playable);
        flashExtraTurn("NỐI 4+ • +1 LƯỢT!");
        resetTurnTimer();
        setBattleLog("Nối 4+ viên! Bạn được ĐI TIẾP THÊM 1 LƯỢT (15s)!");
        setIsBusy(false);
        return;
      }

      await runEnemyAiTurn(afterPlayer, activeStage);
      if (mountedRef.current) setIsBusy(false);
    },
    [activeStage, awaitingSwap, battleOutcome, board, ensurePlayableBoard, flashExtraTurn, isBusy, resetTurnTimer, resolvePlayerCascades, runEnemyAiTurn, turnOwner]
  );

  // ==================== 15s TURN TIMER ====================
  const handleTurnTimeout = useCallback(async () => {
    const stage = activeStageRef.current;
    if (!stage || timeoutHandledRef.current || outcomeRef.current !== "ongoing") return;
    timeoutHandledRef.current = true;
    setSelectedCell(null);
    setIsBusy(true);
    sfx.playTimeout();
    flashExtraTurn("HẾT GIỜ • BỎ LƯỢT!");
    setBattleLog("Hết 15s! Bạn bị bỏ lượt và không nhận được gì.");
    await sleep(620);
    if (!mountedRef.current || outcomeRef.current !== "ongoing") {
      setIsBusy(false);
      return;
    }
    await runEnemyAiTurn(boardRef.current, stage);
    if (mountedRef.current) setIsBusy(false);
  }, [flashExtraTurn, runEnemyAiTurn]);

  useEffect(() => {
    if (
      !activeStage ||
      showStageIntro ||
      battleOutcome !== "ongoing" ||
      turnOwner !== "player" ||
      isBusy ||
      awaitingSwap
    ) {
      return;
    }

    if (turnTimeLeft <= 0) {
      void handleTurnTimeout();
      return;
    }

    const id = window.setTimeout(() => {
      if (!mountedRef.current) return;
      const next = turnTimeLeft - 1;
      setTurnTimeLeft(next);
      if (next > 0 && next <= 5) {
        sfx.playTimerTick(next <= 3);
      }
    }, 1000);

    return () => window.clearTimeout(id);
  }, [
    activeStage,
    awaitingSwap,
    battleOutcome,
    handleTurnTimeout,
    isBusy,
    showStageIntro,
    turnOwner,
    turnTimeLeft,
  ]);

  const handleCellClick = (r: number, c: number) => {
    if (isBusy || awaitingSwap || battleOutcome !== "ongoing" || turnOwner !== "player") return;
    const pos = { r, c };
    if (!selectedCell) { sfx.playClick(); setSelectedCell(pos); return; }
    if (selectedCell.r === r && selectedCell.c === c) { setSelectedCell(null); return; }
    if (areAdjacent(selectedCell, pos)) void attemptSwap(selectedCell, pos);
    else { sfx.playClick(); setSelectedCell(pos); }
  };

  const handlePointerDown = (r: number, c: number, e: React.PointerEvent) => {
    if (isBusy || awaitingSwap || battleOutcome !== "ongoing" || turnOwner !== "player") return;
    dragStartRef.current = { pos: { r, c }, x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start || isBusy || awaitingSwap || battleOutcome !== "ongoing" || turnOwner !== "player") return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) >= 22) {
      const target =
        Math.abs(dx) > Math.abs(dy)
          ? { r: start.pos.r, c: start.pos.c + (dx > 0 ? 1 : -1) }
          : { r: start.pos.r + (dy > 0 ? 1 : -1), c: start.pos.c };
      if (target.r >= 0 && target.r < BOARD_SIZE && target.c >= 0 && target.c < BOARD_SIZE) {
        void attemptSwap(start.pos, target);
      }
    }
  };

  // ==================== CAST SKILL CARD (ĐỢI FX XONG MỚI TÍNH DAMAGE, KHÔNG MẤT LƯỢT) ====================
  const handleCastCard = async (card: SkillCardDef) => {
    if (!activeStage || !activeFighter || isBusy || awaitingSwap || showStageIntro || battleOutcome !== "ongoing" || turnOwner !== "player") return;
    const fId = activeFighter.def.id;
    const curMp = manaMapRef.current[fId] ?? 0;
    if (curMp < card.manaCost) return;

    setIsBusy(true);
    const nextMana = { ...manaMapRef.current, [fId]: curMp - card.manaCost };
    manaMapRef.current = nextMana;
    setManaMap(nextMana);

    setFighterAnim("attack");
    setCastingLabel(`${activeFighter.def.name}: ${card.name}`);
    setBattleLog(`Đang thi triển [${card.name}]...`);
    sfx.playSkillByKind(card.kind, activeFighter.def.element);

    const fxId: FxId = isValidFxId(card.fxId) ? card.fxId : "manaBurst";
    const fxTarget: "enemy" | "team" = card.damageMult > 0 ? "enemy" : "team";

    // Đợi kỹ năng cast FX chạy xong rồi mới áp dụng sát thương / hiệu ứng!
    await playFxAndWait(fxTarget, fxId, card.fxPalette, true, 1200);
    if (!mountedRef.current || outcomeRef.current !== "ongoing") {
      setCastingLabel(null);
      setIsBusy(false);
      return;
    }

    setCastingLabel(null);

    const atkMult = getTeamAtkMult();
    const adv = getElementMultiplier(activeFighter.def.element, activeStage.enemyElement);
    let dmg = 0;
    let heal = 0;
    let isSkillCrit = false;

    if (card.damageMult > 0) {
      isSkillCrit = Math.random() < (adv.relation === "advantage" ? 0.25 : 0.15);
      const rawSkillDmg = activeFighter.evo.atk * atkMult * card.damageMult * adv.multiplier;
      dmg = Math.round(isSkillCrit ? rawSkillDmg * CRIT_MULTIPLIER : rawSkillDmg);
      setEnemyAnim("hit");
      sfx.playImpact(isSkillCrit);
      if (isSkillCrit) triggerArenaShake();
      const nextHp = Math.max(0, enemyHpRef.current - dmg);
      enemyHpRef.current = nextHp;
      setEnemyHp(nextHp);
      spawnFloat(
        isSkillCrit ? `CHÍ MẠNG -${dmg}!` : `-${dmg}`,
        isSkillCrit ? "#fde047" : adv.relation === "advantage" ? "#facc15" : "#fb923c",
        "enemy",
        isSkillCrit
      );
    }

    if (card.healMult > 0) {
      heal = healActiveFighter(Math.round(activeFighter.evo.atk * card.healMult));
      if (card.damageMult > 0) fireTeamFx("heal", "heal", true);
      sfx.playHeal();
      spawnFloat(`+${heal} HP`, "#4ade80", "team");
    }

    if (card.effect) {
      const status: ActiveStatus = {
        kind: card.effect.kind,
        value: card.effect.value,
        turns: card.effect.turns,
        label: card.effect.label,
        baseAtk: activeFighter.evo.atk,
      };
      if (card.effect.target === "team") {
        const next = upsertStatus(teamStatusesRef.current, status);
        teamStatusesRef.current = next;
        setTeamStatuses(next);
      } else {
        const next = upsertStatus(enemyStatusesRef.current, status);
        enemyStatusesRef.current = next;
        setEnemyStatuses(next);
      }
    }

    setBattleLog(
      `${activeFighter.def.name} dùng [${card.name}]${
        dmg > 0 ? ` • -${dmg} ST${isSkillCrit ? " (CHÍ MẠNG!)" : ""}` : ""
      }${heal > 0 ? ` • +${heal} HP` : ""}${card.effect ? ` • ${card.effect.label}` : ""} (Vẫn lượt của bạn!)`
    );

    await sleep(340);
    if (!mountedRef.current) return;
    setEnemyAnim("idle");
    setFighterAnim("idle");

    if (enemyHpRef.current <= 0) handleVictory(activeStage);
    setIsBusy(false);
  };

  // ==================== STAGE SELECT VIEW ====================
  if (!activeStage) {
    return (
      <div className="flex flex-1 flex-col gap-3">
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-700/80 bg-[#0d162c] p-4">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {teamStats.members.map((m) => (
                <div
                  key={m.def.id}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 bg-slate-950 ${
                    RARITY_META[m.def.rarity].borderClass
                  }`}
                >
                  <CreatureSprite creatureId={m.def.id} stage={m.owned.stage} size={40} />
                </div>
              ))}
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-white">
                Đội Hình 1v1 Tiếp Sức ({teamStats.members.length}/3)
              </h2>
              <p className="font-mono text-xs text-slate-300">
                Tổng HP <strong className="text-emerald-300">{teamStats.totalHp}</strong> • Lực{" "}
                <strong className="text-yellow-300">{teamStats.totalPower}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoToBestiary}
            className="rounded-xl border border-sky-400/50 bg-sky-500/15 px-3 py-2 text-xs font-bold text-sky-200 hover:bg-sky-500/25"
          >
            Đổi đội hình
          </button>
        </section>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-[11px] font-semibold text-slate-300">
          <span className="text-yellow-300 font-bold">Đấu 1v1 Pokiwar:</span>
          <span>Ta bên trái ↔ Quái bên phải</span>
          <span>• Mỗi lượt <strong>15s</strong></span>
          <span>• Nối 4+ = +1 Lượt</span>
          <span>• Hẹo chọn thú dự bị ra thay</span>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr lg:gap-4">
          {STAGES.map((stage) => {
            const unlocked = isStageUnlocked(stage);
            const cleared = save.clearedStages.includes(stage.id);
            const eMeta = ELEMENT_META[stage.enemyElement];
            const aiLevel = stage.aiLevel ?? "normal";
            const boss = isBossStage(stage);

            return (
              <button
                key={stage.id}
                type="button"
                disabled={!unlocked}
                onClick={() => startStage(stage)}
                className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                  unlocked
                    ? boss
                      ? `border-rose-500/80 bg-gradient-to-b ${stage.bgTone} shadow-[0_0_18px_rgba(244,63,94,0.2)] hover:-translate-y-0.5 hover:border-yellow-300 active:scale-[0.98]`
                      : `border-slate-700/90 bg-gradient-to-b ${stage.bgTone} hover:-translate-y-0.5 hover:border-yellow-400/70 active:scale-[0.98]`
                    : "cursor-not-allowed border-slate-800/80 bg-slate-950/70 opacity-55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      <span className="rounded-md bg-slate-950/80 border border-slate-700 px-2 py-0.5 font-mono text-xs font-black text-yellow-300">
                        ẢI {stage.code}
                      </span>
                      {boss && (
                        <span className="inline-flex items-center gap-0.5 rounded-md border border-rose-400/80 bg-rose-600/30 px-1.5 py-0.5 font-mono text-[9px] font-black text-rose-200">
                          <Flame className="h-2.5 w-2.5" />
                          BOSS
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="rounded bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 text-[9px] font-bold text-slate-300">
                        {AI_LABEL[aiLevel]}
                      </span>
                      {cleared ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      ) : !unlocked ? (
                        <Lock className="h-4 w-4 text-slate-500" />
                      ) : null}
                    </div>
                  </div>

                  <div className="my-4 flex items-center gap-3.5">
                    <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border bg-slate-950/70 ${eMeta.borderClass}`}>
                      <CreatureSprite
                        creatureId={stage.enemyCreatureId}
                        stage={stage.enemyStage}
                        size={64}
                        silhouette={!unlocked}
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm sm:text-base font-extrabold text-white">{stage.name}</h3>
                      <div className="mt-1"><ElementBadge element={stage.enemyElement} size="xs" /></div>
                      <p className="mt-1.5 font-mono text-[11px] text-slate-300">HP {stage.enemyHp} • ATK {stage.enemyAtk}</p>
                    </div>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {stage.description}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2.5 text-[11px] font-mono">
                  <span className="flex items-center gap-1 text-yellow-300 font-bold">
                    <Coins className="h-3.5 w-3.5" />
                    {cleared ? `+${stage.repeatReward} Xu` : `+${stage.firstClearReward} Xu`}
                  </span>
                  <span className="text-slate-400">{cleared ? "Cày lại" : `Đề xuất ${stage.recommendedPower}`}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== ACTIVE 1v1 FACE-OFF ARENA ====================
  const fighterHp = activeFighter ? (memberHpMap[activeFighter.def.id] ?? 0) : 0;
  const fighterMaxHp = activeFighter ? activeFighter.evo.hp : 1;
  const fighterHpPct = Math.max(0, Math.min(100, (fighterHp / fighterMaxHp) * 100));
  const fighterMp = activeFighter ? (manaMap[activeFighter.def.id] ?? 0) : 0;
  const fighterAdv = activeFighter
    ? getElementMultiplier(activeFighter.def.element, activeStage.enemyElement)
    : null;
  const fighterCards = activeFighter ? getCreatureSkillCards(activeFighter.def) : [];
  const benchMembers = teamStats.members.filter((m) => m.def.id !== activeFighter?.def.id);

  const enemyHpPct = Math.max(0, Math.min(100, (enemyHp / activeStage.enemyHp) * 100));
  const enemyManaPct = Math.max(0, Math.min(100, (enemyMana / ENEMY_MAX_MANA) * 100));
  const replacementCandidates = teamStats.members.filter(
    (m) => m.def.id !== activeFighter?.def.id && (memberHpMap[m.def.id] ?? 0) > 0
  );

  const stageIsBoss = isBossStage(activeStage);
  const timerUrgent = turnOwner === "player" && !showStageIntro && turnTimeLeft <= 5;
  const timerWarn = turnOwner === "player" && !showStageIntro && turnTimeLeft <= 8 && turnTimeLeft > 5;
  const timerPct = Math.max(0, Math.min(100, (turnTimeLeft / TURN_TIME_SECONDS) * 100));

  return (
    <div className="mx-auto w-full max-w-7xl space-y-2.5">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={isBusy}
          onClick={() => { sfx.playClick(); setActiveStage(null); }}
          className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-800 disabled:opacity-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chọn ải
        </button>

        <div className="font-mono text-xs font-extrabold text-yellow-300 truncate">
          ẢI {activeStage.code} • {activeStage.name}
        </div>

        <button
          type="button"
          disabled={isBusy}
          onClick={() => startStage(activeStage)}
          className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          title="Chơi lại ải này"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* ==================== 1v1 FACE-OFF STAGE (TA TRÁI ↔ QUÁI PHẢI) ==================== */}
      <section
        className={`relative rounded-2xl border border-slate-700/90 bg-gradient-to-r from-[#0f1f3d] via-[#0c1328] to-[#261224] p-3 sm:p-4 overflow-visible ${
          arenaShake ? "animate-arena-shake" : ""
        }`}
      >
        {castingLabel && (
          <div className="pointer-events-none absolute left-1/2 top-2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-yellow-300/80 bg-slate-950/90 px-3 py-1 font-mono text-[11px] font-black text-yellow-200 shadow-[0_0_20px_rgba(250,204,21,0.45)] animate-pop-in">
            ⚡ {castingLabel}
          </div>
        )}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
          {/* LEFT: PLAYER ACTIVE FIGHTER */}
          <div className="relative flex flex-col items-center sm:items-start gap-1.5 min-w-0">
            <div className="flex w-full items-center justify-between gap-1">
              <div className="flex items-center gap-1 min-w-0">
                <span className="truncate text-xs sm:text-sm font-extrabold text-white">
                  {activeFighter?.def.name}
                </span>
                {activeFighter && <ElementBadge element={activeFighter.def.element} size="xs" showLabel={false} />}
              </div>
              {fighterAdv?.relation === "advantage" && (
                <span className="shrink-0 font-mono text-[9px] font-black text-yellow-300">x1.3</span>
              )}
              {fighterAdv?.relation === "disadvantage" && (
                <span className="shrink-0 font-mono text-[9px] font-bold text-rose-400">x0.8</span>
              )}
            </div>

            {/* Player HP & MP bars */}
            <div className="w-full space-y-1">
              <div className="relative h-3.5 w-full overflow-hidden rounded-full border border-slate-700 bg-slate-950">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all duration-300"
                  style={{ width: `${fighterHpPct}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-black text-slate-950">
                  {fighterHp}/{fighterMaxHp}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[9px] font-bold text-sky-300 shrink-0">MP {fighterMp}/10</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full border border-slate-700 bg-slate-950">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-300"
                    style={{ width: `${Math.min(100, (fighterMp / 10) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Sprite Box (Left) + HUGE FX */}
            <div className="relative flex h-24 w-full items-center justify-center rounded-xl border border-sky-400/25 bg-slate-950/45 sm:h-28">
              {activeFighter && (
                <CreatureSprite
                  creatureId={activeFighter.def.id}
                  stage={activeFighter.owned.stage}
                  state={fighterAnim}
                  size={fighterHp > 0 ? 78 : 64}
                  className={fighterHp <= 0 ? "opacity-30 grayscale" : ""}
                />
              )}
              {teamFx && (
                <PixelFxCanvas
                  fxId={teamFx.id}
                  triggerKey={teamFx.key}
                  paletteKey={teamFx.paletteKey}
                  speed={1.08}
                  light={1.35}
                  onComplete={() => {
                    resolveFxKey(teamFx.key);
                    setTeamFx((cur) => (cur?.key === teamFx.key ? null : cur));
                  }}
                  className={`pointer-events-none absolute z-30 object-contain ${
                    teamFx.isBig
                      ? "-inset-16 h-[calc(100%+8rem)] w-[calc(100%+8rem)]"
                      : "-inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]"
                  }`}
                />
              )}
              {floatingTexts
                .filter((f) => f.target === "team")
                .map((f) => (
                  <span
                    key={f.id}
                    style={{ color: f.color }}
                    className={`pointer-events-none absolute left-1/2 top-2 whitespace-nowrap font-mono font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] z-40 ${
                      f.isCrit ? "text-xl animate-crit-pop" : "text-base animate-float-damage"
                    }`}
                  >
                    {f.text}
                  </span>
                ))}
            </div>

            {/* Team Buff Badges + Bench (2 reserves) */}
            <div className="flex w-full flex-wrap items-center justify-between gap-1">
              <div className="flex items-center gap-1">
                {benchMembers.map((bm) => {
                  const bHp = memberHpMap[bm.def.id] ?? 0;
                  const dead = bHp <= 0;
                  return (
                    <div
                      key={bm.def.id}
                      title={`${bm.def.name}: ${bHp}/${bm.evo.hp} HP`}
                      className={`relative flex items-center gap-1 rounded-lg border px-1.5 py-0.5 bg-slate-950/80 ${
                        dead ? "border-slate-800 opacity-40 grayscale" : "border-slate-600"
                      }`}
                    >
                      <CreatureSprite creatureId={bm.def.id} stage={bm.owned.stage} size={22} />
                      <span className="font-mono text-[9px] font-bold text-slate-300">
                        {dead ? <Skull className="h-3 w-3 text-rose-400" /> : `${Math.round((bHp / bm.evo.hp) * 100)}%`}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-1">
                {teamStatuses.map((s) => (
                  <span
                    key={s.kind}
                    className={`inline-flex items-center gap-0.5 rounded border px-1 py-0.5 font-mono text-[8px] font-bold ${STATUS_BADGE_STYLE[s.kind]}`}
                  >
                    {s.kind === "shield" && <Shield className="h-2.5 w-2.5" />}
                    {s.label}({s.turns})
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER: VS, TURN & 15s TIMER */}
          <div className="flex flex-col items-center justify-center gap-1.5 px-1 text-center">
            <span className="font-mono text-lg sm:text-2xl font-black italic text-yellow-300 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]">
              VS
            </span>
            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-black whitespace-nowrap ${
                turnOwner === "player"
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                  : "border-rose-400 bg-rose-500/25 text-rose-200 animate-pulse"
              }`}
            >
              {turnOwner === "player" ? "LƯỢT BẠN" : "LƯỢT QUÁI"}
            </span>
            {turnOwner === "player" && battleOutcome === "ongoing" && (
              <div
                className={`flex w-20 flex-col items-center gap-0.5 rounded-lg border px-1.5 py-1 transition sm:w-24 ${
                  timerUrgent
                    ? "border-rose-400 bg-rose-950/80 text-rose-200 animate-pulse"
                    : timerWarn
                      ? "border-amber-400 bg-amber-950/60 text-amber-200"
                      : "border-slate-600/80 bg-slate-950/80 text-emerald-200"
                }`}
              >
                <div className="flex items-center gap-1 font-mono text-xs font-black leading-none sm:text-sm">
                  <Clock className="h-3 w-3" />
                  <span>{turnTimeLeft}s</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full transition-all duration-300 ${
                      timerUrgent
                        ? "bg-rose-500"
                        : timerWarn
                          ? "bg-amber-400"
                          : "bg-emerald-400"
                    }`}
                    style={{ width: `${timerPct}%` }}
                  />
                </div>
              </div>
            )}
            {comboCount >= 2 && (
              <span className="rounded border border-yellow-400 bg-yellow-400/25 px-1.5 py-0.5 font-mono text-[9px] font-black text-yellow-200 animate-bounce whitespace-nowrap">
                COMBO x{comboCount}
              </span>
            )}
            {extraTurnBanner && (
              <span className="rounded border border-yellow-300 bg-yellow-400/30 px-1.5 py-0.5 font-mono text-[8px] font-black text-yellow-100 whitespace-nowrap">
                {extraTurnBanner}
              </span>
            )}
          </div>

          {/* RIGHT: ENEMY */}
          <div className="relative flex flex-col items-center sm:items-end gap-1.5 min-w-0">
            <div className="flex w-full items-center justify-between gap-1">
              <span className="font-mono text-[9px] font-bold text-slate-400 shrink-0">
                {AI_LABEL[activeStage.aiLevel ?? "normal"]}
              </span>
              <div className="flex items-center gap-1 min-w-0">
                <ElementBadge element={activeStage.enemyElement} size="xs" showLabel={false} />
                <span className="truncate text-xs sm:text-sm font-extrabold text-white">
                  {activeStage.enemyName}
                </span>
              </div>
            </div>

            {/* Enemy HP & Nộ bars */}
            <div className="w-full space-y-1">
              <div className="relative h-3.5 w-full overflow-hidden rounded-full border border-slate-700 bg-slate-950">
                <div
                  className="h-full bg-gradient-to-r from-rose-600 via-red-500 to-orange-400 transition-all duration-300"
                  style={{ width: `${enemyHpPct}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-black text-white drop-shadow">
                  {enemyHp}/{activeStage.enemyHp}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 flex-1 overflow-hidden rounded-full border border-slate-700 bg-slate-950">
                  <div
                    className={`h-full transition-all duration-300 ${
                      enemyMana >= ENEMY_MAX_MANA
                        ? "bg-gradient-to-r from-rose-500 to-yellow-300 animate-pulse"
                        : "bg-gradient-to-r from-amber-500 to-yellow-400"
                    }`}
                    style={{ width: `${enemyManaPct}%` }}
                  />
                </div>
                <span className="font-mono text-[9px] font-bold text-amber-300 shrink-0">
                  NỘ {enemyMana}/{ENEMY_MAX_MANA}
                </span>
              </div>
            </div>

            {/* Sprite Box (Right) + HUGE FX */}
            <div className="relative flex h-24 w-full items-center justify-center rounded-xl border border-rose-400/25 bg-slate-950/45 sm:h-28">
              <CreatureSprite
                creatureId={activeStage.enemyCreatureId}
                stage={activeStage.enemyStage}
                state={enemyAnim}
                attackDirection="left"
                flipX
                size={78}
              />
              {enemyFx && (
                <PixelFxCanvas
                  fxId={enemyFx.id}
                  triggerKey={enemyFx.key}
                  paletteKey={enemyFx.paletteKey}
                  speed={1.08}
                  light={1.45}
                  onComplete={() => {
                    resolveFxKey(enemyFx.key);
                    setEnemyFx((cur) => (cur?.key === enemyFx.key ? null : cur));
                  }}
                  className={`pointer-events-none absolute z-30 object-contain ${
                    enemyFx.isBig
                      ? "-inset-20 h-[calc(100%+10rem)] w-[calc(100%+10rem)]"
                      : "-inset-12 h-[calc(100%+6rem)] w-[calc(100%+6rem)]"
                  }`}
                />
              )}
              {floatingTexts
                .filter((f) => f.target === "enemy")
                .map((f) => (
                  <span
                    key={f.id}
                    style={{ color: f.color }}
                    className={`pointer-events-none absolute left-1/2 top-2 whitespace-nowrap font-mono font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] z-40 ${
                      f.isCrit ? "text-xl animate-crit-pop" : "text-base animate-float-damage"
                    }`}
                  >
                    {f.text}
                  </span>
                ))}
            </div>

            {/* Enemy Debuffs */}
            <div className="flex w-full flex-wrap justify-end gap-1 min-h-[18px]">
              {enemyStatuses.map((s) => (
                <span
                  key={s.kind}
                  className={`rounded border px-1 py-0.5 font-mono text-[8px] font-bold ${STATUS_BADGE_STYLE[s.kind]}`}
                >
                  {s.label}({s.turns})
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Active Fighter's 3 Skill Cards */}
      <section className="rounded-2xl border border-slate-800 bg-[#0d162c] p-2.5 space-y-1.5">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {fighterCards.map((card) => {
            const canCast =
              fighterMp >= card.manaCost &&
              fighterHp > 0 &&
              !isBusy &&
              !awaitingSwap &&
              !showStageIntro &&
              battleOutcome === "ongoing" &&
              turnOwner === "player";
            const badge = CARD_KIND_BADGE[card.kind];

            return (
              <button
                key={card.id}
                type="button"
                disabled={!canCast}
                onClick={() => void handleCastCard(card)}
                title={card.desc}
                className={`relative flex flex-col justify-between rounded-xl border p-2 text-left transition ${
                  canCast
                    ? "border-yellow-300/90 bg-gradient-to-b from-yellow-400/20 via-slate-900 to-slate-950 shadow-[0_0_14px_rgba(250,204,21,0.3)] hover:-translate-y-0.5 active:scale-[0.97]"
                    : "cursor-not-allowed border-slate-800 bg-slate-950/60 opacity-55"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`rounded border px-1 py-0.5 font-mono text-[8px] font-black leading-none ${badge.cls}`}>
                    {badge.label}
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 rounded px-1 py-0.5 font-mono text-[9px] font-black ${
                      canCast ? "bg-yellow-400 text-slate-950" : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    <Zap className="h-2.5 w-2.5" />
                    {card.manaCost}
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-[11px] font-extrabold text-white">{card.name}</p>
                <p className="mt-0.5 line-clamp-2 text-[9px] leading-tight text-slate-300">{card.desc}</p>
              </button>
            );
          })}
        </div>
        <p className="truncate text-center text-[11px] font-medium text-slate-300">{battleLog}</p>
      </section>

      {/* Match-3 Board (6x6 Shared Duel Board - Phóng to rõ ràng hơn) */}
      <div
        className={`relative mx-auto w-full max-w-[420px] rounded-2xl border-2 bg-[#090f20] p-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.65)] sm:max-w-[500px] md:max-w-[540px] sm:p-3 transition ${
          turnOwner === "enemy"
            ? "border-rose-500/80"
            : timerUrgent
              ? "border-rose-400 shadow-[0_0_24px_rgba(244,63,94,0.35)]"
              : "border-slate-700"
        }`}
      >
        {shuffleNotice && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-2xl bg-slate-950/85 backdrop-blur-xs">
            <Shuffle className="h-8 w-8 text-yellow-300 animate-spin" />
            <span className="mt-2 font-mono text-sm font-extrabold text-yellow-300">ĐANG XÁO BÀN CỜ...</span>
          </div>
        )}

        <div
          className="grid grid-cols-6 gap-2 select-none touch-none sm:gap-2.5"
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { dragStartRef.current = null; }}
        >
          {board.map((row, r) =>
            row.map((cell, c) => {
              if (!cell) return <div key={`empty-${r}-${c}`} className="aspect-square rounded-xl bg-slate-900/50" />;
              const key = posKey(r, c);
              const isSelected = selectedCell?.r === r && selectedCell?.c === c;
              const isEnemyPick = enemyPreviewKeys.has(key);
              const isMatched = matchedKeys.has(key);
              const style = GEM_STYLE[cell.type];

              return (
                <button
                  key={cell.id}
                  type="button"
                  disabled={isBusy || awaitingSwap || showStageIntro || battleOutcome !== "ongoing" || turnOwner !== "player"}
                  onClick={() => handleCellClick(r, c)}
                  onPointerDown={(e) => handlePointerDown(r, c, e)}
                  aria-label={`${style.label} (${r + 1}, ${c + 1})`}
                  className={`relative flex aspect-square items-center justify-center rounded-xl border-2 bg-gradient-to-br text-2xl font-black shadow-md transition-transform duration-150 sm:text-3xl ${
                    style.bg
                  } ${style.border} ${
                    isSelected
                      ? "scale-105 ring-2 ring-white ring-offset-2 ring-offset-[#090f20] z-10 brightness-125"
                      : isEnemyPick
                        ? "scale-105 ring-4 ring-rose-500 ring-offset-1 ring-offset-[#090f20] z-10 animate-pulse brightness-125"
                        : "hover:scale-[1.04] active:scale-95"
                  } ${isMatched ? "animate-gem-pop" : ""}`}
                >
                  <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] leading-none">{style.icon}</span>
                  <span className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-white/45 blur-[1px]" />
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Stage Intro / Boss Alert Overlay */}
      {showStageIntro && (
        <div
          onClick={dismissStageIntro}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-lg overflow-hidden rounded-3xl border-2 p-6 text-center shadow-2xl animate-pop-in ${
              stageIsBoss
                ? "border-rose-400 bg-gradient-to-b from-[#3b0b1a] via-[#170b1f] to-[#0a0f1f] shadow-[0_0_50px_rgba(244,63,94,0.45)]"
                : "border-yellow-400/90 bg-gradient-to-b from-[#132447] via-[#0d162c] to-[#090f20] shadow-[0_0_40px_rgba(250,204,21,0.3)]"
            }`}
          >
            <div className="mb-2 flex items-center justify-center gap-2">
              {stageIsBoss ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-600/35 px-3 py-1 font-mono text-xs font-black tracking-wider text-rose-100 animate-pulse">
                  <Flame className="h-3.5 w-3.5" />
                  CẢNH BÁO BOSS XUẤT HIỆN!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300/80 bg-yellow-400/20 px-3 py-1 font-mono text-xs font-black tracking-wider text-yellow-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  MỞ MÀN ẢI {activeStage.code}
                </span>
              )}
            </div>

            <h2 className="text-xl font-black text-white sm:text-2xl">{activeStage.name}</h2>
            <p className="mt-1 text-xs text-slate-300">{activeStage.description}</p>

            <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <div className="flex flex-col items-center gap-1.5 animate-intro-left">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-sky-400/70 bg-slate-950/75 shadow-lg">
                  {activeFighter && (
                    <CreatureSprite creatureId={activeFighter.def.id} stage={activeFighter.owned.stage} size={76} />
                  )}
                </div>
                <span className="text-xs font-extrabold text-sky-200 truncate max-w-[130px]">
                  {activeFighter?.def.name}
                </span>
              </div>

              <span className="font-mono text-2xl font-black italic text-yellow-300 drop-shadow-[0_0_12px_rgba(250,204,21,0.7)] sm:text-3xl">
                VS
              </span>

              <div className="flex flex-col items-center gap-1.5 animate-intro-right">
                <div
                  className={`flex items-center justify-center rounded-2xl border-2 bg-slate-950/75 shadow-lg ${
                    stageIsBoss
                      ? "h-28 w-28 border-rose-400 shadow-[0_0_24px_rgba(244,63,94,0.45)]"
                      : "h-24 w-24 border-rose-400/70"
                  }`}
                >
                  <CreatureSprite
                    creatureId={activeStage.enemyCreatureId}
                    stage={activeStage.enemyStage}
                    size={stageIsBoss ? 92 : 76}
                    flipX
                  />
                </div>
                <span className={`text-xs font-extrabold truncate max-w-[140px] ${stageIsBoss ? "text-rose-300" : "text-rose-200"}`}>
                  {activeStage.enemyName}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] font-bold">
              <ElementBadge element={activeStage.enemyElement} size="xs" />
              <span className="rounded border border-slate-700 bg-slate-900/90 px-2 py-0.5 text-emerald-300">
                HP {activeStage.enemyHp}
              </span>
              <span className="rounded border border-slate-700 bg-slate-900/90 px-2 py-0.5 text-orange-300">
                ATK {activeStage.enemyAtk}
              </span>
              <span className="rounded border border-slate-700 bg-slate-900/90 px-2 py-0.5 text-slate-300">
                {AI_LABEL[activeStage.aiLevel ?? "normal"]}
              </span>
            </div>

            <button
              type="button"
              onClick={dismissStageIntro}
              className={`mt-5 w-full rounded-xl px-4 py-2.5 text-sm font-black shadow-lg transition hover:brightness-110 active:scale-[0.98] ${
                stageIsBoss
                  ? "bg-gradient-to-r from-rose-500 via-red-500 to-amber-400 text-slate-950"
                  : "bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950"
              }`}
            >
              VÀO TRẬN NGAY! (15s / lượt)
            </button>
          </div>
        </div>
      )}

      {/* Replacement Picker Modal (When active 1v1 fighter is KO!) */}
      {awaitingSwap && battleOutcome === "ongoing" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border-2 border-yellow-400 bg-[#0d152b] p-5 text-center shadow-2xl animate-pop-in">
            <h2 className="text-lg font-extrabold text-yellow-300">
              {activeFighter?.def.name} đã bị hạ gục!
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Chọn chiến thú tiếp theo ra sân đối đầu <strong>{activeStage.enemyName}</strong>:
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {replacementCandidates.map((cand) => {
                const cHp = memberHpMap[cand.def.id] ?? 0;
                const adv = getElementMultiplier(cand.def.element, activeStage.enemyElement);
                return (
                  <button
                    key={cand.def.id}
                    type="button"
                    onClick={() => handleSelectReplacement(cand.def.id)}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border-2 p-3 transition hover:scale-[1.03] active:scale-95 ${
                      RARITY_META[cand.def.rarity].borderClass
                    } bg-slate-950/90`}
                  >
                    <CreatureSprite creatureId={cand.def.id} stage={cand.owned.stage} size={64} />
                    <span className="text-sm font-extrabold text-white">{cand.def.name}</span>
                    <div className="flex items-center gap-1.5">
                      <ElementBadge element={cand.def.element} size="xs" />
                      {adv.relation === "advantage" && (
                        <span className="font-mono text-[10px] font-black text-yellow-300">KHẮC x1.3</span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] font-bold text-emerald-300">
                      HP {cHp}/{cand.evo.hp} • MP {manaMap[cand.def.id] ?? 0}
                    </span>
                    <span className="mt-1 rounded-lg bg-yellow-400 px-3 py-1 text-[11px] font-black text-slate-950">
                      Ra sân!
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* End of Battle Modal */}
      {battleOutcome !== "ongoing" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div
            className={`relative overflow-hidden w-full max-w-sm rounded-2xl border-2 bg-[#0d152b] p-6 text-center shadow-2xl animate-pop-in ${
              battleOutcome === "victory" ? "border-yellow-400" : "border-rose-500"
            }`}
          >
            {battleOutcome === "victory" ? (
              <>
                <PixelFxCanvas
                  fxId="fireworkBurst"
                  triggerKey={`win-${activeStage.id}`}
                  paletteKey="gold"
                  loop
                  className="pointer-events-none absolute inset-0 m-auto h-full w-full opacity-75"
                />
                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-yellow-400 bg-yellow-400/20 text-yellow-300">
                  <Trophy className="h-8 w-8" />
                </div>
                <h2 className="relative z-10 mt-3 text-xl font-extrabold text-yellow-300">CHIẾN THẮNG!</h2>
                <p className="relative z-10 mt-1 text-xs text-slate-300">
                  Đã đánh bại <strong>{activeStage.enemyName}</strong>
                </p>
                <div className="relative z-10 mt-4 flex items-center justify-center gap-2 rounded-xl border border-yellow-400/50 bg-yellow-400/15 py-3 font-mono text-lg font-black text-yellow-300">
                  <Coins className="h-5 w-5" />+{earnedCoins} Xu
                  {isFirstClearWin && (
                    <span className="ml-1 rounded bg-emerald-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                      LẦN ĐẦU
                    </span>
                  )}
                </div>
                <p className="relative z-10 mt-2 flex items-center justify-center gap-1 text-[11px] text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                  Dùng Xu quay thêm trong 87 loài chiến thú ở tab Gacha!
                </p>
              </>
            ) : (
              <>
                <h2 className="text-xl font-extrabold text-rose-400">THẤT BẠI!</h2>
                <p className="mt-2 text-xs text-slate-300">
                  Hãy quay thêm chiến thú, tiến hóa hoặc dùng thẻ Khống Chế / Khiên hợp lý!
                </p>
              </>
            )}
            <div className="relative z-10 mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => startStage(activeStage)}
                className="rounded-xl border border-slate-600 bg-slate-800 px-3 py-2.5 text-xs font-extrabold text-white hover:bg-slate-700"
              >
                Đánh lại
              </button>
              <button
                type="button"
                onClick={() => { sfx.playClick(); setActiveStage(null); }}
                className="rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 px-3 py-2.5 text-xs font-extrabold text-slate-950 hover:brightness-110"
              >
                Về chọn ải
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
