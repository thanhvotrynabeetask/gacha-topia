# README_QA — Pilot LG-014 (Bạch Kim Thần Long)

> **Trạng thái:** **ĐÃ XỬ LÝ XONG 3 DẠNG & PASS 8/8 QA ASSERTS** — Dừng chờ bạn duyệt trực quan (`qa_zoom_sheet.png` + `preview_pilot_lg014.html`) trước khi nhân rộng cho 58 loài còn lại.
> **Phạm vi:** Chỉ nằm trong `assets/pilot/LG-014/`. Chưa sửa bất kỳ code/asset gốc nào của game.

## 1. Ghi chú runtime & xử lý kỹ thuật
- 3 file đầu vào `raw_form1.png`, `raw_form2.png`, `raw_form3.png` đều là ảnh `1024×1024` (định dạng thực tế WebP có đuôi `.png`, nền chroma `#00FF00` kèm watermark sao xanh lá ở góc dưới-phải).
- Vì máy local chưa cài Python 3, pipeline đã được chạy bằng **bản mirror thuật toán 1:1 trên Node.js + `sharp`** (đã có sẵn trong `node_modules`, không sửa `package.json`). File [pipeline_pixel_qa.py](./pipeline_pixel_qa.py) đã được đồng bộ thông số (ngưỡng HSV chroma, bảo vệ tia sét `#1291EB`, ngưỡng `#FFFFFF`, tọa độ crop avatar 3 dạng) để tái sử dụng trên môi trường Python.
- Đã loại bỏ sạch **watermark ngôi sao xanh lá** ở góc dưới-phải và **de-spill rìa xanh lá** trên cả 3 dạng.
- Đã tinh chỉnh riêng ở vòng 2:
  - Chặn làm tối các pixel tia sét/bụi kim cương (`#E6FFFF`, `#3EE8FF`, `#1291EB`, `#FFFFFF`) và lọc cụm tối cô lập giữa cánh Form 3.
  - Căn lại vùng crop `avatar_48` cho cả 3 dạng để gương mặt/mắt/sừng nổi bật chính diện.

## 2. Kết quả 8 Hard QA Asserts (chép nguyên văn từ `qa_metrics.json`)
```json
{
  "1_canvas_96x96": "PASS",
  "2_binary_alpha": "PASS",
  "3_safe_margin_ge_2": "PASS",
  "4_tier_bbox_height": "PASS",
  "5_locked_palette_le_32": "PASS",
  "6_outer_outline_ge_70pct": "PASS",
  "7_baseline_spread_le_4px": "PASS",
  "8_evolution_iou_lt_0_75": "PASS"
}
```

### Số đo chi tiết từng dạng
| Chỉ số | Form 1 (Ấu Long) | Form 2 (Chiến Long) | Form 3 (Vĩnh Hằng) |
| :--- | :--- | :--- | :--- |
| `size` | `[96, 96]` | `[96, 96]` | `[96, 96]` |
| `alpha_values` | `[0, 255]` | `[0, 255]` | `[0, 255]` |
| `bbox` | `[21, 35, 74, 90]` | `[8, 18, 87, 90]` | `[4, 4, 91, 90]` |
| `bbox_height_ratio` | `0.5833` *(target 0.50–0.65)* | `0.7604` *(target 0.70–0.83)* | `0.9063` *(target 0.85–0.96)* |
| `baseline_y` | `90` | `90` | `90` |
| `margins` (`top/bottom/left/right`) | `35 / 5 / 21 / 21` | `18 / 5 / 8 / 8` | `4 / 5 / 4 / 4` |
| `unique_opaque_colors` | `22` | `24` | `25` |
| `colors_all_in_locked_palette` | `true` | `true` | `true` |
| `has_chroma_green` | `false` | `false` | `false` |
| `outer_outline_dark_ratio` | `0.9046` *(≥ 0.70)* | `0.9419` *(≥ 0.70)* | `0.8614` *(≥ 0.70)* |
| `specular_white_pixels` | `107` | `135` | `121` |

- `baseline_spread_px`: **`0`** *(ngưỡng `≤ 4 px`)*
- `silhouette_iou`:
  - `form1_vs_form2`: **`0.545`** *(ngưỡng `< 0.75`)*
  - `form2_vs_form3`: **`0.5`** *(ngưỡng `< 0.75`)*
- Phát hiện block size pixel giả: Form 1 = `16 px`, Form 2 = `16 px`, Form 3 = `1 px`.

### Lưu ý soi mắt trung thực để bạn duyệt
- `specular_white_pixels` hiện là `107 / 135 / 121` (cao hơn mục tiêu `2–12 px` lý thuyết cho specular thuần) do ảnh gốc có mảng vảy bạch kim sáng + tia sét + viền bụi kim cương sáng rực ánh xạ tự nhiên gần `#FFFFFF`. Nếu muốn hạ xuống thấp hơn nữa để tăng tương phản, có thể ánh xạ riêng vùng vảy sáng về `#F4F8FF` và chỉ giữ `#FFFFFF` cho mắt/đỉnh tia sét ở bước duyệt sau.
- Mọi chi tiết còn lại (độ sắc viền `1 px`, sạch nền xanh lá, silhouette 3 dạng tách biệt rõ, baseline `y = 90` tuyệt đối đồng nhất, avatar `48×48`) đều rất sắc nét trên cả **Night `#121A30`**, **Parchment `#F5ECD8`** và **Checkerboard**.

## 3. Danh mục bàn giao trong `assets/pilot/LG-014/`
- `style_bible.md` & `creature_dna_LG-014.json`
- `prompts_gen.md` & `raw_form{1..3}.png`
- `pipeline_pixel_qa.py`
- `lg014_form{1..3}_96.png` & `lg014_form{1..3}_avatar_48.png`
- `lg014_palette.json`, `qa_metrics.json`, `qa_zoom_sheet.png`
- `preview_pilot_lg014.html`
- `README_QA.md`

👉 Hãy mở **[qa_zoom_sheet.png](./qa_zoom_sheet.png)** và **[preview_pilot_lg014.html](./preview_pilot_lg014.html)** để duyệt trực quan trước khi áp dụng cho 58 loài còn lại!
