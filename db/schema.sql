-- =============================================================================
-- Schema SQL tham khảo cho Neon Postgres (Vercel Integration)
-- Dùng khi nâng cấp từ LocalStorageSaveRepository -> PostgresSaveRepository
-- =============================================================================

-- 1. Tài khoản người chơi (tích hợp Auth.js / Clerk / Supabase Auth sau này)
CREATE TABLE IF NOT EXISTS users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           TEXT UNIQUE NOT NULL,
  display_name    TEXT NOT NULL DEFAULT 'Nhà Huấn Luyện',
  avatar_url      TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tiến độ chung, Xu, bảo hiểm Pity, Daily streak & ải đã vượt
CREATE TABLE IF NOT EXISTS player_progress (
  user_id             UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  schema_version      INT NOT NULL DEFAULT 1,
  coins               INT NOT NULL DEFAULT 500 CHECK (coins >= 0),
  pity_standard_b     INT NOT NULL DEFAULT 0,
  pity_standard_s     INT NOT NULL DEFAULT 0,
  pity_standard_total INT NOT NULL DEFAULT 0,
  pity_premium_b      INT NOT NULL DEFAULT 0,
  pity_premium_s      INT NOT NULL DEFAULT 0,
  pity_premium_total  INT NOT NULL DEFAULT 0,
  cleared_stages      INT[] NOT NULL DEFAULT '{}',
  daily_last_claim    DATE,
  daily_streak        INT NOT NULL DEFAULT 0 CHECK (daily_streak BETWEEN 0 AND 7),
  sfx_enabled         BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Chiến thú đang sở hữu (nguồn duy nhất từ Gacha)
CREATE TABLE IF NOT EXISTS player_creatures (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  creature_id   TEXT NOT NULL,
  stage         INT NOT NULL DEFAULT 1 CHECK (stage BETWEEN 1 AND 3),
  shards        INT NOT NULL DEFAULT 0 CHECK (shards >= 0),
  obtained_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, creature_id)
);

CREATE INDEX IF NOT EXISTS idx_player_creatures_user
  ON player_creatures (user_id);

-- 4. Đội hình ra trận & đội hình phòng thủ (phục vụ Async PvP sau này)
CREATE TABLE IF NOT EXISTS player_teams (
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  team_type     TEXT NOT NULL CHECK (team_type IN ('active', 'defense')),
  slot_1        TEXT, -- creature_id
  slot_2        TEXT, -- creature_id
  slot_3        TEXT, -- creature_id
  total_cost    INT NOT NULL DEFAULT 0,
  power_rating  INT NOT NULL DEFAULT 0,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, team_type)
);

-- 5. Lịch sử quay Gacha (phục vụ audit, thống kê & bảo hiểm minh bạch)
CREATE TABLE IF NOT EXISTS gacha_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  banner_id       TEXT NOT NULL CHECK (banner_id IN ('standard', 'premium')),
  creature_id     TEXT NOT NULL,
  rarity          TEXT NOT NULL CHECK (rarity IN ('C', 'B', 'A', 'S')),
  is_new          BOOLEAN NOT NULL DEFAULT FALSE,
  shards_gained   INT NOT NULL DEFAULT 0,
  coins_refunded  INT NOT NULL DEFAULT 0,
  was_pity_b      BOOLEAN NOT NULL DEFAULT FALSE,
  was_pity_s      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gacha_logs_user_time
  ON gacha_logs (user_id, created_at DESC);

-- =============================================================================
-- GHI CHÚ HƯỚNG CHUYỂN ĐỔI LÊN NEON POSTGRES (VERCEL)
-- =============================================================================
-- 1. Cài `@neondatabase/serverless` và kết nối Neon integration trên Vercel
--    để tự tạo biến môi trường `DATABASE_URL`.
-- 2. Chạy file `db/schema.sql` trên Neon SQL Editor.
-- 3. Tạo Route Handlers: `GET/PUT /api/save`, `POST /api/gacha/pull`,
--    `POST /api/stages/clear` để xác thực server-side (tránh gian lận xu/tỷ lệ).
-- 4. Triển khai `PostgresSaveRepository` implement interface `SaveRepository`
--    trong `src/repositories/SaveRepository.ts`.
-- 5. Đổi factory `createSaveRepository()` trong `src/repositories/index.ts`.
--    Toàn bộ component UI không cần sửa logic game!
