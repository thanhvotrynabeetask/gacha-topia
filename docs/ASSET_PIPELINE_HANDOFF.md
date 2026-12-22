# Hướng dẫn Bàn giao Bối cảnh — Gacha Topia (UI/UX & Asset Pipeline)

> Tài liệu này đóng gói toàn bộ bối cảnh làm việc hiện tại để mở trên **bất kỳ máy nào (laptop / PC)** trong một session Antigravity mới mà không bị đứt gãy ngữ cảnh.

---

## 1. Bức tranh nhanh dự án
- **Sản phẩm:** **Gacha Topia** — web game sưu tầm chiến thú pixel lấy cảm hứng từ Pokiwar (Ngũ Hành Kim–Mộc–Thủy–Hỏa–Thổ, quay Gacha, Match-3 Puzzle 1v1).
- **Stack:** Next.js 15 (`App Router`), React 19, Tailwind CSS v4, TypeScript, `pixelfx`, `pixelarticons`, `zzfx`, `sharp` (đã có sẵn trong `node_modules`).
- **Số lượng sinh vật thực tế:** **`src/data/creatures.json` có 87 loài** (đều đang `active: true`):
  - `S`: **12** (Kim: 3, Hỏa: 3, Mộc: 2, Thủy: 2, Thổ: 2)
  - `A`: **17** (Thủy: 4, Hỏa: 4, Kim: 3, Mộc: 3, Thổ: 3)
  - `B`: **24** (Hỏa: 5, Kim: 5, Mộc: 5, Thổ: 5, Thủy: 4)
  - `C`: **34** (Kim: 7, Mộc: 7, Thủy: 7, Thổ: 7, Hỏa: 6)
  - *(Ghi chú: Trước đây dự án từng nhắc "58–59 loài"; khi chạy thật `creatures.json` có **87 loài**. Nên đã khởi tạo sẵn khung cho cả 87 loài để chủ động chọn phạm vi: làm hết 87 hoặc ưu tiên S+A+B = 53 + 6 con C.)*

---

## 2. Những gì ĐÃ hoàn tất
### A. Nâng cấp UI/UX Fantasy Pixel (đã build & verify 0 lỗi console)
- Design tokens chung: `src/styles/tokens.css` (chủ đề **Đêm Sao Tím Chàm × Gỗ Sồi × Đồng Vàng × Giấy Da Ấm**, khung pixel `.pixel-panel-*`, nút 3D bevel `.btn-pixel-*`, nền Ngũ Hành `.stage-bg-*`).
- Typography đủ dấu tiếng Việt (`src/app/layout.tsx`): `Press Start 2P` (chỉ nhãn ASCII), `Baloo 2` (variable font), `VT323`, `Be Vietnam Pro` (`tabular-nums` chống nhầm `0`/`8`).
- Icon pixel: 5 icon Ngũ Hành + Trái tim SVG `16×16` tự vẽ trong `src/components/ElementIcons.tsx`; UI icons từ `pixelarticons/react/*.js` qua `src/components/PixelIcons.tsx`.
- Audio ZzFX (không cần mp3): `src/audio/sfx.js` (lazy-load client để không lỗi SSR), re-export qua `src/lib/sfx.ts`.
- FX mở rộng: `eggHatch`, `chestOpen`, `gemSpin`, `coinCollect`, `critNumber` trong `src/lib/fxMap.ts`.
- UI 3 tab đã đồng bộ:
  - Header (`TopBar.tsx`) gom duy nhất nút `Điểm danh` + chấm đỏ nhấp nháy; Dev Mode (`+300 Xu Test`), `Reset Tân Thủ`, và link `/admin` ẩn trong `SettingsModal.tsx`.
  - `GachaTab.tsx`: 2 thẻ chọn máy gọn, sân khấu cỗ máy capsule pixel, pity bar sát chân vòm kính, nút 3D bevel, dải lịch sử avatar.
  - `BestiaryTab.tsx`: đồng bộ khung gỗ Cổ Thư, cảnh báo vượt Cost, sân khấu cảnh Ngũ Hành, chỉ số `tabular-nums`, thẻ kỹ năng có nút `Thử FX`, dải avatar sạch (không chữ lặp `● ĐÃ CÓ`, không cắt tên cụt).
  - `PuzzleTab.tsx`: đồng bộ khung gỗ, nút 3D bevel và ngọc pixel SVG (không còn emoji thô).

### B. Pilot Sprite `LG-014` (`kim_long_vuong` — Bạch Kim Thần Long)
- Đã hoàn tất full redesign 3 dạng tiến hóa từ `raw_form1..3.png` và **PASS 8/8 QA asserts** tại `assets/pilot/LG-014/`:
  - Baselines `[90, 90, 90]` (`spread = 0px`), IoU `F1↔F2 = 0.545`, `F2↔F3 = 0.500` (`< 0.75`).
  - `bbox_height_ratio`: `0.5833 / 0.7604 / 0.9063`; màu opaque: `22 / 24 / 25` (100% Locked Palette, 0 màu xanh lá).
  - Outline tối: `0.9046 / 0.9419 / 0.8614` (`≥ 0.70`).
  - *(Lưu ý trung thực: `specular_white_pixels` hiện là `107 / 135 / 121` vì mảng vảy sáng + tia sét ánh xạ gần `#FFFFFF`.)*
