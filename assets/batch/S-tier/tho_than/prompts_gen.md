# Prompts Sinh Ảnh Gốc — Cự Nham Thái Tổ (`tho_than`)

- **Độ hiếm:** `S • LEGENDARY` | **Hệ:** `THO` | **Tuyệt kỹ:** Địa Chấn Tối Thượng
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**

---

## Form 1 — Cự Nham Thái Tổ (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). fierce sturdy chibi stone-titan cub facing left, carved sandstone-brown block armor with glowing amber rune eyes, chunky rock fists with gold cuffs, small crystal ridge on shoulders, 2 tiny floating pebble sparks. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 2 — Sơn Hà Thần Tượng (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Evolved adolescent form inheriting DNA strictly from Form 1 reference. commanding Mountain Spirit Golem facing left raising a massive rune-etched fist, broader asymmetric rock pauldrons veined with glowing amber energy, sturdy stone chestplate with radiant diamond-earth core, floating stone rune fragments. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 3 — Hoang Địa Chí Tôn (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Final legendary boss evolution inheriting DNA strictly from Form 2 reference. colossal apex Wasteland Sovereign Titan boss facing left, monumental carved cathedral-rock shoulders with floating orbiting rune monoliths forming a halo, blazing amber-gold seismic chest reactor, heavy ancient bronze-gold trimmed stone gauntlets, jagged amber crystal crown. Crisp uniform 1px near-black outer outline (#17100B) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```
