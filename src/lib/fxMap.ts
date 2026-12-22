import type { ElementType, Rarity, SkillType } from "@/types/game";

/**
 * Danh sách 30 hiệu ứng pixelfx (MIT - patch-gg/pixelfx) THUẦN HẠT SÁNG (no-actor)
 * được chọn lọc và tích hợp vào Gacha Topia. Dùng dynamic import để giữ bundle gọn nhẹ.
 */
export const FX_LOADERS = {
  // Gacha & UI celebrations
  eggHatch: () => import("pixelfx/fx/spawn/egg-hatch"),
  chestOpen: () => import("pixelfx/fx/pickups/chest-open"),
  gemSpin: () => import("pixelfx/fx/pickups/gem-spin"),
  coinCollect: () => import("pixelfx/fx/ui/coin-collect"),
  critNumber: () => import("pixelfx/fx/ui/crit-number"),
  manaBurst: () => import("pixelfx/fx/arcane/mana-burst"),
  confetti: () => import("pixelfx/fx/ui/confetti"),
  fireworkBurst: () => import("pixelfx/fx/explosions/firework-burst"),
  levelUp: () => import("pixelfx/fx/holy/feather-burst"),
  sunburst: () => import("pixelfx/fx/holy/sunburst"),
  powerStar: () => import("pixelfx/fx/pickups/power-star"),

  // Kim / Steel / Lightning / Holy
  doubleSlash: () => import("pixelfx/fx/impacts/hit-spark"),
  parry: () => import("pixelfx/fx/impacts/parry"),
  zapHit: () => import("pixelfx/fx/lightning/zap-hit"),
  lightningStrike: () => import("pixelfx/fx/lightning/lightning-strike"),
  holyPillar: () => import("pixelfx/fx/holy/holy-pillar"),

  // Mộc / Nature / Poison
  vineWhip: () => import("pixelfx/fx/nature/vine-whip"),
  thorns: () => import("pixelfx/fx/nature/thorns"),
  leafStorm: () => import("pixelfx/fx/nature/spore-burst"),
  poisonCloud: () => import("pixelfx/fx/nature/poison-cloud"),
  acidSplash: () => import("pixelfx/fx/nature/acid-splash"),

  // Thủy / Water / Ice
  splash: () => import("pixelfx/fx/water/splash"),
  geyser: () => import("pixelfx/fx/water/geyser"),
  waveCrash: () => import("pixelfx/fx/water/wave-crash"),
  frostNova: () => import("pixelfx/fx/ice/ice-spikes"),
  iceShatter: () => import("pixelfx/fx/ice/ice-shatter"),
  snowflakeBurst: () => import("pixelfx/fx/ice/snowflake-burst"),

  // Hỏa / Fire / Explosion
  smallExplosion: () => import("pixelfx/fx/explosions/small-explosion"),
  flamePillar: () => import("pixelfx/fx/fire/flame-pillar"),
  meteor: () => import("pixelfx/fx/fire/meteor"),

  // Thổ / Earth / Heavy
  boulder: () => import("pixelfx/fx/nature/boulder"),
  earthSpike: () => import("pixelfx/fx/nature/earth-spike"),
  quake: () => import("pixelfx/fx/nature/quake"),
  groundSlam: () => import("pixelfx/fx/impacts/ground-slam"),

  // Arcane / Shadow / Support / Impacts
  starFall: () => import("pixelfx/fx/arcane/star-fall"),
  magicCircle: () => import("pixelfx/fx/arcane/magic-circle-cast"),
  darkExplosion: () => import("pixelfx/fx/shadow/dark-explosion"),
  hexSigil: () => import("pixelfx/fx/shadow/hex-sigil"),
  blackHole: () => import("pixelfx/fx/shadow/black-hole"),
  critHit: () => import("pixelfx/fx/impacts/crit-hit"),
  bluntHit: () => import("pixelfx/fx/impacts/blunt-hit"),
  heal: () => import("pixelfx/fx/nature/healing-bloom"),
  healAoe: () => import("pixelfx/fx/holy/heal-aoe"),
} as const;

export type FxId = keyof typeof FX_LOADERS;

export function isValidFxId(id: string): id is FxId {
  return id in FX_LOADERS;
}

export const RARITY_PALETTE_KEY: Record<Rarity, string> = {
  C: "heal",
  B: "water",
  A: "arcane",
  S: "gold",
};

export const ELEMENT_PALETTE_KEY: Record<ElementType, string> = {
  kim: "metal",
  moc: "leaf",
  thuy: "water",
  hoa: "fire",
  tho: "earth",
};

export function getNormalAttackFx(element: ElementType): { id: FxId; paletteKey: string } {
  switch (element) {
    case "kim":
      return { id: "doubleSlash", paletteKey: "metal" };
    case "moc":
      return { id: "vineWhip", paletteKey: "leaf" };
    case "thuy":
      return { id: "splash", paletteKey: "water" };
    case "hoa":
      return { id: "smallExplosion", paletteKey: "fire" };
    case "tho":
      return { id: "earthSpike", paletteKey: "earth" };
  }
}

export function getCritAttackFx(element: ElementType): { id: FxId; paletteKey: string } {
  return { id: "critHit", paletteKey: element === "kim" ? "gold" : ELEMENT_PALETTE_KEY[element] };
}

export function getElementAttackFx(
  element: ElementType,
  isCrit: boolean
): { id: FxId; paletteKey: string } {
  if (isCrit) {
    return getCritAttackFx(element);
  }
  return getNormalAttackFx(element);
}

export function getSkillFx(
  element: ElementType,
  skillType: SkillType
): { id: FxId; paletteKey: string } {
  if (skillType === "heal") {
    return { id: "healAoe", paletteKey: "heal" };
  }
  switch (element) {
    case "kim":
      return { id: "lightningStrike", paletteKey: "volt" };
    case "moc":
      return { id: "leafStorm", paletteKey: "leaf" };
    case "thuy":
      return { id: "frostNova", paletteKey: "ice" };
    case "hoa":
      return { id: "flamePillar", paletteKey: "fire" };
    case "tho":
      return { id: "earthSpike", paletteKey: "earth" };
  }
}
