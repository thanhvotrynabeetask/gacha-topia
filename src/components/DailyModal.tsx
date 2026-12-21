"use client";

import React, { useEffect } from "react";
import { Check, Coins, Gift, Sparkles, X } from "lucide-react";
import type { PlayerSaveState } from "@/types/game";
import { DAILY_REWARDS, getNextDailyReward, isDailyAvailable } from "@/lib/gameData";

interface DailyModalProps {
  open: boolean;
  save: PlayerSaveState;
  onClose: () => void;
  onClaimDaily: () => void;
  onDevAddCoins: () => void;
}

export function DailyModal({
  open,
  save,
  onClose,
  onClaimDaily,
  onDevAddCoins,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl border border-emerald-400/50 bg-[#0d152b] p-5 shadow-[0_0_40px_rgba(16,185,129,0.2)] animate-pop-in">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="Đóng"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/60 bg-emerald-500/20 text-emerald-300">
            <Gift className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white">Điểm Danh 7 Ngày</h2>
            <p className="text-xs text-slate-400">
              Chuỗi hiện tại: <strong className="text-emerald-300">{claimedCount}/7 ngày</strong> •
              Nhận Xu miễn phí để quay Gacha mỗi ngày
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 sm:gap-1.5">
          {DAILY_REWARDS.map((amount, idx) => {
            const dayNum = idx + 1;
            const isClaimed =
              dayNum <= claimedCount && (!canClaim || claimedCount < 7);
            const isTodayTarget = canClaim && dayNum === next.dayIndex;
            const isBig = dayNum === 7;

            return (
              <div
                key={dayNum}
                className={`relative flex flex-col items-center justify-center rounded-xl border p-2 text-center transition ${
                  isBig ? "col-span-2 sm:col-span-1" : ""
                } ${
                  isTodayTarget
                    ? "border-yellow-400 bg-yellow-400/15 shadow-[0_0_16px_rgba(250,204,21,0.3)]"
                    : isClaimed
                      ? "border-emerald-500/50 bg-emerald-500/15 opacity-80"
                      : "border-slate-700/80 bg-slate-900/80"
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Ngày {dayNum}
                </span>
                <div className="my-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-950/70">
                  {isClaimed ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Coins className={`h-4 w-4 ${isBig || isTodayTarget ? "text-yellow-400" : "text-amber-300"}`} />
                  )}
                </div>
                <span className="font-mono text-xs font-extrabold text-yellow-300">
                  +{amount}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            disabled={!canClaim}
            onClick={onClaimDaily}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition ${
              canClaim
                ? "bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:brightness-110 active:scale-[0.98]"
                : "cursor-not-allowed border border-slate-700 bg-slate-800/80 text-slate-400"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            {canClaim ? `Nhận +${next.coins} Xu Hôm Nay` : "Hôm nay đã điểm danh"}
          </button>

          <button
            type="button"
            onClick={onDevAddCoins}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/15 px-4 py-3 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25 active:scale-[0.98]"
          >
            <Coins className="h-4 w-4 text-amber-300" />
            Test +300 Xu (Dev Mode)
          </button>
        </div>

        <p className="mt-3 text-center text-[11px] text-slate-500">
          * Giai đoạn MVP lưu local. Khi nối Neon Postgres sẽ kiểm tra thời gian server.
        </p>
      </div>
    </div>
  );
}
