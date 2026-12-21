"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Film,
  Grid,
  ImagePlus,
  Lock,
  LogOut,
  Search,
  ShieldCheck,
} from "lucide-react";
import type { CreatureDef } from "@/types/game";
import { RARITY_META } from "@/lib/elements";
import { CreatureSprite } from "@/components/CreatureSprite";
import { ElementBadge, RarityBadge } from "@/components/Badges";
import { VisualEditorModal } from "@/components/admin/VisualEditorModal";

type StatusFilter = "all" | "active" | "inactive";

interface ToastMsg {
  text: string;
  tone: "success" | "error";
}

export function AdminClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [isDefaultPin, setIsDefaultPin] = useState(false);
  const [writable, setWritable] = useState(true);

  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [creatures, setCreatures] = useState<CreatureDef[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");
  const [editingCreature, setEditingCreature] = useState<CreatureDef | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMsg | null>(null);

  const showToast = useCallback((text: string, tone: "success" | "error") => {
    setToast({ text, tone });
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  const loadCreatures = useCallback(async () => {
    setLoadingList(true);
    try {
      const res = await fetch("/api/admin/creatures", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (res.ok && Array.isArray(data.creatures)) {
        setCreatures(data.creatures);
      }
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/auth", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        setAuthenticated(Boolean(data.authenticated));
        setIsDefaultPin(Boolean(data.isDefaultPin));
        setWritable(data.writable !== false);
        if (data.authenticated) {
          void loadCreatures();
        }
      })
      .finally(() => setAuthChecked(true));
  }, [loadCreatures]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Đăng nhập thất bại");
        return;
      }
      setAuthenticated(true);
      setIsDefaultPin(Boolean(data.isDefaultPin));
      setWritable(data.writable !== false);
      setPinInput("");
      await loadCreatures();
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setCreatures([]);
  };

  const handleToggleActive = async (creature: CreatureDef) => {
    if (!writable) {
      showToast("Vercel production là read-only. Không thể ghi trực tiếp JSON.", "error");
      return;
    }
    const nextActive = creature.active === false;
    setTogglingId(creature.id);
    try {
      const res = await fetch("/api/admin/creatures", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: creature.id, active: nextActive }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể đổi trạng thái");
      setCreatures(data.creatures);
      showToast(
        `${creature.name}: ${nextActive ? "ĐÃ BẬT (Active)" : "ĐÃ TẮT (Inactive)"}`,
        "success"
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Lỗi cập nhật", "error");
    } finally {
      setTogglingId(null);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return creatures.filter((c) => {
      const isActive = c.active !== false;
      if (statusFilter === "active" && !isActive) return false;
      if (statusFilter === "inactive" && isActive) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.id.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [creatures, search, statusFilter]);

  const activeCount = creatures.filter((c) => c.active !== false).length;

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-purple-400" />
      </div>
    );
  }

  // ==================== PIN LOGIN GATE ====================
  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-purple-400/50 bg-[#0d152b] p-6 shadow-[0_0_40px_rgba(192,132,252,0.2)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/60 bg-purple-500/20 text-purple-300">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white">Gacha Topia • Admin</h1>
              <p className="text-xs text-slate-400">Quản lý Visual & trạng thái chiến thú</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-300">
                Mã PIN Quản Trị
              </label>
              <input
                type="password"
                autoFocus
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Nhập mã PIN..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-purple-400"
              />
            </div>

            {loginError && (
              <p className="rounded-lg border border-rose-500/50 bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-200">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn || !pinInput.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 py-2.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:opacity-50"
            >
              {loggingIn ? "Đang xác thực..." : "Đăng nhập Admin"}
            </button>
          </form>

          {isDefaultPin && (
            <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-500/10 p-3 text-[11px] text-amber-200">
              <strong>Chế độ local:</strong> Chưa đặt biến <code>ADMIN_PIN</code> trong{" "}
              <code>.env.local</code>, mã mặc định là <code className="font-bold">1234</code>.
            </div>
          )}

          <div className="mt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Quay lại game
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ADMIN DASHBOARD ====================
  return (
    <div className="min-h-screen pb-12">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#090f22]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Về Game</span>
            </Link>
            <div className="min-w-0">
              <h1 className="flex items-center gap-1.5 truncate text-sm font-extrabold text-white sm:text-base">
                <ShieldCheck className="h-4 w-4 text-purple-400 shrink-0" />
                Admin Visual Chiến Thú
              </h1>
              <p className="text-[11px] text-slate-400">
                Đang bật: <strong className="text-emerald-300">{activeCount}</strong>/{creatures.length} loài •
                Hỗ trợ Sprite Sheet PNG, GIF/WebP động & Ghép Frame PNG
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleLogout()}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-5">
        {!writable && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/50 bg-amber-500/15 p-3 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <div>
              <strong>Chế độ Read-Only trên Vercel:</strong> Hệ thống file production không cho ghi trực
              tiếp. Hãy xem hướng dẫn nối Cloudflare R2 / Vercel Blob trong{" "}
              <code>docs/ADMIN_VISUAL_GUIDE.md</code>.
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-800 bg-[#0d162c] p-3">
          <div className="flex items-center gap-1.5">
            {(
              [
                ["all", `Tất cả (${creatures.length})`],
                ["active", `Đang bật (${activeCount})`],
                ["inactive", `Đang tắt (${creatures.length - activeCount})`],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                  statusFilter === val
                    ? "border-purple-400 bg-purple-500/20 text-purple-200"
                    : "border-slate-700 bg-slate-900 text-slate-400 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm tên hoặc id chiến thú..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 py-1.5 pl-9 pr-3 text-xs text-white outline-none focus:border-purple-400"
            />
          </div>
        </div>

        {/* List */}
        {loadingList ? (
          <div className="py-12 text-center text-sm text-slate-400">
            Đang tải danh sách chiến thú...
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((creature) => {
              const isActive = creature.active !== false;
              const isAnim = creature.visualType === "animated";
              const rMeta = RARITY_META[creature.rarity];

              return (
                <div
                  key={creature.id}
                  className={`flex flex-col rounded-2xl border-2 p-4 transition ${
                    isActive
                      ? `${rMeta.borderClass}/80 bg-[#0d162c]`
                      : "border-slate-800 bg-slate-950/75 opacity-70"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/80">
                        <CreatureSprite
                          creatureId={creature.id}
                          creatureOverride={creature}
                          size={52}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <RarityBadge rarity={creature.rarity} size="xs" />
                          <ElementBadge element={creature.element} size="xs" showLabel={false} />
                        </div>
                        <h3 className="mt-1 truncate text-sm font-extrabold text-white">
                          {creature.name}
                        </h3>
                        <p className="font-mono text-[10px] text-slate-400">{creature.id}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={togglingId === creature.id || !writable}
                      onClick={() => void handleToggleActive(creature)}
                      className={`flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition disabled:opacity-50 ${
                        isActive
                          ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
                          : "border-slate-600 bg-slate-800 text-slate-400 hover:text-white"
                      }`}
                      title={isActive ? "Bấm để tạm tắt khỏi Gacha" : "Bấm để kích hoạt lại"}
                    >
                      {isActive ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      {isActive ? "Active" : "Inactive"}
                    </button>
                  </div>

                  {/* Metadata */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg bg-slate-950/70 px-2.5 py-1.5 font-mono text-[10px] text-slate-300">
                    <span className="inline-flex items-center gap-1 text-sky-300 font-bold">
                      {isAnim ? <Film className="h-3 w-3" /> : <Grid className="h-3 w-3" />}
                      {isAnim ? "Animated" : "Sheet PNG"}
                    </span>
                    {!isAnim && (
                      <>
                        <span>{creature.frameSize}px</span>
                        <span>{creature.animations.idle.frames} frame</span>
                        <span>{creature.animations.idle.fps} fps</span>
                      </>
                    )}
                    <span className="ml-auto truncate max-w-[130px] text-slate-500">
                      {creature.spriteSheet}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingCreature(creature)}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-purple-400/50 bg-purple-500/15 py-2 text-xs font-extrabold text-purple-200 transition hover:bg-purple-500/25"
                  >
                    <ImagePlus className="h-4 w-4" />
                    Setting / Upload Visual
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {editingCreature && (
        <VisualEditorModal
          creature={editingCreature}
          writable={writable}
          onClose={() => setEditingCreature(null)}
          onUpdated={(nextList, msg) => {
            setCreatures(nextList);
            showToast(msg, "success");
          }}
          onError={(msg) => showToast(msg, "error")}
        />
      )}

      {toast && (
        <div
          className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold shadow-2xl ${
            toast.tone === "success"
              ? "border-emerald-400/80 bg-emerald-950/95 text-emerald-200"
              : "border-rose-400/80 bg-rose-950/95 text-rose-200"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
