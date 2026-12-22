# Prompts Sinh Ảnh Gốc — Cổ Thụ Thần Vương (`moc_than`)

- **Độ hiếm:** `S • LEGENDARY` | **Hệ:** `MOC` | **Tuyệt kỹ:** Bão Bào Tử
- **Chroma nền bắt buộc:** `#FF00FF` (Hồng cánh sen — bảo vệ lá xanh Hệ Mộc!)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**

---

## Form 1 — Cổ Thụ Thần Vương (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). fierce noble chibi ancient sapling king facing left, thick carved brown bark body with vibrant emerald leaf crown, bright lime-jade glowing eyes, small amber rune core on chest, sturdy root feet, 2 tiny jade spore sparks. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. STRICTLY no magenta, pink, or purple anywhere on creature, no text, no watermark, no UI frame.
```

## Form 2 — Lâm Giới Đại Đế (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Evolved adolescent form inheriting DNA strictly from Form 1 reference. heroic towering Forest Emperor Treant facing left with raised mossy claw-branch, wide asymmetric canopy shoulders blooming with golden-amber blossoms and layered emerald foliage, carved wooden pauldrons with glowing jade runes, root-wrapped legs. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. STRICTLY no magenta, pink, or purple anywhere on creature, no text, no watermark, no UI frame.
```

## Form 3 — Sinh Mệnh Chí Tôn (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Final legendary boss evolution inheriting DNA strictly from Form 2 reference. colossal World-Tree Life Sovereign boss facing left, massive ancient branching antlers forming a lush tiered emerald canopy crown, radiant amber-gold heartwood chest reactor, sweeping living vine cloak, ornate bark-gold armor plates, floating emerald spore orbs. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. STRICTLY no magenta, pink, or purple anywhere on creature, no text, no watermark, no UI frame.
```
