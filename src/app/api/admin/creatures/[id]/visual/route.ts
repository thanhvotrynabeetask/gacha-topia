import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import type { VisualType } from "@/types/game";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  SPRITES_DIR,
  ensureSpritesDir,
  isLocalFilesystemWritable,
  readCreaturesFile,
  writeCreaturesFile,
} from "@/lib/serverCreatures";

export const dynamic = "force-dynamic";

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

const EXT_BY_MIME: Record<string, ".png" | ".gif" | ".webp"> = {
  "image/png": ".png",
  "image/gif": ".gif",
  "image/webp": ".webp",
};

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Chưa đăng nhập Admin." }, { status: 401 });
  }

  if (!isLocalFilesystemWritable()) {
    return NextResponse.json(
      {
        error:
          "Vercel production là read-only. Hãy cấu hình Cloudflare R2 / Vercel Blob (xem docs/ADMIN_VISUAL_GUIDE.md).",
      },
      { status: 503 }
    );
  }

  const { id } = await context.params;
  const list = await readCreaturesFile();
  const idx = list.findIndex((c) => c.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Không tìm thấy chiến thú." }, { status: 404 });
  }

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Thiếu file ảnh upload." }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Dung lượng file phải lớn hơn 0 và nhỏ hơn 4 MB." },
        { status: 400 }
      );
    }

    const extFromMime = EXT_BY_MIME[file.type.toLowerCase()];
    const extFromName = path.extname(file.name).toLowerCase();
    const ext =
      extFromMime ??
      (extFromName === ".png" || extFromName === ".gif" || extFromName === ".webp"
        ? extFromName
        : null);

    if (!ext) {
      return NextResponse.json(
        { error: "Chỉ hỗ trợ định dạng PNG, GIF hoặc WebP." },
        { status: 400 }
      );
    }

    const requestedMode = String(form.get("visualType") ?? "");
    const visualType: VisualType =
      requestedMode === "animated" || ext === ".gif" || ext === ".webp"
        ? "animated"
        : "spritesheet";

    const frameSize = Math.max(16, Math.min(512, Math.round(Number(form.get("frameSize")) || 64)));
    const idleFrames = Math.max(1, Math.min(64, Math.round(Number(form.get("idleFrames")) || 1)));
    const idleFps = Math.max(1, Math.min(30, Math.round(Number(form.get("idleFps")) || 4)));

    await ensureSpritesDir();
    const filename = `${id}${ext}`;
    const targetPath = path.join(SPRITES_DIR, filename);
    if (!targetPath.startsWith(SPRITES_DIR)) {
      return NextResponse.json({ error: "Đường dẫn file không hợp lệ." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(targetPath, buffer);

    const version = Date.now();
    // Dùng /api/sprites/ để hiển thị ngay lập tức trong cả `next dev` lẫn `next start`
    const spriteUrl = `/api/sprites/${filename}?v=${version}`;

    const current = list[idx];
    const updated = {
      ...current,
      visualType,
      frameSize,
      spriteSheet: spriteUrl,
      animations: {
        ...current.animations,
        idle: {
          row: 0,
          frames: visualType === "animated" ? 1 : idleFrames,
          fps: visualType === "animated" ? 1 : idleFps,
        },
        attack: {
          row: 0,
          frames: visualType === "animated" ? 1 : idleFrames,
          fps: visualType === "animated" ? 1 : Math.min(30, idleFps * 2),
        },
        hit: {
          row: 0,
          frames: visualType === "animated" ? 1 : idleFrames,
          fps: visualType === "animated" ? 1 : Math.max(1, Math.round(idleFps * 1.5)),
        },
      },
    };

    list[idx] = updated;
    await writeCreaturesFile(list);

    return NextResponse.json({
      creature: updated,
      creatures: list,
      savedFile: `public/sprites/${filename}`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Lỗi khi lưu file visual." },
      { status: 500 }
    );
  }
}
