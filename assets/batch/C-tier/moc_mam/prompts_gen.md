# Prompts Sinh Ảnh Gốc — Mầm Gai Nhỏ (`moc_mam`)

- **Độ hiếm:** `C • COMMON` | **Hệ:** `MOC` | **Tuyệt kỹ:** Hồi Sinh Lá Non
- **Chroma nền bắt buộc:** `#FF00FF` (Hồng cánh sen — bảo vệ lá xanh Hệ Mộc!)
- **Hướng quay:** `FACING = left` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*

---

## Form 1 — Mầm Gai Nhỏ (`raw_form1.png`)
- Target `bbox_height_ratio`: `0.50 – 0.65` (mục tiêu `~58%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Base starter form, simple readable silhouette, minimal accessories, closed mouth. cute round little sproutling standing low facing left, soft brown seed-bulb body, 2 bright lime leaves sprouting cleanly on head, gentle closed smile. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 2 — Dây Gai Rừng (`raw_form2.png`)
- Ref đầu vào: `raw_form1.png` | Target `bbox_height_ratio`: `0.70 – 0.83` (mục tiêu `~76%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. lively Forest-Thorn Vine beast swaying forward facing left, braided emerald vine arms ending in leafy hands, budding tiny golden flower crown. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```

## Form 3 — Mộc Linh Cổ (`raw_form3.png`)
- Ref đầu vào: `raw_form2.png` | Target `bbox_height_ratio`: `0.85 – 0.96` (mục tiêu `~91%`)
```text
Masterpiece crisp monster-collector RPG pixel art creature sprite (charming clean common starter monster design), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). serene Ancient Wood Spirit hovering tall facing left, layered emerald-moss flowing robe, blooming golden-amber woodland halo wreathing head, gentle drifting jade spores. Crisp uniform 1px near-black outer outline (#0C1610) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely flat solid #FF00FF pure magenta pink background. Hex codes are color values only; do not render them as text. STRICTLY no magenta, pink, or purple anywhere on creature or edges, no text, no watermark, no UI frame.
```
