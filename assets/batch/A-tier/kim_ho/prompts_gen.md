# Prompts Sinh Ảnh Gốc — Bạch Hổ Kiếm (`kim_ho`)

- **Độ hiếm:** `A • EPIC` | **Hệ:** `KIM` | **Tuyệt kỹ:** Mưa Sao Bạch Kim
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

---

## Form 1 — Bạch Hổ Kiếm (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. sleek white-silver tiger cub crouching facing left, small smooth steel claw-caps, closed mouth, tiny silver blade stripe on forehead, short straight tail, 1 diamond glint. Crisp uniform 1px near-black outer outline (#0B091A) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 2 — Ngân Hổ Chiến (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. prowling Silver War Tiger mid-stride facing left with right paw slashing forward, jagged steel cheek guards, armored shoulder plates with gold rivets, glowing cyan forehead rune, whipping bladed tail. Crisp uniform 1px near-black outer outline (#0B091A) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```

## Form 3 — Thiên Sát Bạch Hổ (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (high-grade epic champion presence), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). airborne lunging Heaven-Cleaver White Tiger leaping diagonally left from upper-right, roaring jaws, massive curved twin platinum energy claws trailing cyan slash arcs, ornate gold-and-indigo spine armor, soaring serrated blade tail. Crisp uniform 1px near-black outer outline (#0B091A) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. Hex codes are color values only; do not render them as text. STRICTLY no green anywhere on creature or effects, no text, no watermark, no UI frame.
```
