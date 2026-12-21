import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { SPRITES_DIR, isSafeSpriteFilename } from "@/lib/serverCreatures";

export const dynamic = "force-dynamic";

const MIME_MAP: Record<string, string> = {
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
};

/**
 * Phục vụ file visual trực tiếp từ `public/sprites/` (hữu ích khi Admin upload ảnh mới
 * trong cả chế độ `next dev` lẫn `next start` mà không cần restart server).
 */
export async function GET(
  _req: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!isSafeSpriteFilename(filename)) {
    return new NextResponse("Invalid filename", { status: 400 });
  }

  const filePath = path.join(SPRITES_DIR, filename);
  if (!filePath.startsWith(SPRITES_DIR)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  try {
    const data = await fs.readFile(filePath);
    const ext = path.extname(filename).toLowerCase();
    return new NextResponse(new Uint8Array(data), {
      status: 200,
      headers: {
        "Content-Type": MIME_MAP[ext] ?? "application/octet-stream",
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
