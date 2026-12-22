"use client";

import React from "react";
import type { CreatureDef, SpriteState } from "@/types/game";
import { getCreatureById } from "@/lib/gameData";
import { RARITY_META } from "@/lib/elements";

interface CreatureSpriteProps {
  creatureId: string;
  /** Truyền trực tiếp object creature nếu đang preview/live-edit trong Admin */
  creatureOverride?: CreatureDef;
  stage?: 1 | 2 | 3;
  state?: SpriteState;
  size?: number;
  silhouette?: boolean;
  flipX?: boolean;
  attackDirection?: "right" | "left";
  className?: string;
}

/**
 * Component dùng chung duy nhất để hiển thị & chạy animation cho mọi chiến thú.
 *
 * Hỗ trợ cả 2 chế độ:
 * 1. `visualType: "spritesheet"` (mặc định): PNG Sprite Sheet ngang chạy CSS `steps(N)` sắc nét.
 *    Nếu `frames === 1`, tự fallback sang hiệu ứng nhún nhẹ (`animate-sprite-bob`).
 * 2. `visualType: "animated"`: GIF / WebP động render bằng `<img>` giữ nguyên `image-rendering: pixelated`.
 */
export function CreatureSprite({
  creatureId,
  creatureOverride,
  stage = 1,
  state = "idle",
  size = 64,
  silhouette = false,
  flipX = false,
  attackDirection = "right",
  className = "",
}: CreatureSpriteProps) {
  const creature = creatureOverride ?? getCreatureById(creatureId);
  if (!creature) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center rounded-lg bg-slate-800/80 text-xs text-slate-400 ${className}`}
      >
        ?
      </div>
    );
  }

  const stageSpriteSrc = creature.stageSprites?.[stage];
  const isAnimatedImage =
    Boolean(stageSpriteSrc) ||
    creature.visualType === "animated" ||
    /\.(gif|webp)(\?.*)?$/i.test(creature.spriteSheet);

  const anim =
    creature.animations[state] ??
    creature.animations.idle ?? {
      row: 0,
      frames: 1,
      fps: 2,
    };

  const frames = stageSpriteSrc ? 1 : Math.max(1, anim.frames);
  const fps = Math.max(1, anim.fps);
  const duration = frames / fps;

  // Khi dùng stageSprites (chuẩn LG-014 96x96), tỷ lệ tiến hóa đã bake sẵn theo silhouette thật
  const stageScale = stageSpriteSrc ? 1 : stage === 3 ? 1.09 : stage === 2 ? 1.04 : 1;
  const rarityHex = RARITY_META[creature.rarity].hex;

  const stateClass =
    state === "attack"
      ? attackDirection === "left"
        ? "animate-sprite-attack-left"
        : "animate-sprite-attack"
      : state === "hit"
        ? "animate-sprite-hit"
        : stageSpriteSrc || (!isAnimatedImage && frames === 1)
          ? "animate-sprite-bob"
          : "";

  const visualFilter = silhouette
    ? "brightness(0) opacity(0.3)"
    : stage === 3
      ? `drop-shadow(0 0 8px ${rarityHex}99)`
      : stage === 2
        ? `drop-shadow(0 0 4px ${rarityHex}66)`
        : undefined;

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none ${stateClass} ${className}`}
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ transform: `scale(${stageScale})` }}
      >
        {isAnimatedImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={stageSpriteSrc ?? creature.spriteSheet}
            alt={silhouette ? "Chiến thú chưa sở hữu" : creature.name}
            draggable={false}
            className="pixelated h-full w-full object-contain shrink-0"
            style={{
              transform: flipX ? "scaleX(-1)" : undefined,
              filter: visualFilter,
            }}
          />
        ) : (
          <div
            role="img"
            aria-label={silhouette ? "Chiến thú chưa sở hữu" : creature.name}
            className="pixelated shrink-0"
            style={
              {
                width: size,
                height: size,
                backgroundImage: `url(${creature.spriteSheet})`,
                backgroundRepeat: "no-repeat",
                // Pixel-exact: N * size để steps(N, end) nhảy đều qua tất cả N frame
                backgroundSize: `${frames * size}px auto`,
                backgroundPositionY: `-${anim.row * size}px`,
                backgroundPositionX: "0px",
                "--sprite-end": `-${frames * size}px`,
                transform: flipX ? "scaleX(-1)" : undefined,
                filter: visualFilter,
                animation:
                  frames > 1
                    ? `sprite-steps ${duration}s steps(${frames}, end) infinite`
                    : undefined,
              } as React.CSSProperties
            }
          />
        )}
      </div>
    </div>
  );
}
