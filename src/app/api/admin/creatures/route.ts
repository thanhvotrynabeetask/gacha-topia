import { NextResponse } from "next/server";
import type { CreatureDef, VisualType } from "@/types/game";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readCreaturesFile, writeCreaturesFile } from "@/lib/serverCreatures";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Chưa đăng nhập Admin." }, { status: 401 });
  }
  const creatures = await readCreaturesFile();
  return NextResponse.json(
    { creatures },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}

interface PatchPayload {
  id: string;
  active?: boolean;
  visualType?: VisualType;
  frameSize?: number;
  idleFrames?: number;
  idleFps?: number;
  attackFrames?: number;
  attackFps?: number;
  spriteSheet?: string;
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Chưa đăng nhập Admin." }, { status: 401 });
  }

  try {
    const body = (await req.json()) as PatchPayload;
    if (!body?.id || typeof body.id !== "string") {
      return NextResponse.json({ error: "Thiếu id chiến thú." }, { status: 400 });
    }

    const list = await readCreaturesFile();
    const idx = list.findIndex((c) => c.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Không tìm thấy chiến thú." }, { status: 404 });
    }

    const current = list[idx];
    const next: CreatureDef = {
      ...current,
      active: typeof body.active === "boolean" ? body.active : current.active !== false,
      visualType:
        body.visualType === "spritesheet" || body.visualType === "animated"
          ? body.visualType
          : current.visualType,
      frameSize:
        typeof body.frameSize === "number" && body.frameSize >= 16 && body.frameSize <= 512
          ? Math.round(body.frameSize)
          : current.frameSize,
      spriteSheet:
        typeof body.spriteSheet === "string" && body.spriteSheet.trim().length > 0
          ? body.spriteSheet.trim()
          : current.spriteSheet,
      animations: {
        ...current.animations,
        idle: {
          ...current.animations.idle,
          frames:
            typeof body.idleFrames === "number" && body.idleFrames >= 1 && body.idleFrames <= 64
              ? Math.round(body.idleFrames)
              : current.animations.idle.frames,
          fps:
            typeof body.idleFps === "number" && body.idleFps >= 1 && body.idleFps <= 30
              ? Math.round(body.idleFps)
              : current.animations.idle.fps,
        },
        attack: {
          ...current.animations.attack,
          frames:
            typeof body.attackFrames === "number" && body.attackFrames >= 1 && body.attackFrames <= 64
              ? Math.round(body.attackFrames)
              : current.animations.attack.frames,
          fps:
            typeof body.attackFps === "number" && body.attackFps >= 1 && body.attackFps <= 30
              ? Math.round(body.attackFps)
              : current.animations.attack.fps,
        },
      },
    };

    list[idx] = next;
    await writeCreaturesFile(list);
    return NextResponse.json({ creature: next, creatures: list });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Không thể cập nhật chiến thú." },
      { status: 500 }
    );
  }
}
