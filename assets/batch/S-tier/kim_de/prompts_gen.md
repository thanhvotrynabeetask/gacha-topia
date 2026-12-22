# Prompts Sinh Ảnh Gốc — Thánh Kiếm Đế (`kim_de`)

- **Độ hiếm:** `S • LEGENDARY` | **Hệ:** `KIM` | **Tuyệt kỹ:** Kim Quang Trụ
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**

---

## Form 1 — Thánh Kiếm Đế (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). fierce chibi celestial blade guardian facing left, compact winged steel-and-gold crest, one tiny hovering glowing cyan energy sword, indigo chestplate with gold trim, crisp steel claws, 2 diamond sparks. Crisp uniform 1px near-black outer outline (#0B091A) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 2 — Thiên Kiếm Thần (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Evolved adolescent form inheriting DNA strictly from Form 1 reference. heroic Heavenly Sword Spirit facing left leaping in guard stance, swept blade-shaped platinum wings edged in gold, 2 floating runic broadswords orbiting shoulders, layered indigo-gold armor, glowing cyan diamond core. Crisp uniform 1px near-black outer outline (#0B091A) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 3 — Vô Thượng Kiếm Tôn (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Final legendary boss evolution inheriting DNA strictly from Form 2 reference. towering apex Supreme Sword Sovereign facing left, vast crystalline blade-wings wide open, grand golden sword-crown helm, 4 glowing cyan-gold holy swords fanning like a halo behind back, ornate heavy platinum-gold armor, blazing thunder arcs. Crisp uniform 1px near-black outer outline (#0B091A) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```
