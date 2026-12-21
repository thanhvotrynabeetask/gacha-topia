import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isAdminAuthenticated,
  isUsingDefaultPin,
  verifyAdminPin,
} from "@/lib/adminAuth";
import { isLocalFilesystemWritable } from "@/lib/serverCreatures";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    isDefaultPin: isUsingDefaultPin(),
    writable: isLocalFilesystemWritable(),
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { pin?: string };
    const pin = typeof body?.pin === "string" ? body.pin : "";
    if (!verifyAdminPin(pin)) {
      return NextResponse.json(
        { error: "Mã PIN không chính xác." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    const res = NextResponse.json({
      authenticated: true,
      isDefaultPin: isUsingDefaultPin(),
      writable: isLocalFilesystemWritable(),
    });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production" && process.env.VERCEL === "1",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Dữ liệu đăng nhập không hợp lệ." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
