# Prompts Sinh Ảnh Gốc — Cú Đá Cổ Thụ (`tho_cu`)

- **Độ hiếm:** `B • RARE` | **Hệ:** `THO` | **Tuyệt kỹ:** Địa Chấn Tối Thượng
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

---

## Form 1 — Cú Đá Cổ Thụ (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. cute compact carved-stone owl perched straight facing left, warm sandstone rounded feathers, big glowing amber round eyes, tiny brown beak. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 2 — Huyền Điểu Nham (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. wise Rock-Bird Sentinel perched tall with sculpted stone wings spread partway facing left, carved bronze brow feathers, floating small tablet rune beside wing. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 3 — Thạch Điểu Tri Thức (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (crisp agile rare monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). mystical towering Knowledge Stone Owl soaring majestically upright facing left, vast angular carved sandstone-and-gold wing glyphs fanned wide, glowing amber eye-halo, ornate ancient golden scholar crest and swirling rune scrolls. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```
