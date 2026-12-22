# Prompts Sinh Ảnh Gốc — Hỏa Đế Vương (`hoa_de`)

- **Độ hiếm:** `S • LEGENDARY` | **Hệ:** `HOA` | **Tuyệt kỹ:** Siêu Tân Tinh Diệt
- **Chroma nền bắt buộc:** `#00FF00` (Xanh lá chuẩn)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**

---

## Form 1 — Hỏa Đế Vương (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). fierce chibi solar fire prince beast facing left, small golden flame crown-horns, fiery orange-gold mane, dark obsidian wrist bands, blazing curled tail tip, 2 tiny solar ember sparks. Crisp uniform 1px near-black outer outline (#1A0810) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 2 — Viêm Đế Tối Thượng (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Evolved adolescent form inheriting DNA strictly from Form 1 reference. commanding adolescent Inferno Emperor facing left in dynamic combat stance with one blazing claw thrust forward, wider volcanic shoulder armor with gold trim, bright solar core in chest, larger flaming cape-mane and jagged ember halo. Crisp uniform 1px near-black outer outline (#1A0810) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```

## Form 3 — Thái Dương Đế (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Final legendary boss evolution inheriting DNA strictly from Form 2 reference. colossal Solar Sun Emperor boss facing left, towering crowned magma horns, roaring solar corona halo spanning behind shoulders, ornate obsidian-gold emperor armor, blazing yellow-white incandescent chest sun core, massive dual ember wing-flares. Crisp uniform 1px near-black outer outline (#1A0810) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #00FF00 pure green background. STRICTLY no green anywhere on creature, no text, no watermark, no UI frame.
```
