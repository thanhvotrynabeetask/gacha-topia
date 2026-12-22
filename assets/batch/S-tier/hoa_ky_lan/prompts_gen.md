# Prompts Sinh Ảnh Gốc — Viêm Hoàng Kỳ Lân (`hoa_ky_lan`)

- **Độ hiếm:** `S • LEGENDARY` | **Hệ:** `HOA` | **Tuyệt kỹ:** Thiên Thạch Viêm
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**

---

## Form 1 — Viêm Hoàng Kỳ Lân (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). fierce chibi ember Qilin facing left, small golden flame horn, bright crimson coat with fiery yellow tufts, 3 compact fanned flame tails behind back, 2 tiny ember sparks. Crisp uniform 1px near-black outer outline (#1A0810) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 2 — Cửu Hỏa Thần Lân (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Evolved adolescent form inheriting DNA strictly from Form 1 reference. heroic rearing Nine-Flame Spirit Qilin facing left, bold blazing antler horns, dark obsidian-gold chest barding, 5 dramatic curving crimson-to-gold flame tails fanning upward behind body. Crisp uniform 1px near-black outer outline (#1A0810) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 3 — Chí Hỏa Thiên Tôn (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Final legendary boss evolution inheriting DNA strictly from Form 2 reference. towering apex Supreme Inferno Qilin boss facing left, massive majestic fan of 9 roaring crimson-orange-yellow sacred flame tails spanning full width, grand golden fire-crown antlers, ornate volcanic-gold armor with glowing solar core, swirling ember arcs. Crisp uniform 1px near-black outer outline (#1A0810) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```
