import { NextResponse } from "next/server";
import { readCreaturesFile } from "@/lib/serverCreatures";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const creatures = await readCreaturesFile();
    return NextResponse.json(
      { creatures },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Không thể đọc dữ liệu chiến thú" },
      { status: 500 }
    );
  }
}