- **Đã gắn sống vào game:** `src/types/game.ts` thêm `stageSprites` / `stageAvatars`; `CreatureSprite.tsx` tự render PNG tĩnh/bob `96×96` khi có `stageSprites[stage]`; `public/sprites/kim_long_vuong_f{1..3}_{96,avatar_48}.png` đã copy và gắn trong `src/data/creatures.json`. `GachaTab.tsx` hiển thị Form 3 đứng cạnh Máy Gacha Cao Cấp.

### C. Bộ khung Batch đa Tier (87 thư mục)
- Đã tạo đủ khung `assets/batch/<TIER>-tier/<id>/` (gồm `creature_dna.json` và `prompts_gen.md` riêng cho từng loài) cho toàn bộ **87 loài**:
  - `S-tier/`: 12 thư mục (giữ nguyên toàn bộ từ Đợt 1)
  - `A-tier/`: 17 thư mục
  - `B-tier/`: 24 thư mục
  - `C-tier/`: 34 thư mục
- **Snapshot file `raw_form*.png` người dùng đã thả vào (lúc viết doc này):**
  - `assets/batch/S-tier/kim_long_vuong/` → **QA PASS (đã gắn game)**
  - `assets/batch/S-tier/hoa_de/` → đủ `raw_form1..3.png` *(chờ chạy QA)*
  - `assets/batch/S-tier/hoa_ky_lan/` → đủ `raw_form1..3.png` *(chờ chạy QA)*
  - `assets/batch/S-tier/hoa_long_chua/` → đủ `raw_form1..3.png` *(chờ chạy QA)*
  - `assets/batch/S-tier/kim_de/` → mới có `raw_form1.png` *(thiếu Form 2, 3)*
  - *(Agent mới trên PC hãy quét lại `assets/batch` vì người dùng có thể đã bổ sung thêm nhiều file sau thời điểm này!)*

---

## 3. Tại sao có thư mục `assets/` & Cấu trúc chuẩn
Thư mục `assets/` là **khu sản xuất asset nguồn tách khỏi `public/sprites/`** để kiểm định chất lượng (QA) trước khi đưa vào game:

```text
assets/
├── pilot/LG-014/                  # Mẫu chuẩn đầu tiên (style_bible, DNA, raw, QA sheet, preview HTML)
│   ├── style_bible.md             # Layer A: thông số cố định dùng lại cho mọi loài
│   ├── creature_dna_LG-014.json   # Layer B: mẫu DNA card chuẩn
│   ├── pipeline_pixel_qa.py       # Bản Python tham chiếu (nếu chạy trên máy có Python)
│   ├── preview_pilot_lg014.html   # Preview Cổ Thư tương tác (3 nền, zoom 1x–4x, so cũ/mới)
│   └── qa_zoom_sheet.png          # Bảng soi 5 chế độ (Night/Parchment/Checker/Silhouette/Grid)
└── batch/
    ├── progress_dashboard.html    # Dashboard lọc theo Tier / Hệ / Trạng thái + Copy Path & CLI
    ├── all_tiers_manifest.json    # Tổng hợp trạng thái toàn bộ 87 loài
    ├── {s,a,b,c}_tier_manifest.json
    └── {S,A,B,C}-tier/<id>/
        ├── creature_dna.json      # DNA + Locked Palette + chroma + target height ratio
        ├── prompts_gen.md         # 3 prompt tiếng Anh khóa chặt F1 → F2 → F3
        ├── raw_form{1..3}.png     # NGƯỜI DÙNG thả vào đây (1024×1024, nền chroma)
        ├── <id>_f{1..3}_96.png    # Xuất bởi pipeline (96×96, alpha nhị phân)
        ├── <id>_f{1..3}_avatar_48.png
        └── qa_metrics.json        # Kết quả 8 hard QA asserts
```

**Nguồn thiết kế từng loài:** `scripts/batch_species_designs.mjs` (archetype & mô tả tiến hóa riêng cho 75 loài A/B/C; 12 loài S trong `S-tier/` đã có sẵn).
**Script xử lý chính:** `scripts/batch_sprite_pipeline.mjs` (dùng Node.js + `sharp`, **không cần Python**).

---

## 4. Quy chuẩn kỹ thuật & Chroma bắt buộc
- **Sprite đầu ra:** `96×96 px`, PNG RGBA nền trong suốt, alpha **nhị phân `{0, 255}`**, margin 4 cạnh **`≥ 2 px`**, đáy neo baseline **`y = 90` (`spread ≤ 4 px`)**, `FACING = left`, nguồn sáng `top-left`, viền ngoài `1 px` tối liên tục (`≥ 70%` pixel biên), màu opaque **`≤ 32`** (100% thuộc `locked_palette`).
- **Phân cấp tiến hóa & chống lặp dáng:**
  - `Form 1`: `bbox_height_ratio ∈ [0.50, 0.65]` (mục tiêu `0.58`)
  - `Form 2`: `bbox_height_ratio ∈ [0.70, 0.83]` (mục tiêu `0.76`)
  - `Form 3`: `bbox_height_ratio ∈ [0.85, 0.96]` (mục tiêu `0.91`)
  - `Silhouette IoU` giữa `F1↔F2` và `F2↔F3` phải **`< 0.75`**.
