# Prompts Sinh Ảnh Gốc — Tiên Bướm Dạ Quang (`moc_diep`)

- **Độ hiếm:** `A • EPIC` | **Hệ:** `MOC` | **Tuyệt kỹ:** Phước Lành Đại Ngàn
- **Chroma nền bắt buộc:** `#FF00FF` (Hồng cánh sen — bảo vệ lá xanh Hệ Mộc!)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

> **Lưu ý riêng loài này:** Cảnh báo chroma: dù tên 'Bảy Sắc', dùng cánh xanh ngọc/vàng/lam/trắng — CẤM hồng cánh sen #FF00FF.

---

## Form 1 — Tiên Bướm Dạ Quang (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. cute plump glowing forest caterpillar-moth facing left, oversized soft amber antennae, small translucent emerald-jade rounded wings, closed eyes-smiling calm, 1 warm golden dust mote. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 2 — Linh Điệp Bảy Sắc (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. graceful hovering Seven-Hue Spirit Butterfly angled left, larger scalloped wings patterned in emerald, jade, bright lime, sky-gold bands (NO pink or magenta), glowing gold thorax collar, trailing shimmering pollen. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 3 — Mộng Điệp Nữ Hoàng (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). regal floating Dream Butterfly Empress seen in dramatic high diagonal tilt facing left, colossal symmetrical stained-glass-style wings in emerald-jade-cyan-amber gold (NO pink or magenta), ornate golden crown-antennae, swirling luminous sleep-pollen vortex below. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```
