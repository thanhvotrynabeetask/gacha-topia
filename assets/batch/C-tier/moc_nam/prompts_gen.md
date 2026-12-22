# Prompts Sinh Ảnh Gốc — Nấm Nhỏ Đỏ Chấm (`moc_nam`)

- **Độ hiếm:** `C • COMMON` | **Hệ:** `MOC` | **Tuyệt kỹ:** Bão Bào Tử
- **Chroma nền bắt buộc:** `#FF00FF` (Hồng cánh sen — bảo vệ lá xanh Hệ Mộc!)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

> **Lưu ý riêng loài này:** Cảnh báo chroma: mũ nấm đỏ cam + chấm kem + cổ rêu xanh lá — CẤM hồng #FF00FF.

---

## Form 1 — Nấm Nhỏ Đỏ Chấm (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. cute stubby walking red-capped mushroom facing left, bright warm terracotta-red rounded cap with cream spots (NO pink/magenta!), chunky beige stem body, tiny green moss scarf. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 2 — Nấm Rừng Tươi (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. cheerful Fresh-Forest Mushroom stepping forward facing left, wider tiered red-amber spotted cap, cute leafy skirt collar, carrying small glowing golden spore puff. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 3 — Nấm Hoàng Đế (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). grand Emperor Mushroom standing majestically wide facing left, colossal pagoda-like layered scarlet-and-gold cap glowing jade gills beneath, mossy bark cape, swirling bright lime spore ring. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```
