# Prompts Sinh Ảnh Gốc — Rắn Cỏ Xanh (`moc_ran`)

- **Độ hiếm:** `B • RARE` | **Hệ:** `MOC` | **Tuyệt kỹ:** Phước Lành Đại Ngàn
- **Chroma nền bắt buộc:** `#FF00FF` (Hồng cánh sen — bảo vệ lá xanh Hệ Mộc!)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

---

## Form 1 — Rắn Cỏ Xanh (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. cute slender bright-green grass snake curled cleanly in small coil facing left, glossy lime-emerald scales, tiny rounded snout, simple dark eyes, 1 leaf tuft. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 2 — Thanh Xà Rừng Sâu (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. coiling Jungle Emerald Viper rearing tall in S-posture facing left, flared leaf-like hood collar behind neck, sharper golden eyes, patterned deep-forest diamond scales. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 3 — Lục Mộc Mãnh Xà (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). soaring colossal Emerald-Wood Python arcing dramatically high across canvas facing left, wide horned bamboo-leaf crest hood, golden amber throat plates, sinuous muscular tail spiraling behind bursting lime-jade energy motes. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```
