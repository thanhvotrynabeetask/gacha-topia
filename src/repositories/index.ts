import type { SaveRepository } from "@/repositories/SaveRepository";
import { LocalStorageSaveRepository } from "@/repositories/LocalStorageSaveRepository";

let singletonRepo: SaveRepository | null = null;

/**
 * Factory trả về repository đang sử dụng.
 * Sau này chỉ cần kiểm tra env/session tại đây để chuyển sang PostgresSaveRepository.
 */
export function getSaveRepository(): SaveRepository {
  if (!singletonRepo) {
    singletonRepo = new LocalStorageSaveRepository();
  }
  return singletonRepo;
}

export type { SaveRepository };
