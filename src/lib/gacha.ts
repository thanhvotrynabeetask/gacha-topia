import type {
  BannerDef,
  CreatureDef,
  GachaLogEntry,
  GachaPullResult,
  PlayerSaveState,
  Rarity,
} from "@/types/game";
import { CREATURES, isCreatureActive } from "@/lib/gameData";

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickCreatureByRarity(rarity: Rarity): CreatureDef {
  const activeAll = CREATURES.filter(isCreatureActive);
  const poolSource = activeAll.length > 0 ? activeAll : CREATURES;
  const pool = poolSource.filter((c) => c.rarity === rarity);
  if (pool.length === 0) return pickRandom(poolSource);
  return pickRandom(pool);
}

function rollRawRarity(rates: BannerDef["rates"]): Rarity {
  const r = Math.random() * 100;
  if (r < rates.S) return "S";
  if (r < rates.S + rates.A) return "A";
  if (r < rates.S + rates.A + rates.B) return "B";
  return "C";
}

function rollRarityAtLeastB(rates: BannerDef["rates"]): Rarity {
  const total = rates.B + rates.A + rates.S;
  if (total <= 0) return "B";
  const r = Math.random() * total;
  if (r < rates.S) return "S";
  if (r < rates.S + rates.A) return "A";
  return "B";
}

/**
 * Thực hiện quay Gacha (x1 hoặc x5) chính xác TỪNG LƯỢT MỘT:
 * - Tăng pityB & pityS mỗi lượt.
 * - Khi chạm pityS: chắc chắn ra S và reset pityS (đồng thời reset pityB).
 * - Khi chạm pityB: chắc chắn ra B+ (nếu roll S thì reset luôn pityS).
 * - Trùng lặp: +1 Mảnh. Nếu đã cấp 3 tối đa -> hoàn Xu theo bảng dupeRefundCoins.
 */
export function executeGachaPull(
  save: PlayerSaveState,
  banner: BannerDef,
  count: number
): {
  nextSave: PlayerSaveState;
  results: GachaPullResult[];
} {
  const cost = count === banner.multiCount ? banner.multiCost : banner.singleCost * count;
  if (save.coins < cost) {
    throw new Error("Không đủ Xu để quay!");
  }

  let coins = save.coins - cost;
  const creatures = { ...save.creatures };
  const pityState = { ...save.pity[banner.id] };
  const newLogs: GachaLogEntry[] = [];
  const results: GachaPullResult[] = [];

  for (let i = 0; i < count; i++) {
    pityState.pityB += 1;
    pityState.pityS += 1;
    pityState.totalPulls += 1;

    let rarity: Rarity;
    let wasPityS = false;
    let wasPityB = false;

    if (pityState.pityS >= banner.pityS) {
      rarity = "S";
      wasPityS = true;
    } else if (pityState.pityB >= banner.pityB) {
      rarity = rollRarityAtLeastB(banner.rates);
      wasPityB = true;
    } else {
      rarity = rollRawRarity(banner.rates);
    }

    // Reset bộ đếm ngay giữa chừng nếu trúng S hoặc B+
    if (rarity === "S") {
      pityState.pityS = 0;
      pityState.pityB = 0;
    } else if (rarity === "B" || rarity === "A") {
      pityState.pityB = 0;
    }

    const creature = pickCreatureByRarity(rarity);
    const existing = creatures[creature.id];
    const now = new Date().toISOString();

    let isNew = false;
    let shardsGained = 0;
    let coinsRefunded = 0;

    if (!existing) {
      isNew = true;
      creatures[creature.id] = {
        creatureId: creature.id,
        stage: 1,
        shards: 0,
        obtainedAt: now,
      };
    } else if (existing.stage >= 3) {
      coinsRefunded = banner.dupeRefundCoins[creature.rarity];
      coins += coinsRefunded;
    } else {
      shardsGained = 1;
      creatures[creature.id] = {
        ...existing,
        shards: existing.shards + 1,
      };
    }

    results.push({
      creature,
      isNew,
      shardsGained,
      coinsRefunded,
      wasPityB,
      wasPityS,
    });

    newLogs.unshift({
      id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
      bannerId: banner.id,
      creatureId: creature.id,
      rarity: creature.rarity,
      isNew,
      shardsGained,
      coinsRefunded,
      wasPityB,
      wasPityS,
      createdAt: now,
    });
  }

  const nextSave: PlayerSaveState = {
    ...save,
    coins,
    creatures,
    pity: {
      ...save.pity,
      [banner.id]: pityState,
    },
    gachaLogs: [...newLogs, ...save.gachaLogs].slice(0, 60),
    updatedAt: new Date().toISOString(),
  };

  return { nextSave, results };
}
