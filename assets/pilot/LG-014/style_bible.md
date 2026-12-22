# GLOBAL STYLE BIBLE — Gacha Topia Monster Sprite Standard (Layer A)

> Tài liệu chuẩn tái sử dụng cho toàn bộ 58+ loài chiến thú. Mọi pilot mới và batch production đều phải tuân thủ tuyệt đối các thông số dưới đây.

## 1. Canvas & Định dạng xuất
- **Kích thước canvas chuẩn:** `96×96 px`, PNG 32-bit RGBA nền trong suốt.
- **Mật độ hạt pixel:** Đồng nhất tuyệt đối `1×1` (**0 mixels** — cấm trộn pixel to/nhỏ hoặc upscale mờ).
- **Alpha nhị phân:** Tuyệt đối `{0, 255}`. Cấm anti-aliasing mờ, cấm halo màu nền, cấm bake bóng đổ tiếp đất vào PNG (bóng tiếp đất được render bằng CSS/canvas ở tầng game UI).
- **Margin an toàn:** Cách cả 4 biên canvas (`top`, `bottom`, `left`, `right`) tối thiểu **`2 px`**.
- **Baseline chân/thân chính:** Neo đồng bộ giữa cả 3 dạng tiến hóa tại **`y ∈ [88, 92]`** (mục tiêu `y = 90`, sai số tối đa `max_y - min_y ≤ 4 px`).
- **Thumbnail Avatar:** Crop cận đầu/mặt/sừng/mắt tỷ lệ `1:1` xuất riêng ở **`48×48 px`** (`NEAREST`, nền trong suốt).

## 2. Hướng quay & Ánh sáng
- **Hướng quay (`FACING`):** `left` (đối thủ quay sang trái; nếu sinh cho phe người chơi nhìn phải thì khóa `FACING = right` ngay từ bước sinh ảnh — **CẤM** lật ngang hậu kỳ vì làm lệch hướng sáng).
- **Nguồn sáng:** Duy nhất từ **góc trên-trái (`top-left`, ~135°)**.
- **Đổ bóng:** **3–4 nấc màu đặc rõ ràng (*chunky cel clusters*)** cho mỗi vật liệu.
  - **CẤM** *pillow shading* (tối viền quanh, sáng giữa không có hướng sáng).
  - **CẤM** rải nhiễu *dither* lộn xộn hoặc gradient mờ.

## 3. Hệ thống viền 2 tầng (Two-Tier Outline)
1. **Outer silhouette outline (viền bao ngoài):**
   - Dày `1 px` liên tục khép kín bao quanh toàn bộ khối thân/cánh/sừng.
   - Màu gần đen ánh chàm **`#0B091A`** (hoặc shadow armor `#181A3D` tại điểm tiếp xúc giáp tối).
   - Tối thiểu **70%** pixel biên tiếp xúc nền trong suốt của khối thân chính phải là màu viền tối để nổi rõ trên cả **nền đêm** lẫn **nền giấy cổ**.
2. **Colored inner linework (viền chia lớp nội bộ):**
   - Nét tách lớp giữa các bộ phận chồng đè trên vùng sáng (màng cánh, vảy bạch kim, khớp giáp) dùng **màu tối cùng tông vật liệu** (ví dụ `#1F2852` / `#525B85` cho kim loại bạch kim) thay vì đen kịt, giúp chi tiết dày sắc nét mà không bị đục.

## 4. Tỷ lệ & Hình khối (Chibi-Fierce Gacha Aesthetic)
- **Thẩm mỹ học từ reference:** Viền ngoài `1 px` đậm liên tục, chia lớp rõ, mảng màu đặc sắc nét, chuyển sắc nóng–lạnh rực ở chóp sừng/cánh, tỷ lệ *chibi-fierce* (đầu, sừng, cánh, móng vuốt phóng đại uy lực), có điểm phản quang trắng tinh.
- **Specular Pop:** Dành riêng `#FFFFFF` cho đúng **`2–12` pixel** điểm sáng tinh túy (lõi mắt, cạnh sắc móng/giáp vàng, đỉnh ấn pha lê).
- **Khoảng trống âm (*Negative Space*):** Tư thế **3/4 bất đối xứng** tách rõ các cụm chính (đầu/sừng – bờm/năng lượng – cánh gần – cánh xa – thân/móng – đuôi).

## 5. Phân cấp Silhouette theo Giai đoạn Tiến hóa
| Giai đoạn | `bbox_height_ratio` | Yêu cầu hình dáng |
| :--- | :--- | :--- |
| **Form 1** (Ấu thú) | `0.50 – 0.65` (mục tiêu `~58%`) | Gọn gàng, đầu/móng nổi bật, biểu cảm sắc sảo |
| **Form 2** (Trưởng thành) | `0.70 – 0.83` (mục tiêu `~76%`) | Thế rướn chiến đấu, chi tiết giáp/cánh/bờm mở rộng rõ |
| **Form 3** (Tối thượng) | `0.85 – 0.96` (mục tiêu `~91%`) | Silhouette boss uy lực, sải cánh rộng, hào quang/ấn kỹ năng |

- **Evolution Distinctness:** `Silhouette IoU` (sau khi căn giữa và scale cùng chiều cao) giữa `Form 1 vs Form 2` và `Form 2 vs Form 3` phải **`< 0.75`**.

## 6. Chroma Background & Kiểm soát Bảng màu
- **Chroma nền khi sinh ảnh thô:** Xanh lá phẳng tuyệt đối **`#00FF00`** (hoặc nền trong suốt native nếu tool hỗ trợ).
- **Cấm tuyệt đối** màu xanh lá `Hue ∈ [95°, 145°]` trên thân quái khi dùng chroma `#00FF00`.
- **Giới hạn bảng màu:** Mỗi loài khóa cứng **`≤ 32` màu** (Locked Palette), ánh xạ bằng khoảng cách màu **OKLab** kèm bảo vệ điểm `#FFFFFF` và viền `#0B091A`.

## 7. Cổng kiểm định QA tự động (8 Asserts bắt buộc)
1. `size == (96, 96)` cho cả 3 dạng.
2. `alpha_values ⊆ {0, 255}`.
3. Margin `top, bottom, left, right ≥ 2 px`.
4. `bbox_height_ratio` nằm đúng khoảng từng Form.
5. Số màu opaque `≤ 32` và **100% thuộc Locked Palette** (0 `#00FF00` sót).
6. `outer_outline_dark_ratio ≥ 0.70`.
7. Độ lệch baseline đáy thân chính giữa 3 dạng `≤ 4 px`.
8. Silhouette IoU (`F1↔F2`, `F2↔F3`) đều `< 0.75`.
