"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  PxBookOpen,
  PxSparkles,
  PxSword,
} from "@/components/PixelIcons";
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
import { SettingsModal } from "@/components/SettingsModal";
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
  const [settingsOpen, setSettingsOpen] = useState(false);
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
    notify(nextEnabled ? "Đã bật âm thanh ZzFX." : "Đã tắt âm thanh.", "info");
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
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="pixel-panel-wood flex flex-col items-center gap-3 rounded-2xl px-8 py-6 text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#6e482e] border-t-[#fbbf24]" />
          <p className="font-display text-base font-bold text-[#fef3c7]">
            Đang mở cổng Gacha Topia...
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
    { id: "gacha", label: "Máy Gacha", icon: <PxSparkles className="h-4 w-4 sm:h-5 sm:w-5" /> },
    {
      id: "bestiary",
      label: "Bộ Sưu Tập",
      icon: <PxBookOpen className="h-4 w-4 sm:h-5 sm:w-5" />,
      badge: evolvableCount > 0 ? evolvableCount : undefined,
    },
    { id: "puzzle", label: "Ải Puzzle", icon: <PxSword className="h-4 w-4 sm:h-5 sm:w-5" /> },
  ];

  const switchTab = (id: ActiveTab) => {
    if (id !== activeTab) sfx.playTabSwitch();
    setActiveTab(id);
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col pb-28 sm:pb-4">
      <TopBar
        coins={save.coins}
        dailyAvailable={dailyReady}
        sfxEnabled={save.settings.sfxEnabled}
        onOpenDaily={() => {
          sfx.playClick();
          setDailyOpen(true);
        }}
        onToggleSfx={handleToggleSfx}
        onOpenSettings={() => {
          sfx.playClick();
          setSettingsOpen(true);
        }}
      />

      {/* Desktop RPG Wooden Tab Plaques */}
      <nav className="mx-auto mt-3 hidden w-full max-w-[1680px] px-3 sm:block sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-3">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`tab-plaque relative flex items-center justify-center gap-2.5 px-4 py-2.5 text-[15px] ${
                  active ? "tab-plaque-active" : "tab-plaque-idle"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    title={`${tab.badge} chiến thú đủ mảnh tiến hóa!`}
                    className="animate-evo-pulse inline-flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#180e16] bg-emerald-400 px-1.5 font-num text-[11px] font-extrabold text-[#05251a] shadow-sm"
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
      <main className="mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-2.5 py-3 sm:px-6 sm:py-4 lg:px-8">
        {activeTab === "gacha" && (
          <GachaTab
            save={save}
            onUpdateSave={updateSave}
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
            onGoToBestiary={() => switchTab("bestiary")}
            onNotify={notify}
          />
        )}
      </main>

      {/* Mobile Bottom Wooden Dock */}
      <nav className="fixed inset-x-0 bottom-0 z-40 px-2 pb-[calc(env(safe-area-inset-bottom)+0.45rem)] pt-1 sm:hidden">
        <div className="pixel-panel-wood grid grid-cols-3 gap-1.5 rounded-2xl p-1.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-label={tab.label}
                onClick={() => switchTab(tab.id)}
                className={`tab-plaque relative flex flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] ${
                  active ? "tab-plaque-active !translate-y-0" : "tab-plaque-idle"
                }`}
              >
                {tab.badge && (
                  <span
                    aria-label={`${tab.badge} chiến thú đủ mảnh tiến hóa`}
                    className="animate-evo-pulse absolute right-2 top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-[#180e16] bg-emerald-400 px-1 font-num text-[9px] font-extrabold text-[#05251a]"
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
      />

      {/* Settings Modal (Dev Mode & Reset hidden here) */}
      <SettingsModal
        open={settingsOpen}
        sfxEnabled={save.settings.sfxEnabled}
        onClose={() => setSettingsOpen(false)}
        onToggleSfx={handleToggleSfx}
        onDevAddCoins={handleDevAddCoins}
        onReset={handleReset}
      />

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl border-[3px] border-[#180e16] px-4 py-2.5 font-display text-sm font-bold shadow-[0_4px_0_#180e16] animate-pop-in sm:bottom-6 ${
            toast.tone === "success"
              ? "bg-emerald-400 text-[#05251a]"
              : toast.tone === "warn"
                ? "bg-amber-400 text-[#261405]"
                : "bg-sky-300 text-[#082032]"
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
