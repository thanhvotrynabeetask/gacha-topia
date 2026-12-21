declare module "pixelfx" {
  export interface PixelFrame {
    w: number;
    h: number;
    ox: number;
    oy: number;
    color: Uint32Array;
    light: Uint32Array;
  }

  export interface FxMeta {
    name?: string;
    category?: string;
    loop?: boolean;
    duration?: number;
    w?: number;
    h?: number;
    ox?: number;
    oy?: number;
    options?: Record<string, unknown>;
    actor?: number | boolean;
  }

  export interface FxModule {
    meta?: FxMeta;
    draw?: (painter: unknown, t: number, opts: Record<string, unknown>) => void;
    drawBack?: (painter: unknown, t: number, opts: Record<string, unknown>) => void;
    create?: (opts: Record<string, unknown>) => {
      update?: (dt: number, opts: Record<string, unknown>) => void;
      draw: (painter: unknown, t: number, opts: Record<string, unknown>) => void;
      drawBack?: (painter: unknown, t: number, opts: Record<string, unknown>) => void;
    };
  }

  export interface FxInstance {
    meta: FxMeta;
    options: Record<string, unknown>;
    readonly t: number;
    update(dt: number): void;
    draw(frame: PixelFrame, layer?: "back" | "front"): void;
    stop(): void;
    done(): boolean;
  }

  export interface CreateFxOptions {
    x?: number;
    y?: number;
    flip?: boolean;
    angle?: number;
    seed?: number;
    palette?: string[];
    light?: number;
    [key: string]: unknown;
  }

  export function createFrame(w: number, h: number, ox?: number, oy?: number): PixelFrame;
  export function clearFrame(frame: PixelFrame): PixelFrame;
  export function createFx(mod: FxModule, opts?: CreateFxOptions): FxInstance;
  export function composite(
    frame: PixelFrame,
    out: Uint8ClampedArray,
    bg?: number | Uint32Array | null,
    lightK?: number
  ): Uint8ClampedArray;

  export const PAL: Record<string, string[]>;
}

declare module "pixelfx/fx/*" {
  import type { FxModule } from "pixelfx";
  export const meta: FxModule["meta"];
  export const draw: FxModule["draw"];
  export const drawBack: FxModule["drawBack"];
  export const create: FxModule["create"];
}
