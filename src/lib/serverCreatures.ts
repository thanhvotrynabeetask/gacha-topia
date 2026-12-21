import fs from "node:fs/promises";
import path from "node:path";
import type { CreatureDef } from "@/types/game";

export const CREATURES_JSON_PATH = path.resolve(
  process.cwd(),
  "src",
  "data",
  "creatures.json"
);

export const SPRITES_DIR = path.resolve(process.cwd(), "public", "sprites");

/**
 * Kiểm tra môi trường có thể ghi file trực tiếp hay không.
 * Vercel Serverless (production) là read-only — cần đổi sang R2/Blob khi mở public.
 */
export function isLocalFilesystemWritable(): boolean {
  return process.env.VERCEL !== "1";
}

export async function readCreaturesFile(): Promise<CreatureDef[]> {
  const raw = await fs.readFile(CREATURES_JSON_PATH, "utf8");
  const parsed = JSON.parse(raw) as CreatureDef[];
  return parsed.map((c) => ({
    ...c,
    active: c.active !== false,
    visualType:
      c.visualType ??
      (/\.(gif|webp)(\?.*)?$/i.test(c.spriteSheet) ? "animated" : "spritesheet"),
  }));
}

export async function writeCreaturesFile(list: CreatureDef[]): Promise<void> {
  if (!isLocalFilesystemWritable()) {
    throw new Error(
      "Môi trường Vercel production không cho ghi trực tiếp vào src/data/creatures.json. Hãy chuyển sang DB/Object Storage (xem docs/ADMIN_VISUAL_GUIDE.md)."
    );
  }
  await fs.writeFile(CREATURES_JSON_PATH, `${JSON.stringify(list, null, 2)}\n`, "utf8");
}

export async function ensureSpritesDir(): Promise<void> {
  await fs.mkdir(SPRITES_DIR, { recursive: true });
}

export function isSafeSpriteFilename(filename: string): boolean {
  return /^[a-z0-9_-]+\.(png|gif|webp)$/i.test(filename);
}
