"use client";

import React, { useCallback, useEffect, useState } from "react";
import { BookOpen, Sparkles, Swords } from "lucide-react";
import type { PlayerSaveState } from "@/types/game";
import { getSaveRepository } from "@/repositories";
import {
  countEvolvableCreatures,
  getNextDailyReward,
  getTodayKey,
  isDailyAvailable,
  syncRuntimeCreatures,
} from "@/lib/gameData";
import { sfx } from "@/lib/sfx";
import { TopBar } from "@/components/TopBar";
import { DailyModal } from "@/components/DailyModal";
import { GachaTab } from "@/components/GachaTab";
import { BestiaryTab } from "@/components/BestiaryTab";
import { PuzzleTab } from "@/components/PuzzleTab";

type ActiveTab = "gacha" | "bestiary" | "puzzle";

interface ToastMessage {
  id: number;
  text: string;
  tone: "success" | "warn" | "info";
}

export function GachaGameApp() {
  const [save, setSave] = useState<PlayerSaveState | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("gacha");
  const [dailyOpen, setDailyOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [, setCatalogTick] = useState(0);

  const notify = useCallback((text: string, tone: "success" | "warn" | "info" = "info") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2800);
  }, []);

  useEffect(() => {
    let alive = true;
    Promise.all([
      getSaveRepository().load(),
      fetch("/api/creatures", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]).then(([loaded, liveData]) => {
      if (!alive) return;
      if (liveData?.creatures && Array.isArray(liveData.creatures)) {
        syncRuntimeCreatures(liveData.creatures);
        setCatalogTick((t) => t + 1);
      }
      setSave(loaded);
      sfx.setEnabled(loaded.settings.sfxEnabled);
    });
    return () => {
      alive = false;
    };
  }, []);

  const updateSave = useCallback((next: PlayerSaveState) => {
    setSave(next);
    void getSaveRepository().save(next);
  }, []);

  const handleToggleSfx = () => {
    if (!save) return;
    const nextEnabled = !save.settings.sfxEnabled;
    sfx.setEnabled(nextEnabled);
    if (nextEnabled) sfx.playClick();
    updateSave({
      ...save,
      settings: {
        ...save.settings,
        sfxEnabled: nextEnabled,
      },
    });
    notify(nextEnabled ? "Đã bật âm thanh 8-bit." : "Đã tắt âm thanh.", "info");
  };

  const handleClaimDaily = () => {
    if (!save || !isDailyAvailable(save)) return;
    const next = getNextDailyReward(save);
    sfx.playCoin();
    updateSave({
      ...save,
      coins: save.coins + next.coins,
      daily: {
        lastClaimDate: getTodayKey(),
        streak: next.dayIndex,
      },
    });
    notify(`Điểm danh Ngày ${next.dayIndex}: +${next.coins} Xu!`, "success");
  };

  const handleDevAddCoins = () => {
    if (!save) return;
    sfx.playCoin();
    updateSave({
      ...save,
      coins: save.coins + 300,
    });
    notify("Dev Mode: Đã cộng +300 Xu vào ví!", "success");
  };

  const handleReset = () => {
    const ok = window.confirm(
      "Xóa toàn bộ dữ liệu test ở localStorage và nhận lại quà tân thủ (500 Xu + 1 chiến thú C)?"
    );
    if (!ok) return;
    void getSaveRepository()
      .reset()
      .then((fresh) => {
        setSave(fresh);
        sfx.setEnabled(fresh.settings.sfxEnabled);
        sfx.playClick();
        setActiveTab("gacha");
        notify("Đã reset dữ liệu tân thủ!", "info");
      });
  };

  if (!save) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-yellow-400" />
          <p className="font-mono text-sm font-bold text-slate-300">
            Đang tải dữ liệu Gacha Topia...
          </p>
        </div>
      </div>
    );
  }

  const dailyReady = isDailyAvailable(save);
  const evolvableCount = countEvolvableCreatures(save);

  const tabs: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    { id: "gacha", label: "Máy Gacha", icon: <Sparkles className="h-4 w-4" /> },
    {
      id: "bestiary",
      label: "Bộ Sưu Tập",
      icon: <BookOpen className="h-4 w-4" />,
      badge: evolvableCount > 0 ? evolvableCount : undefined,
    },
    { id: "puzzle", label: "Ải Puzzle", icon: <Swords className="h-4 w-4" /> },
  ];

  return (
    <div className="flex min-h-screen flex-col pb-20 sm:pb-2">
      <TopBar
        coins={save.coins}
        dailyAvailable={dailyReady}
        sfxEnabled={save.settings.sfxEnabled}
        onOpenDaily={() => {
          sfx.playClick();
          setDailyOpen(true);
        }}
        onToggleSfx={handleToggleSfx}
        onReset={handleReset}
      />

      {/* Desktop Tabs */}
      <nav className="mx-auto mt-3 hidden w-full max-w-[1920px] px-3 sm:block sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-800 bg-[#0b1227]/90 p-1.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  sfx.playClick();
                  setActiveTab(tab.id);
                }}
                className={`relative flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition ${
                  active
                    ? "bg-gradient-to-r from-yellow-400/90 to-amber-400/90 text-slate-950 shadow-[0_0_16px_rgba(250,204,21,0.3)]"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    title={`${tab.badge} chiến thú đủ mảnh tiến hóa!`}
                    className="animate-evo-pulse inline-flex h-5 min-w-5 items-center justify-center rounded-full border border-emerald-200 bg-emerald-500 px-1.5 font-mono text-[10px] font-black text-slate-950 shadow-md"
                  >
                    ↑{tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-[1920px] flex-1 flex-col px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
        {activeTab === "gacha" && (
          <GachaTab
            save={save}
            onUpdateSave={updateSave}
            onOpenDaily={() => setDailyOpen(true)}
            onDevAddCoins={handleDevAddCoins}
            onNotify={notify}
          />
        )}
        {activeTab === "bestiary" && (
          <BestiaryTab save={save} onUpdateSave={updateSave} onNotify={notify} />
        )}
        {activeTab === "puzzle" && (
          <PuzzleTab
            save={save}
            onUpdateSave={updateSave}
            onGoToBestiary={() => setActiveTab("bestiary")}
            onNotify={notify}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800 bg-[#090f22]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 backdrop-blur-md sm:hidden">
        <div className="grid grid-cols-3 gap-1.5 pb-1.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-label={tab.label}
                onClick={() => {
                  sfx.playClick();
                  setActiveTab(tab.id);
                }}
                className={`relative flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-extrabold transition ${
                  active
                    ? "bg-yellow-400/20 text-yellow-300 border border-yellow-400/50"
                    : "text-slate-400 border border-transparent"
                }`}
              >
                {tab.badge && (
                  <span
                    aria-label={`${tab.badge} chiến thú đủ mảnh tiến hóa`}
                    className="animate-evo-pulse absolute right-3 top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full border border-emerald-100 bg-emerald-500 px-1 font-mono text-[9px] font-black text-slate-950"
                  >
                    ↑{tab.badge}
                  </span>
                )}
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Daily Modal */}
      <DailyModal
        open={dailyOpen}
        save={save}
        onClose={() => setDailyOpen(false)}
        onClaimDaily={handleClaimDaily}
        onDevAddCoins={handleDevAddCoins}
      />

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-4 py-2.5 text-xs font-extrabold shadow-2xl backdrop-blur-md animate-pop-in sm:bottom-6 ${
            toast.tone === "success"
              ? "border-emerald-400/80 bg-emerald-950/90 text-emerald-200"
              : toast.tone === "warn"
                ? "border-amber-400/80 bg-amber-950/90 text-amber-200"
                : "border-sky-400/70 bg-slate-900/95 text-sky-200"
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
