# Hướng Dẫn Trang Admin & Upload Visual Chiến Thú

Tài liệu này hướng dẫn cách truy cập trang **`/admin`**, bật/tắt chiến thú (`Active` / `Inactive`), và sử dụng **3 chế độ upload visual pixel động** bổ trợ nhau.

---

## 1. Cấu hình đăng nhập Admin (ở local)

1. Sao chép file `.env.example` thành `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Chỉnh mã PIN và secret:
   ```env
   ADMIN_PIN=1234
   ADMIN_SESSION_SECRET=thay-bang-chuoi-ngau-nhien-dai
   ```
3. Mở game tại `http://localhost:3000`, bấm biểu tượng **bánh răng (⚙)** trên Topbar hoặc truy cập thẳng `http://localhost:3000/admin`.
   - Nếu chưa tạo `.env.local`, mã PIN mặc định ở local là `1234`.
   - Phiên đăng nhập được lưu bằng `httpOnly` cookie ký HMAC-SHA256 (7 ngày).

---

## 2. Cơ chế Active / Inactive chiến thú

- Trong danh sách `/admin`, mỗi chiến thú có nút bật/tắt **Active / Inactive**.
- Khi đặt **Inactive** (`"active": false` trong `src/data/creatures.json`):
  - Chiến thú **không còn rơi** từ cả 2 máy Gacha.
  - Ẩn khỏi danh sách tỷ lệ rơi `(i)` và ẩn khỏi thẻ `???` (chưa sở hữu) ở Bộ Sưu Tập.
  - **Không làm lỗi save cũ:** nếu người chơi đã sở hữu trước đó, thú vẫn hiển thị trong Bộ Sưu Tập với nhãn `ẨN` và vẫn ra trận bình thường.

---

## 3. Ba chế độ Upload Visual Pixel Động (bổ trợ nhau)

Bấm **Setting / Upload Visual** trên từng chiến thú để mở modal gồm **3 mục tách biệt** và khung **xem trước trực tiếp** (chuyển được trạng thái `idle` / `attack` / `hit`, nền `Ca-rô` / `Tối` / `Sáng`, và thanh chỉnh kích thước):

### Mục 1: PNG Sprite Sheet ngang *(Khuyên dùng cho bản chính thức)*
- **Khi nào dùng:** Bạn xuất file trực tiếp từ **Aseprite**, **LibreSprite** hoặc **Piskel** theo dạng *Horizontal Strip*.
- **Cấu trúc file:** Tất cả frame xếp ngang, cùng kích thước vuông.
  - Ví dụ: 2 frame `64x64` → ảnh `128x64` px.
  - Ví dụ: 4 frame `64x64` → ảnh `256x64` px.
- **Cách dùng:** Upload file `.png` → công cụ tự đọc chiều cao/chiều rộng để tính sẵn `Frame Size` và `Số Frame` → chỉnh `FPS` (thường `4–8`) → bấm **Lưu Visual & Áp Dụng**.
- **Ưu điểm:** Nhẹ nhất, nền trong suốt sạch (alpha đầy đủ), sắc nét tuyệt đối nhờ `image-rendering: pixelated`, đổi tốc độ FPS bất kỳ lúc nào mà không cần xuất lại ảnh.

### Mục 2: GIF / WebP động *(Tiện test nhanh 1 file)*
- **Khi nào dùng:** Bạn đã có sẵn ảnh động `.gif` hoặc `.webp` lossless (từ họa sĩ, AI tool, hoặc xuất GIF nhanh để thử cảm giác nhân vật).
- **Cách dùng:** Upload trực tiếp 1 file `.gif` hoặc `.webp` (tối đa 4 MB) → xem trước → bấm **Lưu Visual & Áp Dụng**.
- **Lưu ý:**
  - Ưu tiên **WebP động lossless** thay vì GIF để không bị răng cưa viền trong suốt.
  - Khi render `attack` / `hit`, game vẫn chạy hiệu ứng lao tới & chớp đỏ nhưng không chuyển sang hàng animation riêng.

### Mục 3: Ghép nhiều Frame PNG *(Tiện khi chỉ có từng ảnh rời)*
- **Khi nào dùng:** Bạn có các ảnh rời `frame_1.png`, `frame_2.png`, `frame_3.png`, ... nhưng chưa có phần mềm ghép Sprite Sheet.
- **Cách dùng:**
  1. Chọn tối đa **16 file PNG** frame lẻ (tự sắp theo thứ tự số trong tên file).
  2. Dùng nút **← / →** để đổi thứ tự frame hoặc nút thùng rác để xóa.
  3. Chọn **Cỡ ô** (`32/48/64/96/128`) và **FPS**.
  4. Trình duyệt dùng `<canvas>` (tắt `imageSmoothingEnabled` để **giữ nguyên pixel sắc nét**) ghép ngang thành 1 PNG Sprite Sheet chuẩn.
  5. Bạn có thể bấm **Tải PNG ghép** để lưu bản dự phòng về máy, hoặc bấm **Lưu Visual & Áp Dụng** để lưu thẳng vào game.

---

## 4. Nơi file được lưu & cách cập nhật trực tiếp

- **File ảnh:** Lưu tại `public/sprites/<creature_id>.<ext>` (ví dụ `public/sprites/kim_ky_lan.png`).
- **Cấu hình metadata:** Tự động cập nhật vào `src/data/creatures.json` (`active`, `visualType`, `frameSize`, `spriteSheet`, `animations`).
- **Hiển thị tức thì:** Ảnh upload mới dùng đường dẫn `/api/sprites/<filename>?v=<timestamp>` để hiển thị ngay cả trong `npm run dev` lẫn `npm run start` mà không bị cache trình duyệt hoặc phải khởi động lại server.
- Trang game chính (`/`) tự nạp bản mới nhất từ `GET /api/creatures` mỗi lần mở/reload trang.

---

## 5. Lưu ý khi deploy public (Vercel + Cloud Storage)

Trên **Vercel Production**, ổ đĩa server là **read-only**, nên các API ghi file local sẽ tự khóa và hiển thị cảnh báo. Khi mở public:
1. Lưu **file ảnh sprite** lên **Cloudflare R2** / **Vercel Blob** / **Supabase Storage** (CDN miễn phí dung lượng lớn, **tuyệt đối không lưu file ảnh vào Postgres**).
2. Chuyển metadata chiến thú (`active`, `visualType`, `spriteSheet` URL, `frameSize`, `frames`, `fps`) sang bảng `creatures` trong **Neon Postgres** (hoặc giữ JSON tĩnh nếu chỉ Admin sửa qua Git).
3. Đổi auth Admin từ `ADMIN_PIN` sang role `is_admin = true` trên tài khoản đăng nhập thật.
