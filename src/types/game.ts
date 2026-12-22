export type ElementType = "kim" | "moc" | "thuy" | "hoa" | "tho";

export type Rarity = "C" | "B" | "A" | "S";

export type SpriteState = "idle" | "attack" | "hit";

export type VisualType = "spritesheet" | "animated";

export type SkillType = "damage" | "heal" | "aoe_burst" | "shield_heal";

export type SkillCardKind = "damage" | "heal" | "buff" | "debuff" | "hybrid";

export type StatusEffectKind =
  | "atk_up"
  | "shield"
  | "regen"
  | "burn"
  | "poison"
  | "freeze"
  | "atk_down";

export type AiLevel = "easy" | "normal" | "hard";

export interface SkillCardEffect {
  kind: StatusEffectKind;
  target: "team" | "enemy";
  /** Giá trị % (vd 0.35 = +35% ATK hoặc -40% ST nhận) hoặc số turn hồi/đốt */
  value: number;
  turns: number;
  label: string;
}

export interface SkillCardDef {
  id: string;
  name: string;
  manaCost: number;
  kind: SkillCardKind;
  /** Hệ số sát thương theo ATK (0 nếu thuần buff/heal) */
  damageMult: number;
  /** Hệ số hồi máu theo ATK (0 nếu không hồi) */
  healMult: number;
  /** ID hiệu ứng pixelfx trong FX_LOADERS */
  fxId: string;
  /** Tên bảng màu trong pixelfx PAL */
  fxPalette: string;
  /** Hiệu ứng có lợi (team) hoặc bất lợi (enemy) nếu có */
  effect?: SkillCardEffect;
  desc: string;
}

export interface AnimationDef {
  row: number;
  frames: number;
  fps: number;
}

export interface EvolutionStage {
  stage: 1 | 2 | 3;
  name: string;
  hp: number;
  atk: number;
  spd: number;
  /** Mảnh cần để tiến hóa TỪ cấp trước lên cấp này (cấp 1 = 0, cấp 2 = 2, cấp 3 = 3) */
  shardsRequired: number;
}

export interface CreatureSkill {
  name: string;
  manaCost: number;
  type: SkillType;
  multiplier: number;
  desc: string;
}

export interface CreatureDef {
  id: string;
  name: string;
  rarity: Rarity;
  element: ElementType;
  /** Bật/tắt chiến thú khỏi pool Gacha & danh sách sưu tầm mới (mặc định: true) */
  active?: boolean;
  /** Kiểu visual: "spritesheet" (PNG ngang nhiều frame) hoặc "animated" (GIF/WebP động) */
  visualType?: VisualType;
  /** Điểm giới hạn đội hình dùng cho Async PvP sau này */
  cost: number;
  frameSize: number;
  spriteSheet: string;
  /** Sprite riêng cho từng dạng tiến hóa (chuẩn LG-014 96x96 PNG) */
  stageSprites?: Partial<Record<1 | 2 | 3, string>>;
  stageAvatars?: Partial<Record<1 | 2 | 3, string>>;
  animations: {
    idle: AnimationDef;
    attack: AnimationDef;
    hit?: AnimationDef;
  };
  evolutions: [EvolutionStage, EvolutionStage, EvolutionStage];
  skill: CreatureSkill;
  lore: string;
}

export interface BannerRates {
  C: number;
  B: number;
  A: number;
  S: number;
}

export interface BannerDef {
  id: "standard" | "premium";
  name: string;
  subtitle: string;
  singleCost: number;
  multiCost: number;
  multiCount: number;
  rates: BannerRates;
  pityB: number;
  pityS: number;
  accentColor: string;
  badgeText: string;
  dupeRefundCoins: Record<Rarity, number>;
}

export interface StageDef {
  id: number;
  code: string;
  name: string;
  description: string;
  enemyName: string;
  enemyCreatureId: string;
  enemyStage: 1 | 2 | 3;
  enemyElement: ElementType;
  enemyHp: number;
  enemyAtk: number;
  enemyCooldown: number;
  aiLevel?: AiLevel;
  recommendedPower: number;
  firstClearReward: number;
  repeatReward: number;
  bgTone: string;
}

export interface OwnedCreature {
  creatureId: string;
  stage: 1 | 2 | 3;
  shards: number;
  obtainedAt: string;
}

export interface BannerPityState {
  pityB: number;
  pityS: number;
  totalPulls: number;
}

export interface GachaLogEntry {
  id: string;
  bannerId: BannerDef["id"];
  creatureId: string;
  rarity: Rarity;
  isNew: boolean;
  shardsGained: number;
  coinsRefunded: number;
  wasPityB: boolean;
  wasPityS: boolean;
  createdAt: string;
}

export interface DailyRewardState {
  lastClaimDate: string | null; // YYYY-MM-DD (local)
  streak: number; // 0..7
}

export interface PlayerSaveState {
  /** Phiên bản cấu trúc save để hỗ trợ migrate an toàn */
  schemaVersion: number;
  playerName: string;
  coins: number;
  creatures: Record<string, OwnedCreature>;
  /** Đội hình ra trận tối đa 3 slot (null nếu slot trống) */
  activeTeam: (string | null)[];
  /** Đội hình phòng thủ lưu sẵn cho Async PvP sau này */
  defenseTeam: (string | null)[];
  /** Tiến độ ải đã vượt qua (stageId[]) */
  clearedStages: number[];
  /** Số lượt bảo hiểm riêng cho từng máy gacha */
  pity: Record<BannerDef["id"], BannerPityState>;
  daily: DailyRewardState;
  gachaLogs: GachaLogEntry[];
  settings: {
    sfxEnabled: boolean;
  };
  updatedAt: string;
}

export interface GachaPullResult {
  creature: CreatureDef;
  isNew: boolean;
  shardsGained: number;
  coinsRefunded: number;
  wasPityB: boolean;
  wasPityS: boolean;
}
