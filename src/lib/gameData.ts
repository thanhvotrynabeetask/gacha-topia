import creaturesRaw from "@/data/creatures.json";
import bannersRaw from "@/data/gacha_banners.json";
import stagesRaw from "@/data/stages.json";
import type {
  BannerDef,
  CreatureDef,
  EvolutionStage,
  OwnedCreature,
  PlayerSaveState,
  StageDef,
} from "@/types/game";

export const SCHEMA_VERSION = 1;
export const STARTER_COINS = 500;
export const STARTER_CREATURE_ID = "kim_be";

export const DAILY_REWARDS = [100, 130, 160, 190, 220, 260, 300] as const;

export const CREATURES: CreatureDef[] = creaturesRaw as CreatureDef[];
export const BANNERS: BannerDef[] = bannersRaw as BannerDef[];
export const STAGES: StageDef[] = stagesRaw as StageDef[];

export const CREATURE_MAP: Record<string, CreatureDef> = Object.fromEntries(
  CREATURES.map((c) => [c.id, c])
);

export function isCreatureActive(creature: CreatureDef): boolean {
  return creature.active !== false;
}

/**
 * Cập nhật runtime catalog chiến thú (dùng khi trang `/` nạp bản mới nhất từ `/api/creatures`
 * sau khi Admin thay đổi visual hoặc bật/tắt active).
 */
export function syncRuntimeCreatures(nextList: CreatureDef[]): void {
  if (!Array.isArray(nextList) || nextList.length === 0) return;
  CREATURES.splice(0, CREATURES.length, ...nextList);
  for (const key of Object.keys(CREATURE_MAP)) {
    delete CREATURE_MAP[key];
  }
  for (const c of nextList) {
    CREATURE_MAP[c.id] = c;
  }
}

export const BANNER_MAP: Record<BannerDef["id"], BannerDef> = {
  standard: BANNERS.find((b) => b.id === "standard")!,
  premium: BANNERS.find((b) => b.id === "premium")!,
};

export function getCreatureById(id: string): CreatureDef | undefined {
  return CREATURE_MAP[id];
}

export function getEvolutionStats(
  creature: CreatureDef,
  stage: 1 | 2 | 3
): EvolutionStage {
  return creature.evolutions[stage - 1] ?? creature.evolutions[0];
}

export function getNextEvolutionShards(
  creature: CreatureDef,
  currentStage: 1 | 2 | 3
): number | null {
  if (currentStage === 1) return creature.evolutions[1].shardsRequired;
  if (currentStage === 2) return creature.evolutions[2].shardsRequired;
  return null;
}

export function canCreatureEvolve(save: PlayerSaveState, creatureId: string): boolean {
  const owned = save.creatures[creatureId];
  if (!owned || owned.stage >= 3) return false;
  const def = getCreatureById(creatureId);
  if (!def) return false;
  const req = getNextEvolutionShards(def, owned.stage);
  return req !== null && owned.shards >= req;
}

export function getEvolvableCreatureIds(save: PlayerSaveState): string[] {
  return Object.keys(save.creatures).filter((id) => canCreatureEvolve(save, id));
}

export function countEvolvableCreatures(save: PlayerSaveState): number {
  return getEvolvableCreatureIds(save).length;
}

export function calcCreaturePower(creature: CreatureDef, stage: 1 | 2 | 3): number {
  const evo = getEvolutionStats(creature, stage);
  return Math.round(evo.hp * 0.55 + evo.atk * 3.1 + evo.spd * 1.4);
}

