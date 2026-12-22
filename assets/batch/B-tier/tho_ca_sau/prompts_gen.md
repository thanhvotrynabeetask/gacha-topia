# Prompts Sinh Ảnh Gốc — Cá Sấu Bùn Đá (`tho_ca_sau`)

- **Độ hiếm:** `B • RARE` | **Hệ:** `THO` | **Tuyệt kỹ:** Bá Vương Nghiền Đá
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

---

## Form 1 — Cá Sấu Bùn Đá (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. compact low-slung mud-stone baby croc facing left, textured brown pebble back, stubby snout closed gently, sturdy little amber-clawed feet, flat ridge tail. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 2 — Nham Ngạc Săn Mồi (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. lurking Armored Stone Gator lunging forward facing left, jagged slate-and-amber ridge plates along spine, snapping powerful stone jaws, sweeping rocky whip tail. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 3 — Hoang Đầm Cự Ngạc (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). colossal Wasteland Marsh Titan Crocodile arched upward dramatically facing left, towering jagged canyon-rock dorsal crest glowing amber between plates, massive bronze-rimmed jaws gaping wide, armored obsidian legs gripping swirling dust. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```
