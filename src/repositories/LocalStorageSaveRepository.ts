import type { PlayerSaveState } from "@/types/game";
import type { SaveRepository } from "@/repositories/SaveRepository";
import { createDefaultSaveState, migrateSaveState } from "@/lib/gameData";

const STORAGE_KEY = "gacha_topia_save_v1";

export class LocalStorageSaveRepository implements SaveRepository {
  async load(): Promise<PlayerSaveState> {
    if (typeof window === "undefined") {
      return createDefaultSaveState();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createDefaultSaveState();
        await this.save(fresh);
        return fresh;
      }
      const parsed: unknown = JSON.parse(raw);
      const migrated = migrateSaveState(parsed);
      return migrated;
    } catch {
      const fresh = createDefaultSaveState();
      await this.save(fresh);
      return fresh;
    }
  }

  async save(state: PlayerSaveState): Promise<void> {
    if (typeof window === "undefined") return;
    try {
      const next: PlayerSaveState = {
        ...state,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Bỏ qua lỗi quota / private mode
    }
  }

  async reset(): Promise<PlayerSaveState> {
    const fresh = createDefaultSaveState();
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    await this.save(fresh);
    return fresh;
  }
}
