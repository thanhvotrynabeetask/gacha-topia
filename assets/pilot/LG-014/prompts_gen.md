# Prompts Sinh Ảnh Gốc — LG-014 (Bạch Kim Thần Long)

> Quy trình tuần tự bắt buộc: **Form 1 → duyệt DNA → dùng Form 1 làm tham chiếu sinh Form 2 → dùng Form 2 làm tham chiếu sinh Form 3**.
> **Chroma nền:** `#00FF00` phẳng tuyệt đối. Cấm hoàn toàn màu xanh lá trên thân rồng.
> **Hướng quay:** `FACING = left` (KHÔNG lật ngang hậu kỳ).

---

## Form 1 — Ấu Long Bạch Kim (`raw_form1.png`)
- `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
- Prompt:
```text
Masterpiece crisp monster-collector RPG pixel art dragon sprite, full redesign in bold-outline gacha sprite style (matching reference rendering density, NOT copying its design). Fierce noble celestial platinum dragon hatchling, dynamic asymmetric 3/4 pose facing left, clear dragon snout, sharp luminous cyan eyes with pure white glint, branching star-forged gold horns shifting to violet tips, electric-cyan crystalline mane, spread dark-indigo wings spiked with gold on top bone and high-contrast platinum-white to violet to glowing cyan jagged wing membranes, dark indigo chest armor with bright gold trim and glowing diamond core, chunky clawed limbs with gold bracers, curling S-shaped tail, 2 tiny sharp diamond sparks floating near wings. Crisp uniform 1px near-black indigo outer outline (#0B091A) enclosing silhouette, colored inner linework separating overlapping horn/wing/limb layers, hard-edged chunky 3-4 step cel shading, top-left lighting, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated centered on flat solid #00FF00 pure green background, no green anywhere on creature, no double body, no demon face, no text, no watermark, no UI frame.
```

---

## Form 2 — Bạch Kim Chiến Long (`raw_form2.png`)
- Tham chiếu đầu vào: `raw_form1.png` (CHỈ kế thừa DNA từ Form 1 mới tạo).
- `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
- Prompt:
```text
Masterpiece crisp monster-collector RPG pixel art dragon sprite, bold-outline gacha sprite style. Evolved adolescent battle dragon from Form 1 reference, taller heroic rearing stance facing left with one foreclaw raised ready to strike, much wider layered crystal wings with heavier gold spikes and 3-tier platinum-white to violet to glowing cyan jagged wing membranes, expanded flowing electric-cyan crystalline mane billowing behind neck, intricate dark-indigo armored chest with bright gold trim and larger glowing cyan diamond core, chunky clawed limbs with star-forged gold bracers, dynamic S-curving tail, 3-4 sharp diamond lightning sparks near wings. Crisp uniform 1px near-black indigo outer outline (#0B091A) enclosing silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated centered on flat solid #00FF00 pure green background, no green anywhere on creature, no double body, no demon face, no text, no watermark, no UI frame.
```

---

## Form 3 — Vĩnh Hằng Kim Long (`raw_form3.png`)
- Tham chiếu đầu vào: `raw_form2.png` (CHỈ kế thừa DNA từ Form 2 mới tạo).
- `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
- Prompt:
```text
Masterpiece crisp monster-collector RPG pixel art dragon sprite, bold-outline gacha sprite style. Final legendary evolution Eternal Platinum Divine Dragon from Form 2 reference, towering apex boss silhouette spanning full width facing left, massive majestic multi-layered wide-spread dark-indigo wings with gold bone spikes and glowing platinum-white to violet to electric-cyan membranes shedding crisp diamond dust shards, grand crown of large branching gold-to-violet horns, ornate heavy star-forged gold shoulder/chest/claw armor, radiant golden thunder halo rotating behind shoulders/chest, explosive electric-cyan and pure white specular lightning accents, long armored S-shaped tail with crystal blade tip. Crisp uniform 1px near-black indigo outer outline (#0B091A) enclosing silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated centered on flat solid #00FF00 pure green background, no green anywhere on creature, no double body, no demon face, no text, no watermark, no UI frame.
```
