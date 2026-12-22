"use client";

import React, { useEffect } from "react";
import {
  PxCheck,
  PxClose,
  PxCoins,
  PxGift,
  PxSparkles,
} from "@/components/PixelIcons";
import type { PlayerSaveState } from "@/types/game";
import { DAILY_REWARDS, getNextDailyReward, isDailyAvailable } from "@/lib/gameData";

interface DailyModalProps {
  open: boolean;
  save: PlayerSaveState;
  onClose: () => void;
  onClaimDaily: () => void;
}

export function DailyModal({
  open,
  save,
  onClose,
  onClaimDaily,
}: DailyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const canClaim = isDailyAvailable(save);
  const next = getNextDailyReward(save);
  const claimedCount = save.daily.streak;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0814]/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="pixel-panel-wood relative w-full max-w-xl rounded-2xl p-5 animate-pop-in"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[3px] border-[#180e16] bg-gradient-to-b from-emerald-300 to-emerald-600 text-[#05251a] shadow-[0_3px_0_#180e16]">
              <PxGift className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-extrabold leading-tight text-[#fef3c7]">
                Điểm Danh 7 Ngày
              </h2>
              <p className="text-xs text-[#e0c8a8]">
                Chuỗi hiện tại:{" "}
                <strong className="font-num text-emerald-300">{claimedCount} / 7 ngày</strong> •
                Nhận Xu miễn phí mỗi ngày để quay Gacha
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-pixel btn-pixel-wood h-9 w-9 shrink-0 !p-0"
            aria-label="Đóng"
          >
            <PxClose className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 sm:gap-2">
          {DAILY_REWARDS.map((amount, idx) => {
            const dayNum = idx + 1;
            const isClaimed =
              dayNum <= claimedCount && (!canClaim || claimedCount < 7);
            const isTodayTarget = canClaim && dayNum === next.dayIndex;
            const isBig = dayNum === 7;

            return (
              <div
                key={dayNum}
                className={`relative flex flex-col items-center justify-center rounded-xl border-[3px] border-[#180e16] p-2 text-center shadow-[0_3px_0_#180e16] ${
                  isBig ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isTodayTarget
                    ? "bg-gradient-to-b from-amber-300 to-amber-500 text-[#261405] animate-legendary-glow"
                    : isClaimed
                      ? "bg-[#1f3b2e] text-emerald-200"
                      : "bg-[#2a1c2e] text-[#d6be9c]"
                }`}
              >
                <span className="font-display text-[11px] font-bold uppercase leading-none">
                  Ngày {dayNum}
                </span>
                <div
                  className={`my-1.5 flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#180e16] ${
                    isTodayTarget
                      ? "bg-[#261405]/90 text-amber-300"
                      : isClaimed
                        ? "bg-emerald-500 text-[#05251a]"
                        : "bg-[#1b121e] text-amber-300"
                  }`}
                >
                  {isClaimed ? (
                    <PxCheck className="h-4 w-4" />
                  ) : (
                    <PxCoins className="h-4 w-4" />
                  )}
                </div>
                <span
                  className={`font-num text-xs font-extrabold ${
                    isTodayTarget ? "text-[#261405]" : "text-[#fde68a]"
                  }`}
                >
                  +{amount}
                </span>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!canClaim}
          onClick={onClaimDaily}
          className={`btn-pixel mt-5 w-full px-4 py-3 text-sm ${
            canClaim ? "btn-pixel-emerald" : "btn-pixel-wood"
          }`}
        >
          <PxSparkles className="h-4 w-4" />
          <span className="font-num">
            {canClaim ? `Nhận +${next.coins} Xu Hôm Nay` : "Hôm nay bạn đã điểm danh"}
          </span>
        </button>

        <p className="mt-3 text-center text-[11px] text-[#c7ae90]">
          Dữ liệu lưu cục bộ trên trình duyệt của bạn.
        </p>
      </div>
    </div>
  );
}
