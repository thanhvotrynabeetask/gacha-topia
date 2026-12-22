# Prompts Sinh Ảnh Gốc — Chim Đất Nâu (`tho_chim_dat`)

- **Độ hiếm:** `C • COMMON` | **Hệ:** `THO` | **Tuyệt kỹ:** Thiên Nham Gai
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

> **Lưu ý riêng loài này:** Cảnh báo chroma: chim đất nâu cát/vàng đất khô — CẤM cỏ xanh lá.

---

## Form 1 — Chim Đất Nâu (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. cute chubby warm-brown ground sparrow perched low facing left, strictly tan/ochre/bronze earth feathers (NO green!), round eyes, tiny beak. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 2 — Ưng Nâu Gió (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. agile Brown Wind-Hawk banking forward facing left, sleek layered sandstone-and-amber wing feathers, crisp swept tail crest, swirling light dust arcs. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 3 — Địa Ưng Vương (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). majestic Earth-Hawk Sovereign soaring wide diagonally left, vast armored bronze-and-sandstone feathered wings tipped with golden dust-storms, horned earthen brow crest. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```
