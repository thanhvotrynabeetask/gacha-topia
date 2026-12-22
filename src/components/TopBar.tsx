"use client";

import React from "react";
import {
  PxCoins,
  PxGear,
  PxGift,
  PxVolumeOff,
  PxVolumeOn,
} from "@/components/PixelIcons";

interface TopBarProps {
  coins: number;
  dailyAvailable: boolean;
  sfxEnabled: boolean;
  onOpenDaily: () => void;
  onToggleSfx: () => void;
  onOpenSettings: () => void;
}

export function TopBar({
  coins,
  dailyAvailable,
  sfxEnabled,
  onOpenDaily,
  onToggleSfx,
  onOpenSettings,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 px-2 pt-2 sm:px-6 lg:px-8">
      <div className="pixel-panel-wood mx-auto flex w-full max-w-[1680px] items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:px-5 sm:py-2.5">
        {/* Brand Emblem */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-[3px] border-[#180e16] bg-gradient-to-b from-[#fde047] via-[#f59e0b] to-[#b45309] shadow-[inset_0_2px_0_rgba(255,255,255,0.55),0_3px_0_#180e16]">
            {/* Tiny pixel gem crest */}
            <span className="font-pixel-en text-sm text-[#261405] drop-shadow-[0_1px_0_rgba(255,255,255,0.45)]">
              G
            </span>
          </div>
          <div className="min-w-0">
            <h1 className="truncate font-pixel-en text-xs leading-tight text-[#fef3c7] drop-shadow-[0_2px_0_#180e16] sm:text-sm">
              GACHA <span className="text-[#fbbf24]">TOPIA</span>
            </h1>
            <p className="hidden font-display text-xs font-semibold leading-tight text-[#e5cba8] sm:block">
              Chiến Thú Pixel • Ngũ Hành Match-3
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Coin Pouch */}
          <div
            className="flex items-center gap-1.5 rounded-xl border-[3px] border-[#180e16] bg-[#1e1320] px-2.5 py-1.5 shadow-[inset_0_2px_0_rgba(0,0,0,0.5),0_2px_0_rgba(255,220,160,0.12)] sm:px-3.5"
            title="Ví Xu hiện tại"
          >
            <PxCoins className="h-4 w-4 shrink-0 text-[#fbbf24] sm:h-5 sm:w-5" />
            <span className="font-num text-sm font-extrabold tracking-wide text-[#fde68a] sm:text-base">
              {coins.toLocaleString("vi-VN")}
            </span>
          </div>

          {/* Single Unified Daily Check-in Button */}
          <button
            type="button"
            onClick={onOpenDaily}
            className={`btn-pixel relative px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-[13px] ${
              dailyAvailable ? "btn-pixel-emerald" : "btn-pixel-wood"
            }`}
            title="Điểm danh nhận xu mỗi ngày"
          >
            <PxGift className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Điểm danh</span>
            {dailyAvailable && (
              <span
                aria-label="Có quà điểm danh chưa nhận"
                className="animate-dot-ping absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#180e16] bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.85)]"
              />
            )}
          </button>

          {/* ZzFX Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSfx}
            className={`btn-pixel h-9 w-9 !p-0 sm:h-10 sm:w-10 ${
              sfxEnabled ? "btn-pixel-sky" : "btn-pixel-wood opacity-80"
            }`}
            title={sfxEnabled ? "Tắt âm thanh ZzFX" : "Bật âm thanh ZzFX"}
            aria-label={sfxEnabled ? "Tắt âm thanh" : "Bật âm thanh"}
          >
            {sfxEnabled ? (
              <PxVolumeOn className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <PxVolumeOff className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </button>

          {/* Settings Gear (hides Dev Mode, Admin & Reset) */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="btn-pixel btn-pixel-wood h-9 w-9 !p-0 sm:h-10 sm:w-10"
            title="Cài đặt, Dev Mode & Reset"
            aria-label="Mở cài đặt"
          >
            <PxGear className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
