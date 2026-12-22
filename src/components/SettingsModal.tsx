"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  PxClose,
  PxCoins,
  PxGear,
  PxReload,
  PxSliders,
  PxVolumeOff,
  PxVolumeOn,
  PxWarning,
} from "@/components/PixelIcons";

interface SettingsModalProps {
  open: boolean;
  sfxEnabled: boolean;
  onClose: () => void;
  onToggleSfx: () => void;
  onDevAddCoins: () => void;
  onReset: () => void;
}

/**
 * Menu Cài Đặt — gom gọn âm thanh, link Admin và các công cụ Dev/Reset
 * để màn hình chính giữ trọn cảm giác nhập vai Fantasy Pixel.
 */
export function SettingsModal({
  open,
  sfxEnabled,
  onClose,
  onToggleSfx,
  onDevAddCoins,
  onReset,
}: SettingsModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0814]/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="pixel-panel-wood relative w-full max-w-md rounded-2xl p-5 animate-pop-in"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[3px] border-[#180e16] bg-amber-500/90 text-[#261405] shadow-[0_3px_0_#180e16]">
              <PxGear className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-extrabold leading-tight text-[#fef3c7]">
                Cài Đặt & Hệ Thống
              </h2>
              <p className="text-xs text-[#d6be9c]">
                Âm thanh retro ZzFX và công cụ nhà phát triển
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-pixel btn-pixel-wood h-9 w-9 shrink-0 !p-0"
            aria-label="Đóng cài đặt"
          >
            <PxClose className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3">
          {/* SFX Toggle Row */}
          <div className="pixel-panel-dark flex items-center justify-between gap-3 rounded-xl px-3.5 py-3">
            <div className="flex items-center gap-2.5">
              {sfxEnabled ? (
                <PxVolumeOn className="h-5 w-5 text-sky-300" />
              ) : (
                <PxVolumeOff className="h-5 w-5 text-[#9a8470]" />
              )}
              <div>
                <p className="font-display text-sm font-bold text-[#fdf4e3]">
                  Âm thanh retro (ZzFX)
                </p>
                <p className="text-[11px] text-[#bfa88f]">
                  {sfxEnabled ? "Đang bật hiệu ứng bấm, quay & chiến đấu" : "Đang tắt tiếng"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleSfx}
              className={`btn-pixel px-3 py-1.5 text-xs ${
                sfxEnabled ? "btn-pixel-sky" : "btn-pixel-wood"
              }`}
            >
              {sfxEnabled ? "BẬT" : "TẮT"}
            </button>
          </div>

          {/* Admin Visual Manager */}
          <Link
            href="/admin"
            onClick={onClose}
            className="pixel-panel-dark flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 transition hover:brightness-110"
          >
            <div className="flex items-center gap-2.5">
              <PxSliders className="h-5 w-5 text-purple-300" />
              <div>
                <p className="font-display text-sm font-bold text-[#fdf4e3]">
                  Quản lý Admin (Visual)
                </p>
                <p className="text-[11px] text-[#bfa88f]">
                  Chỉnh sprite & bật/tắt chiến thú trong pool Gacha
                </p>
              </div>
            </div>
            <span className="rounded-md border-2 border-[#180e16] bg-purple-600/80 px-2 py-0.5 font-pixel-en text-[8px] text-purple-100">
              ADMIN
            </span>
          </Link>

          {/* Hidden Dev / Debug Tools */}
          <div className="rounded-xl border-2 border-dashed border-amber-400/50 bg-[#1e1418]/85 p-3.5">
            <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <PxWarning className="h-4 w-4 shrink-0" />
              <span>Công cụ thử nghiệm (Dev Mode)</span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={onDevAddCoins}
                className="btn-pixel btn-pixel-gold px-3 py-2 text-xs"
              >
                <PxCoins className="h-4 w-4" />
                <span className="font-num">+300 Xu Test</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReset();
                }}
                className="btn-pixel btn-pixel-crimson px-3 py-2 text-xs"
              >
                <PxReload className="h-4 w-4" />
                <span>Reset Tân Thủ</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
