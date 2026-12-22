# Prompts Sinh Ảnh Gốc — Huyền Thủy Kỳ Lân (`thuy_ky_lan`)

- **Độ hiếm:** `S • LEGENDARY` | **Hệ:** `THUY` | **Tuyệt kỹ:** Sóng Thần Cuộn
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**

---

## Form 1 — Huyền Thủy Kỳ Lân (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). fierce noble chibi frost Qilin facing left, tiny faceted ice-cyan horns, deep sapphire-to-ice-white coat, shimmering crystal mane, frozen droplet tail tip, 2 tiny snowflake crystal sparks. Crisp uniform 1px near-black outer outline (#081024) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 2 — Băng Triều Thần Lân (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Evolved adolescent form inheriting DNA strictly from Form 1 reference. heroic rearing Ice-Tide Qilin facing left with crystalline forehoof raised, taller branching translucent ice antlers shifting slightly to violet tips, flowing frost-wave mane, sapphire armored chestplate with cyan gem core. Crisp uniform 1px near-black outer outline (#081024) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 3 — Lam Hải Chí Tôn (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Final legendary boss evolution inheriting DNA strictly from Form 2 reference. towering apex Azure Sea Sovereign Qilin boss facing left, grand crown of sharp multi-faceted glacier antlers, sweeping aurora-cyan frost mane and armored icy tail, ornate gold-and-sapphire barding armor, orbiting crystal shards and frost halo. Crisp uniform 1px near-black outer outline (#081024) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```