- **Chroma theo Hệ:**
  - **Hệ Mộc (`moc` — 17 loài):** nền hồng cánh sen **`#FF00FF`** (`chromaMode: "magenta"`) để **không đục thủng lá xanh**.
  - **4 hệ còn lại (`kim`, `thuy`, `hoa`, `tho` — 70 loài):** nền xanh lá **`#00FF00`** (`chromaMode: "green"`).
- **Loài dễ nhầm màu cần chú ý khi gen ảnh:**
  - *Mộc (`#FF00FF`):* `moc_diep`, `moc_nam`, `moc_la`, `moc_co_nho` — cấm hồng cánh sen trên thân/cánh/mũ nấm.
  - *Khác (`#00FF00`):* `thuy_ech` (bắt buộc da xanh dương/cyan, cấm da ếch xanh lá), `kim_cuc` (thép bạc + đỏ/xanh lam), `thuy_vit` (vàng cam/xanh lam), `tho_chim_dat` (nâu cát/vàng đất khô).

---

## 5. Quy trình làm việc & Lệnh CLI
Pipeline dùng **Node.js + `sharp`** (máy không cần Python). Chạy tại thư mục gốc dự án:

```powershell
# 1. Xem nhanh những file raw_form*.png đã có trong batch
Get-ChildItem assets\batch -Recurse -Filter "raw_form*.png" | ForEach-Object { $_.FullName }

# 2. Khởi tạo lại thư mục thiếu (an toàn, idempotent — bỏ qua toàn bộ thư mục đã có)
node scripts/batch_sprite_pipeline.mjs --init

# 3. Chạy QA thử toàn bộ con đã đủ 3 file raw (KHÔNG sửa public/sprites hay creatures.json)
node scripts/batch_sprite_pipeline.mjs --all

# 4. Chạy 1 tier hoặc 1 con lẻ (thêm --force nếu muốn chạy lại con đã PASS)
node scripts/batch_sprite_pipeline.mjs --tier S --sync-game --wire-json
node scripts/batch_sprite_pipeline.mjs --id hoa_de --force --sync-game --wire-json

# 5. Lệnh chốt 1 lượt cuối sau khi fill đủ ảnh:
node scripts/batch_sprite_pipeline.mjs --all --sync-game --wire-json
```

**Lưu ý khi tích hợp xong:**
- Chạy `npm.cmd run build` (hoặc `npm run build` nếu máy mới cho phép PowerShell script).
- **Luôn restart `next start`** sau mỗi lần `next build` để tránh lỗi HTTP 500 do lệch `.next` chunks.

---

## 6. Bẫy kỹ thuật đã gặp (Gotchas)
1. **File `raw_form*.png` thực chất có thể là WebP** mang đuôi `.png` — `sharp` và Pillow đều đọc bình thường, không cần đổi tên.
2. **Watermark ngôi sao ở góc dưới-phải** (từ công cụ AI sinh ảnh): pipeline tự lọc qua border flood-fill + `dropWatermarkComponents` (khử cả sao xanh lá lẫn sao hồng cánh sen).
3. **Python chưa chắc có sẵn trên Windows:** luôn ưu tiên `scripts/batch_sprite_pipeline.mjs` (Node.js + `sharp`). File `assets/pilot/LG-014/pipeline_pixel_qa.py` chỉ là bản tham chiếu.
4. **PowerShell 5.1:** dùng `npm.cmd` / `npx.cmd` thay `npm` / `npx`; dùng `;` thay `&&`.
5. **Next.js 15 & thư viện UI:**
   - `zzfx` tạo `AudioContext` khi import module → chỉ dynamic `import("zzfx")` ở client (`src/audio/sfx.js`).
   - `Baloo_2` là variable font → không truyền mảng `weight` cố định trong `next/font/google`.
   - `pixelarticons` v2.4.2 cần đuôi `.js` khi import lẻ (`pixelarticons/react/ArrowLeft.js`).
   - `.btn-pixel` phải nằm trong `@layer components` của `src/styles/tokens.css` để không ghi đè utility Tailwind (`absolute`, `right-*`, `top-*`).

---

## 7. Prompt khởi động nhanh cho Antigravity trên PC
Khi mở dự án trên máy mới, dán đoạn này vào chat:

> Đọc `AGENTS.md` và `docs/ASSET_PIPELINE_HANDOFF.md` để nắm toàn bộ bối cảnh dự án **Gacha Topia** và quy chuẩn asset pipeline `assets/batch/`. Quét lại số file `raw_form*.png` hiện có trong `assets/batch/`, giữ nguyên các thư mục `S-tier` và mọi file raw tôi đã đặt, rồi chạy pipeline QA cho những con đã đủ 3 file raw (chưa gắn vào `creatures.json` cho đến khi tôi duyệt hoặc báo `--sync-game --wire-json`).
