"use client";

import React from "react";
import Link from "next/link";
import { Coins, Gift, RotateCcw, Settings2, Volume2, VolumeX } from "lucide-react";

interface TopBarProps {
  coins: number;
  dailyAvailable: boolean;
  sfxEnabled: boolean;
  onOpenDaily: () => void;
  onToggleSfx: () => void;
  onReset: () => void;
}

export function TopBar({
  coins,
  dailyAvailable,
  sfxEnabled,
  onOpenDaily,
  onToggleSfx,
  onReset,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#090f22]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-yellow-400/60 bg-gradient-to-br from-yellow-400/25 via-orange-500/20 to-slate-900 shadow-[0_0_14px_rgba(250,204,21,0.3)]">
            <span className="font-mono text-base font-extrabold text-yellow-300">G</span>
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-extrabold tracking-wide text-white sm:text-base">
              GACHA <span className="text-yellow-400">TOPIA</span>
            </h1>
            <p className="hidden text-[11px] font-medium text-slate-400 sm:block">
              Chiến Thú Pixel • Match-3 Ngũ Hành
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Coins */}
          <div
            className="flex items-center gap-1.5 rounded-lg border border-yellow-400/40 bg-slate-900/90 px-2.5 py-1.5 shadow-inner sm:px-3"
            title="Ví Xu hiện tại"
          >
            <Coins className="h-4 w-4 text-yellow-400 shrink-0" />
            <span className="font-mono text-sm font-extrabold text-yellow-300 tabular-nums">
              {coins.toLocaleString("vi-VN")}
            </span>
          </div>

          {/* Daily */}
          <button
            type="button"
            onClick={onOpenDaily}
            className={`relative flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition active:scale-95 sm:px-3 ${
              dailyAvailable
                ? "border-emerald-400/80 bg-emerald-500/20 text-emerald-200 shadow-[0_0_12px_rgba(74,222,128,0.3)] hover:bg-emerald-500/30"
                : "border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700/80"
            }`}
            title="Điểm danh nhận xu mỗi ngày"
          >
            <Gift className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Điểm danh</span>
            {dailyAvailable && (
              <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
            )}
          </button>

          {/* SFX Toggle */}
          <button
            type="button"
            onClick={onToggleSfx}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition active:scale-95 sm:h-9 sm:w-9 ${
              sfxEnabled
                ? "border-sky-400/60 bg-sky-500/15 text-sky-300 hover:bg-sky-500/25"
                : "border-slate-700 bg-slate-800/80 text-slate-500 hover:bg-slate-700/80"
            }`}
            title={sfxEnabled ? "Tắt âm thanh 8-bit" : "Bật âm thanh 8-bit"}
            aria-label={sfxEnabled ? "Tắt âm thanh" : "Bật âm thanh"}
          >
            {sfxEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {/* Admin Visual Manager link */}
          <Link
            href="/admin"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/40 bg-purple-500/10 text-purple-300 transition hover:bg-purple-500/25 active:scale-95 sm:h-9 sm:w-9"
            title="Trang Admin quản lý visual & active chiến thú"
            aria-label="Trang Admin"
          >
            <Settings2 className="h-4 w-4" />
          </Link>

          {/* Reset test data */}
          <button
            type="button"
            onClick={onReset}
            className="flex h-8 items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/20 active:scale-95 sm:h-9 sm:px-2.5"
            title="Xóa dữ liệu local & tạo lại quà tân thủ"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden md:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
}
