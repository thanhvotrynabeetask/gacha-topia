# Gacha Topia — Pixel Gacha Chiến Thú + Match-3 Puzzle (MVP)

Web game **Gacha Chiến Thú Pixel** kết hợp **Match-3 Ngũ Hành** lấy cảm hứng từ Pokiwar, xây dựng bằng **Next.js (App Router) + TypeScript + Tailwind CSS**.

## 1. Tính năng MVP
- **Tab 1 — Máy Gacha & Daily:**
  - 2 máy quay (`Thường`: 100/450 Xu, pity B+ 10 / S 30 • `Cao Cấp`: 250/1125 Xu, pity B+ 10 / S 20).
  - Xử lý bảo hiểm `pityB` / `pityS` chuẩn xác từng lượt ngay trong lượt quay `x5`.
  - Quay trùng cộng `+1 Mảnh`; khi đã đạt Cấp 3 tự hoàn Xu (`C: 40`, `B: 80`, `A: 180`, `S: 400`).
  - Hiệu ứng rung lắc → bóng rơi → lóe sáng theo màu phẩm chất, modal **(i) Tỷ lệ rơi**, Điểm danh chuỗi 7 ngày (`100 → 300 Xu`), nút `Test +300 Xu (Dev Mode)`.
- **Tab 2 — Bộ Sưu Tập (Bestiary) & Đội Hình:**
  - 12 chiến thú rải đều 5 hệ Ngũ hành (`Kim`, `Mộc`, `Thủy`, `Hỏa`, `Thổ`) với tỷ lệ phẩm chất `C: 4 • B: 4 • A: 2 • S: 2`.
  - Lọc nhanh theo hệ / phẩm chất, thú chưa sở hữu hiển thị bóng đen `???`.
  - Tiến hóa 3 cấp (Cấp 1 → 2 cần 2 mảnh, Cấp 2 → 3 cần 3 mảnh), đội hình ra trận 3 slot và đội hình phòng thủ Async PvP lưu sẵn.
- **Tab 3 — Ải Puzzle (Match-3 Kiếm Xu):**
  - 8 ải tăng dần độ khó, bàn cờ `6x6` với 5 ngọc Ngũ hành + Ngọc Tim hồi máu.
  - Hỗ trợ **click 2 ô kề nhau** lẫn **kéo/vuốt** trên mobile, chống match sẵn khi khởi tạo, tự động xáo (`shuffle`) khi hết nước đi, khóa thao tác (`isBusy`) trong lúc rơi ngọc/combo/quái đánh.
  - Khắc hệ Ngũ hành (`x1.3` / `x0.8`), chuỗi combo liên hoàn, tích Mana bấm trực tiếp vào chiến thú để tung tuyệt chiêu.
- **Âm thanh 8-bit:** Tự sinh bằng Web Audio API (`src/lib/sfx.ts`), có nút bật/tắt trên Topbar.

## 2. Chạy ở máy local

```bash
npm install
npm run sprites   # (Tùy chọn) Sinh lại 12 PNG placeholder vào public/sprites/
npm run dev       # Mở http://localhost:3000
```

Kiểm tra build production:
```bash
npx tsc --noEmit
npm run build
```

## 3. Cấu trúc thư mục
- `src/types/game.ts` — Khóa chặt TypeScript types & `schemaVersion`.
- `src/data/` — Cấu hình Data-Driven:
  - `creatures.json` (12 loài chiến thú)
  - `gacha_banners.json` (2 máy gacha, tỷ lệ, pity, hoàn xu)
  - `stages.json` (8 ải Puzzle Match-3)
- `src/repositories/` — Storage Adapter Pattern (`SaveRepository` & `LocalStorageSaveRepository`).
- `src/lib/` — Logic cốt lõi (`elements.ts`, `gacha.ts`, `match3.ts`, `gameData.ts`, `sfx.ts`).
- `src/components/` — `CreatureSprite`, `TopBar`, `DailyModal`, `GachaTab`, `BestiaryTab`, `PuzzleTab`, `GachaGameApp`.
- `scripts/generate-placeholders.mjs` — Script Node.js thuần sinh PNG Sprite Sheet `128x64` px (2 frame `64x64` ngang).
- `db/schema.sql` — Schema SQL tham khảo cho Neon Postgres.
- `docs/ADMIN_VISUAL_GUIDE.md` — Hướng dẫn trang `/admin`, bật/tắt chiến thú và 3 chế độ upload visual pixel động.

## 4. Thay thế Sprite Sheet PNG thật
Component `<CreatureSprite />` đọc sprite sheet ngang dựa trên cấu hình `frameSize` và `animations` trong `src/data/creatures.json`.

Để thay ảnh thật mà **không cần sửa code**:
1. Xuất file PNG nền trong suốt theo dạng ngang (ví dụ 2 frame `64x64` → kích thước `128x64`; hoặc 4 frame `64x64` → `256x64`).
2. Ghi đè vào `public/sprites/<id>.png`.
3. Nếu số frame hoặc tốc độ khác mặc định, cập nhật `animations.idle.frames` và `animations.idle.fps` trong `src/data/creatures.json`. (Nếu `frames: 1`, game tự chạy hiệu ứng nhún nhẹ.)

## 5. Thêm chiến thú hoặc ải mới qua JSON
- **Thêm chiến thú:** Thêm một object mới vào `src/data/creatures.json` (đảm bảo đủ `id`, `rarity`, `element`, `cost`, `frameSize`, `spriteSheet`, `animations`, `evolutions` gồm 3 cấp, `skill`) và đặt ảnh tương ứng ở `public/sprites/`.
- **Thêm ải:** Thêm một object mới vào `src/data/stages.json` với `id` tăng dần (ải `N` tự mở khi `clearedStages` chứa `N - 1`).

## 6. Lộ trình nối Neon Postgres khi deploy lên Vercel
1. Push repository lên GitHub và import vào **Vercel**.
2. Trong Vercel Dashboard → **Storage**, thêm **Neon Postgres** integration (tự tạo biến môi trường `DATABASE_URL`).
3. Mở Neon SQL Editor và chạy toàn bộ file `db/schema.sql` để tạo 5 bảng: `users`, `player_progress`, `player_creatures`, `player_teams`, `gacha_logs`.
4. Cài `@neondatabase/serverless` và tích hợp xác thực người dùng (Auth.js / Clerk / Supabase Auth).
5. Viết API Route Handlers (`GET/PUT /api/save`, `POST /api/gacha/pull`, `POST /api/stages/clear`) để xác thực tỷ lệ rơi & phần thưởng phía server.
6. Tạo `src/repositories/PostgresSaveRepository.ts` implement interface `SaveRepository`, sau đó đổi factory trong `src/repositories/index.ts`. Toàn bộ logic UI giữ nguyên!
