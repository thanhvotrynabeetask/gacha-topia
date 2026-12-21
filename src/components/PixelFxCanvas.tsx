"use client";

import React, { useEffect, useRef } from "react";
import type { FxModule } from "pixelfx";
import { FX_LOADERS, type FxId } from "@/lib/fxMap";

const moduleCache = new Map<FxId, FxModule>();

interface PixelFxCanvasProps {
  /** ID hiệu ứng trong FX_LOADERS */
  fxId: FxId;
  /** Tăng giá trị này để kích hoạt lại one-shot FX */
  triggerKey?: number | string;
  /** Tên bảng màu trong pixelfx PAL (vd: "gold", "fire", "water", "leaf", "arcane") */
  paletteKey?: string;
  /** Kích thước canvas nội bộ (tùy chọn — mặc định tự lấy theo `meta.size` chuẩn của từng FX) */
  width?: number;
  height?: number;
  /** Tọa độ gốc hiệu ứng (tùy chọn — mặc định tự lấy theo `meta.origin` chuẩn của từng FX) */
  originX?: number;
  originY?: number;
  /** Độ rực sáng của lớp light (0..2) */
  light?: number;
  /** Tốc độ phát (1 = bình thường) */
  speed?: number;
  /** Lật ngang hiệu ứng */
  flip?: boolean;
  /** Cố tình chạy lặp lại kể cả one-shot (hiếm dùng) */
  loop?: boolean;
  className?: string;
  onComplete?: () => void;
}

/**
 * Overlay `<canvas>` chạy hiệu ứng pixel art từ thư viện `patch-gg/pixelfx` (MIT)
 * với nền trong suốt (`composite(frame, data, null)`).
 * Tự đọc `meta.size` & `meta.origin` của từng effect để KHÔNG bao giờ bị lệch/cắt khung hình.
 */
export function PixelFxCanvas({
  fxId,
  triggerKey = 0,
  paletteKey,
  width,
  height,
  originX,
  originY,
  light = 1.15,
  speed = 1,
  flip = false,
  loop = false,
  className = "",
  onComplete,
}: PixelFxCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;

    async function run() {
      try {
        const core = await import("pixelfx");
        let mod = moduleCache.get(fxId);
        if (!mod) {
          mod = (await FX_LOADERS[fxId]()) as FxModule;
          moduleCache.set(fxId, mod);
        }
        if (cancelled || !canvas || !ctx) return;

        const meta = (mod.meta ?? {}) as {
          size?: [number, number];
          origin?: [number, number];
          w?: number;
          h?: number;
          loop?: boolean;
        };

        const nativeW = Array.isArray(meta.size) ? meta.size[0] : (meta.w ?? 200);
        const nativeH = Array.isArray(meta.size) ? meta.size[1] : (meta.h ?? 150);
        const nativeOx = Array.isArray(meta.origin) ? meta.origin[0] : nativeW / 2;
        const nativeOy = Array.isArray(meta.origin) ? meta.origin[1] : nativeH * 0.72;

        // Ưu tiên kích thước/gốc gốc của từng FX để đảm bảo hiệu ứng luôn nằm trọn trong khung
        const fw = Math.max(width ?? 0, nativeW);
        const fh = Math.max(height ?? 0, nativeH);
        const padX = (fw - nativeW) / 2;
        const padY = (fh - nativeH) / 2;

        const x = originX !== undefined ? originX : nativeOx + padX;
        const y = originY !== undefined ? originY : nativeOy + padY;

        canvas.width = fw;
        canvas.height = fh;

        const palette = paletteKey ? core.PAL[paletteKey] : undefined;
        const frame = core.createFrame(fw, fh, 0, 0);
        const imgData = ctx.createImageData(fw, fh);

        let instance = core.createFx(mod, {
          x,
          y,
          flip,
          light,
          seed: typeof triggerKey === "number" ? triggerKey + 17 : 42,
          ...(palette ? { palette } : {}),
        });

        let lastTs = performance.now();

        const tick = (now: number) => {
          if (cancelled) return;
          const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
          lastTs = now;

          instance.update(rawDt * speed);
          core.clearFrame(frame);
          instance.draw(frame);
          core.composite(frame, imgData.data, null, light);
          ctx.putImageData(imgData, 0, 0);

          if (instance.done()) {
            if (loop || meta.loop) {
              instance = core.createFx(mod, {
                x,
                y,
                flip,
                light,
                seed: Math.floor(Math.random() * 9999),
                ...(palette ? { palette } : {}),
              });
              rafId = window.requestAnimationFrame(tick);
            } else {
              ctx.clearRect(0, 0, fw, fh);
              onCompleteRef.current?.();
            }
            return;
          }

          rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
      } catch (err) {
        console.warn(`[PixelFxCanvas] Không thể tải hiệu ứng "${fxId}":`, err);
        onCompleteRef.current?.();
      }
    }

    void run();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [fxId, triggerKey, paletteKey, width, height, originX, originY, light, speed, flip, loop]);

  return (
    <canvas
      ref={canvasRef}
      width={width ?? 200}
      height={height ?? 150}
      aria-hidden="true"
      className={`pointer-events-none pixelated ${className}`}
    />
  );
}
