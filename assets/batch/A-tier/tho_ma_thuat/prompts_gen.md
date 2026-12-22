# Prompts Sinh Ảnh Gốc — Phù Thủy Cổ Địa (`tho_ma_thuat`)

- **Độ hiếm:** `A • EPIC` | **Hệ:** `THO` | **Tuyệt kỹ:** Địa Chấn Tối Thượng
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

---

## Form 1 — Phù Thủy Cổ Địa (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. cute floating ancient stone-mask apprentice facing left, simple carved brown rune robe, tiny stubby floating rock hands, glowing amber slit eyes, 1 small rune spark. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 2 — Thạch Sư Pháp Vương (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. levitating Stone-Lion Gravity Mage angled forward facing left, tall horned monolith hood, rune-carved sandstone staff emitting concentric amber rings, swirling small orbit pebbles around waist. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 3 — Địa Tâm Hiền Triết (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). grand ascending Earth-Core Archsage hovering tall in cross-armed cosmic pose facing left, ornate stepped golden-stone halo ring spinning behind shoulders, layered slate-bronze ceremonial armor, glowing yellow-amber gravity sigil suspended beneath levitating robes. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```
