/**
 * Re-export ZzFX retro sound engine từ src/audio/sfx.js để giữ tương thích toàn codebase.
 */
import { sfx as zzfxSfx } from "@/audio/sfx";

export interface SfxApi {
  setEnabled(flag: boolean): void;
  isEnabled(): boolean;
  playClick(): void;
  playTabSwitch(): void;
  playGachaShake(): void;
  playCapsuleOpen(isRare?: boolean): void;
  playHighRarityBurst(isLegendary?: boolean): void;
  playEvolve(): void;
  playCoin(): void;
  playCostWarn(): void;
  playMatch(combo?: number): void;
  playInvalidSwap(): void;
  playAttack(advantage?: boolean, isCrit?: boolean, element?: string): void;
  playImpact(isCrit?: boolean): void;
  playHeal(): void;
  playSkill(): void;
  playSkillByKind(
    kind: "damage" | "heal" | "buff" | "debuff" | "hybrid",
    element?: string
  ): void;
  playEnemyUltimate(): void;
  playStageIntro(isBoss?: boolean): void;
  playTimerTick(urgent?: boolean): void;
  playTimeout(): void;
  playEnemyHit(): void;
  playVictory(): void;
  playDefeat(): void;
  playShuffle(): void;
}

export const sfx: SfxApi = zzfxSfx as unknown as SfxApi;