export function calcTeamStats(save: PlayerSaveState): {
  totalHp: number;
  totalAtk: number;
  totalCost: number;
  totalPower: number;
  members: Array<{ def: CreatureDef; owned: OwnedCreature; evo: EvolutionStage }>;
} {
  const members: Array<{ def: CreatureDef; owned: OwnedCreature; evo: EvolutionStage }> = [];
  let totalHp = 0;
  let totalAtk = 0;
  let totalCost = 0;
  let totalPower = 0;

  for (const id of save.activeTeam) {
    if (!id) continue;
    const def = getCreatureById(id);
    const owned = save.creatures[id];
    if (!def || !owned) continue;
    const evo = getEvolutionStats(def, owned.stage);
    totalHp += evo.hp;
    totalAtk += evo.atk;
    totalCost += def.cost;
    totalPower += calcCreaturePower(def, owned.stage);
    members.push({ def, owned, evo });
  }

  return { totalHp, totalAtk, totalCost, totalPower, members };
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isDailyAvailable(save: PlayerSaveState): boolean {
  return save.daily.lastClaimDate !== getTodayKey();
}

export function getNextDailyReward(save: PlayerSaveState): {
  dayIndex: number; // 1..7
  coins: number;
} {
  const nextStreak = save.daily.streak >= 7 ? 1 : save.daily.streak + 1;
  return {
    dayIndex: nextStreak,
    coins: DAILY_REWARDS[nextStreak - 1] ?? 100,
  };
}

export function createDefaultSaveState(): PlayerSaveState {
  const now = new Date().toISOString();
  return {
    schemaVersion: SCHEMA_VERSION,
    playerName: "Huấn Luyện Viên",
    coins: STARTER_COINS,
    creatures: {
      [STARTER_CREATURE_ID]: {
        creatureId: STARTER_CREATURE_ID,
        stage: 1,
        shards: 0,
        obtainedAt: now,
      },
    },
    activeTeam: [STARTER_CREATURE_ID, null, null],
    defenseTeam: [STARTER_CREATURE_ID, null, null],
    clearedStages: [],
    pity: {
      standard: { pityB: 0, pityS: 0, totalPulls: 0 },
      premium: { pityB: 0, pityS: 0, totalPulls: 0 },
    },
    daily: {
      lastClaimDate: null,
      streak: 0,
    },
    gachaLogs: [],
    settings: {
      sfxEnabled: true,
    },
    updatedAt: now,
  };
}

/**
 * Migrate save cũ (hoặc dữ liệu thiếu trường) về schema hiện tại để tránh crash.
 */
export function migrateSaveState(raw: unknown): PlayerSaveState {
  const fallback = createDefaultSaveState();
  if (!raw || typeof raw !== "object") return fallback;

  const data = raw as Partial<PlayerSaveState>;

  const creatures: Record<string, OwnedCreature> = {};
  if (data.creatures && typeof data.creatures === "object") {
    for (const [id, entry] of Object.entries(data.creatures)) {
      if (!CREATURE_MAP[id] || !entry || typeof entry !== "object") continue;
      const stage = entry.stage === 2 || entry.stage === 3 ? entry.stage : 1;
      creatures[id] = {
        creatureId: id,
        stage,
        shards: typeof entry.shards === "number" && entry.shards >= 0 ? Math.floor(entry.shards) : 0,
        obtainedAt: typeof entry.obtainedAt === "string" ? entry.obtainedAt : fallback.updatedAt,
      };
    }
  }
  if (Object.keys(creatures).length === 0) {
    creatures[STARTER_CREATURE_ID] = fallback.creatures[STARTER_CREATURE_ID];
  }

  const normalizeTeam = (arr: unknown): (string | null)[] => {
    const out: (string | null)[] = [null, null, null];
    const seen = new Set<string>();
    if (Array.isArray(arr)) {
      for (let i = 0; i < 3; i++) {
        const val = arr[i];
        if (typeof val === "string" && creatures[val] && !seen.has(val)) {
          out[i] = val;
          seen.add(val);
        }
      }
    }
    return out;
  };

  let activeTeam: (string | null)[] = normalizeTeam(data.activeTeam);
  if (!activeTeam.some((s) => s !== null)) {
    activeTeam = [Object.keys(creatures)[0] ?? STARTER_CREATURE_ID, null, null];
  }
  const defenseTeam = normalizeTeam(data.defenseTeam ?? activeTeam);

  const normalizePity = (entry: unknown) => {
    const p = (entry ?? {}) as Partial<{ pityB: number; pityS: number; totalPulls: number }>;
    return {
      pityB: typeof p.pityB === "number" && p.pityB >= 0 ? Math.floor(p.pityB) : 0,
      pityS: typeof p.pityS === "number" && p.pityS >= 0 ? Math.floor(p.pityS) : 0,
      totalPulls: typeof p.totalPulls === "number" && p.totalPulls >= 0 ? Math.floor(p.totalPulls) : 0,
    };
  };

  return {
    schemaVersion: SCHEMA_VERSION,
    playerName: typeof data.playerName === "string" && data.playerName.trim() ? data.playerName : fallback.playerName,
    coins: typeof data.coins === "number" && Number.isFinite(data.coins) && data.coins >= 0 ? Math.floor(data.coins) : fallback.coins,
    creatures,
    activeTeam,
    defenseTeam,
    clearedStages: Array.isArray(data.clearedStages)
      ? Array.from(new Set(data.clearedStages.filter((n): n is number => typeof n === "number")))
      : [],
    pity: {
      standard: normalizePity(data.pity?.standard),
      premium: normalizePity(data.pity?.premium),
    },
    daily: {
      lastClaimDate: typeof data.daily?.lastClaimDate === "string" ? data.daily.lastClaimDate : null,
      streak:
        typeof data.daily?.streak === "number" && data.daily.streak >= 0 && data.daily.streak <= 7
          ? Math.floor(data.daily.streak)
          : 0,
    },
    gachaLogs: Array.isArray(data.gachaLogs) ? data.gachaLogs.slice(0, 60) : [],
    settings: {
      sfxEnabled: typeof data.settings?.sfxEnabled === "boolean" ? data.settings.sfxEnabled : true,
    },
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : new Date().toISOString(),
  };
}
