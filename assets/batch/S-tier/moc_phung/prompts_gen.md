# Prompts Sinh Ảnh Gốc — Thanh Phượng Rừng Thiêng (`moc_phung`)

- **Độ hiếm:** `S • LEGENDARY` | **Hệ:** `MOC` | **Tuyệt kỹ:** Bão Bào Tử
- **Chroma nền bắt buộc:** `#FF00FF` (Hồng cánh sen — bảo vệ lá xanh Hệ Mộc!)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**

---

## Form 1 — Thanh Phượng Rừng Thiêng (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). fierce noble chibi emerald phoenix chick facing left, bright golden-amber beak, small jade crest feathers, compact layered lime-to-deep-green wings, short ribbon tail with gold seed tip, 2 tiny jade leaf-sparks. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. STRICTLY no magenta, pink, or purple anywhere on creature, no text, no watermark, no UI frame.
```

## Form 2 — Bích Vũ Tiên Điểu (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Evolved adolescent form inheriting DNA strictly from Form 1 reference. graceful soaring Jade Immortal Phoenix facing left with wings swept wide, tall triple-plume emerald-gold crest, richly layered green-and-gold primary feathers, long flowing dual ribbon tail feathers glowing lime at tips. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. STRICTLY no magenta, pink, or purple anywhere on creature, no text, no watermark, no UI frame.
```

## Form 3 — Thiên Mộc Phượng Hoàng (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite, full redesign in bold-outline gacha sprite style (chibi-fierce monster proportions, high-contrast saturated chunky color clusters, crisp silhouette separation). Final legendary boss evolution inheriting DNA strictly from Form 2 reference. magnificent apex Celestial Wood Phoenix boss facing left, vast majestic emerald-jade-gold wings filling the canvas width, radiant golden life-ring halo behind back, flowing triple royal tail plumes ending in glowing amber seed gems, swirling jade wind sparks. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO anti-aliasing blur, ZERO ground shadow, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. STRICTLY no magenta, pink, or purple anywhere on creature, no text, no watermark, no UI frame.
```
