import type { PlayerSaveState } from "@/types/game";

/**
 * Interface tách lớp lưu trữ (Storage Adapter Pattern).
 *
 * Hiện tại sử dụng LocalStorageSaveRepository cho môi trường local.
 * Khi triển khai Vercel + Neon Postgres, tạo PostgresSaveRepository
 * implement interface này rồi đổi factory trong `src/repositories/index.ts`.
 */
export interface SaveRepository {
  load(): Promise<PlayerSaveState>;
  save(state: PlayerSaveState): Promise<void>;
  reset(): Promise<PlayerSaveState>;
}
