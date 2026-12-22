#!/usr/bin/env python3
"""
LG-014 (Bạch Kim Thần Long) — Algorithmic Pixel-Snap & Automated QA Pipeline
-----------------------------------------------------------------------------
Yêu cầu: Python 3.9+, Pillow, NumPy (pip install pillow numpy)
Cách chạy: python pipeline_pixel_qa.py

Thực hiện tuần tự:
  1. Border Flood-Fill Chroma Removal (#00FF00, chỉ từ 4 biên) + 1px de-spill
  2. Grid-Aware Downsampling (tự dò bước ô pixel giả, lấy mode/medoid từng ô)
  3. Đặt vào canvas 96×96 đúng tier chiều cao & baseline y = 90 ± 2
  4. OKLab Nearest-Palette Mapping về Locked Palette (<= 32 màu) + bảo vệ #FFFFFF / #0B091A
  5. Hard Binary Alpha {0, 255} & Smart Orphan Scrubber (giữ bụi kim cương hợp lệ)
  6. Xuất lg014_form{1..3}_96.png, lg014_form{1..3}_avatar_48.png, lg014_palette.json
  7. Chạy 8 assert QA cứng & xuất qa_metrics.json + qa_zoom_sheet.png
"""

from __future__ import annotations

import json
import math
from collections import Counter, deque
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
from PIL import Image, ImageDraw

BASE_DIR = Path(__file__).resolve().parent
DNA_PATH = BASE_DIR / "creature_dna_LG-014.json"
CANVAS_SIZE = 96
AVATAR_SIZE = 48
MIN_MARGIN = 2
BASELINE_TARGET_Y = 90

DARK_OUTLINE_HEXES = {"#0B091A", "#181A3D"}
SPARK_HEXES = {"#E6FFFF", "#3EE8FF", "#1291EB", "#FFFFFF"}

TIER_CONFIG = {
    1: {"raw": "raw_form1.png", "min_h": 0.50, "max_h": 0.65, "target_h": 0.58, "avatar": (0.36, 0.33, 0.58)},
    2: {"raw": "raw_form2.png", "min_h": 0.70, "max_h": 0.83, "target_h": 0.76, "avatar": (0.34, 0.31, 0.48)},
    3: {"raw": "raw_form3.png", "min_h": 0.85, "max_h": 0.96, "target_h": 0.91, "avatar": (0.21, 0.47, 0.44)},
}


def hex_to_rgb(h: str) -> Tuple[int, int, int]:
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def rgb_to_hex(rgb: Tuple[int, int, int]) -> str:
    return f"#{rgb[0]:02X}{rgb[1]:02X}{rgb[2]:02X}"


def srgb_to_linear(c: np.ndarray) -> np.ndarray:
    c = c / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def rgb_to_oklab(rgb: np.ndarray) -> np.ndarray:
    """Chuyển mảng RGB (..., 3) uint8/float sang không gian OKLab."""
    lin = srgb_to_linear(rgb.astype(np.float64))
    r, g, b = lin[..., 0], lin[..., 1], lin[..., 2]
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = np.cbrt(l), np.cbrt(m), np.cbrt(s)
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    return np.stack([L, a, b_], axis=-1)


def rgb_to_hsv_pixel(r: int, g: int, b: int) -> Tuple[float, float, float]:
    rf, gf, bf = r / 255.0, g / 255.0, b / 255.0
    mx, mn = max(rf, gf, bf), min(rf, gf, bf)
    d = mx - mn
    if d == 0:
        h = 0.0
    elif mx == rf:
        h = (60.0 * ((gf - bf) / d)) % 360.0
    elif mx == gf:
        h = 60.0 * ((bf - rf) / d) + 120.0
    else:
        h = 60.0 * ((rf - gf) / d) + 240.0
    s = 0.0 if mx == 0 else d / mx
    return h, s, mx


def is_chroma_green(r: int, g: int, b: int) -> bool:
    h, s, v = rgb_to_hsv_pixel(r, g, b)
    return (82.0 <= h <= 158.0 and s > 0.24 and v > 0.25) or (g > r + 32 and g > b + 32 and g > 110)


def load_locked_palette() -> List[str]:
    dna = json.loads(DNA_PATH.read_text(encoding="utf-8"))
    flat: List[str] = []
    seen = set()
    for group in dna["locked_palette"].values():
        for hx in group:
            hx_u = hx.upper()
            if hx_u not in seen:
                seen.add(hx_u)
                flat.append(hx_u)
    return flat


def border_flood_remove_chroma(img: Image.Image) -> np.ndarray:
    """Chỉ flood-fill từ 4 biên ảnh đối với pixel xanh lá chroma + 1px de-spill."""
    arr = np.array(img.convert("RGBA"), dtype=np.uint8)
    h, w, _ = arr.shape
    visited = np.zeros((h, w), dtype=bool)
    bg_mask = np.zeros((h, w), dtype=bool)
    q = deque()

    def try_push(y: int, x: int) -> None:
        if 0 <= y < h and 0 <= x < w and not visited[y, x]:
            r, g, b, a = int(arr[y, x, 0]), int(arr[y, x, 1]), int(arr[y, x, 2]), int(arr[y, x, 3])
            if a < 128 or is_chroma_green(r, g, b):
                visited[y, x] = True
                bg_mask[y, x] = True
                q.append((y, x))

    for x in range(w):
        try_push(0, x)
        try_push(h - 1, x)
    for y in range(h):
        try_push(y, 0)
        try_push(y, w - 1)

    while q:
        cy, cx = q.popleft()
        try_push(cy - 1, cx)
        try_push(cy + 1, cx)
        try_push(cy, cx - 1)
        try_push(cy, cx + 1)

    arr[bg_mask, 3] = 0

    # 1px edge de-spill: chặn kênh G vượt max(R, B) sát rìa alpha
    opaque = arr[:, :, 3] >= 128
    padded = np.pad(bg_mask, 1, mode="constant", constant_values=True)
    touches_bg = (
        padded[:-2, 1:-1] | padded[2:, 1:-1] | padded[1:-1, :-2] | padded[1:-1, 2:]
    )
    edge = opaque & touches_bg
    max_rb = np.maximum(arr[:, :, 0], arr[:, :, 2])
    spill = edge & (arr[:, :, 1] > max_rb)
    arr[spill, 1] = max_rb[spill]
    return arr


def detect_block_size(arr: np.ndarray, max_step: int = 24) -> int:
    """Dò kích thước ô pixel giả thông qua chu kỳ peaks gradient ngang/dọc."""
    rgb = arr[:, :, :3].astype(np.float64)
    mask = arr[:, :, 3] >= 128
    gx = np.abs(np.diff(rgb, axis=1)).sum(axis=2)
    gy = np.abs(np.diff(rgb, axis=0)).sum(axis=2)
    gx[~(mask[:, 1:] | mask[:, :-1])] = 0
    gy[~(mask[1:, :] | mask[:-1, :])] = 0
    prof_x = gx.sum(axis=0)
    prof_y = gy.sum(axis=1)

    def best_period(prof: np.ndarray) -> Tuple[int, float]:
        best_p, best_s = 1, 0.0
        for p in range(2, min(max_step, len(prof) // 4)):
            best_off_s = max(prof[off::p].mean() for off in range(p))
            score = best_off_s / (prof.mean() + 1e-6)
            if score > best_s:
                best_s = score
                best_p = p
        return best_p, best_s

    px, sx = best_period(prof_x)
    py, sy = best_period(prof_y)
    if sx > 1.35 and sy > 1.35 and abs(px - py) <= 2:
        return int(round((px + py) / 2))
    return 1


def grid_aware_downsample(arr: np.ndarray, target_h: int) -> np.ndarray:
    """Crop bbox opaque rồi lấy mẫu thông minh (mode/medoid theo ô) về đúng chiều cao target_h."""
    ys, xs = np.where(arr[:, :, 3] >= 128)
    y0, y1 = int(ys.min()), int(ys.max()) + 1
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    crop = arr[y0:y1, x0:x1]
    ch, cw = crop.shape[:2]

    # Auto block detection trước khi scale cuối cùng
    block = detect_block_size(crop)
    if block >= 2 and ch // block >= target_h:
        gh, gw = max(1, ch // block), max(1, cw // block)
        reduced = np.zeros((gh, gw, 4), dtype=np.uint8)
        for gy in range(gh):
            for gx in range(gw):
                cell = crop[gy * block:(gy + 1) * block, gx * block:(gx + 1) * block]
                opa = cell[cell[:, :, 3] >= 128][:, :3]
                if len(opa) >= (cell.shape[0] * cell.shape[1]) * 0.4:
                    reduced[gy, gx, :3] = np.median(opa, axis=0).astype(np.uint8)
                    reduced[gy, gx, 3] = 255
        crop = reduced
        ch, cw = crop.shape[:2]

    max_w = CANVAS_SIZE - 2 * MIN_MARGIN
    scale = min(target_h / ch, max_w / cw)
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))

    # Center-weighted cell sampling: ưu tiên màu đặc sắc nét, giữ viền tối
    out = np.zeros((nh, nw, 4), dtype=np.uint8)
    for oy in range(nh):
        sy0 = int(math.floor(oy / scale))
        sy1 = max(sy0 + 1, int(math.ceil((oy + 1) / scale)))
        for ox in range(nw):
            sx0 = int(math.floor(ox / scale))
            sx1 = max(sx0 + 1, int(math.ceil((ox + 1) / scale)))
            cell = crop[sy0:min(ch, sy1), sx0:min(cw, sx1)]
            total = cell.shape[0] * cell.shape[1]
            opa = cell[cell[:, :, 3] >= 128][:, :3]
            if len(opa) >= max(1, total * 0.42):
                # Quantized median-near mode preserving sharp specular / outline
                lum = 0.299 * opa[:, 0] + 0.587 * opa[:, 1] + 0.114 * opa[:, 2]
                if (lum < 38).mean() >= 0.35:
                    idx = int(np.argmin(lum))
                    out[oy, ox, :3] = opa[idx]
                elif (lum > 246).mean() >= 0.3:
                    idx = int(np.argmax(lum))
                    out[oy, ox, :3] = opa[idx]
                else:
                    med = np.median(opa, axis=0)
                    dists = ((opa.astype(np.float64) - med) ** 2).sum(axis=1)
                    out[oy, ox, :3] = opa[int(np.argmin(dists))]
                out[oy, ox, 3] = 255
    return out


def map_to_locked_palette(arr: np.ndarray, palette_hex: List[str]) -> np.ndarray:
    """Ánh xạ từng pixel opaque sang màu gần nhất trong OKLab + bảo vệ #FFFFFF & #0B091A."""
    pal_rgb = np.array([hex_to_rgb(h) for h in palette_hex], dtype=np.uint8)
    pal_lab = rgb_to_oklab(pal_rgb)
    idx_white = palette_hex.index("#FFFFFF") if "#FFFFFF" in palette_hex else None
    idx_dark = palette_hex.index("#0B091A") if "#0B091A" in palette_hex else None

    out = arr.copy()
    mask = out[:, :, 3] >= 128
    pixels = out[mask, :3]
    px_lab = rgb_to_oklab(pixels)
    # Vectorized nearest OKLab
    diffs = px_lab[:, None, :] - pal_lab[None, :, :]
    d2 = (diffs ** 2).sum(axis=2)
    nearest = np.argmin(d2, axis=1)

    if idx_white is not None:
        nearest = np.where(px_lab[:, 0] > 0.985, idx_white, nearest)
    if idx_dark is not None:
        nearest = np.where(px_lab[:, 0] < 0.16, idx_dark, nearest)

    out[mask, :3] = pal_rgb[nearest]
    out[mask, 3] = 255
    out[~mask, 3] = 0
    return out


def smart_orphan_scrubber(arr: np.ndarray) -> np.ndarray:
    """Connected-component 8 hướng: xóa nhiễu 1px, giữ cụm bụi kim cương hợp lệ gần cánh."""
    h, w = arr.shape[:2]
    opa = arr[:, :, 3] >= 128
    labels = np.zeros((h, w), dtype=np.int32)
    comps: Dict[int, List[Tuple[int, int]]] = {}
    cid = 0
    for y in range(h):
        for x in range(w):
            if opa[y, x] and labels[y, x] == 0:
                cid += 1
                q = deque([(y, x)])
                labels[y, x] = cid
                pts = []
                while q:
                    cy, cx = q.popleft()
                    pts.append((cy, cx))
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            if dy == 0 and dx == 0:
                                continue
                            ny, nx = cy + dy, cx + dx
                            if 0 <= ny < h and 0 <= nx < w and opa[ny, nx] and labels[ny, nx] == 0:
                                labels[ny, nx] = cid
                                q.append((ny, nx))
                comps[cid] = pts

    if not comps:
        return arr
    main_id = max(comps, key=lambda k: len(comps[k]))
    main_pts = np.array(comps[main_id], dtype=np.float64)

    out = arr.copy()
    for k, pts in comps.items():
        if k == main_id or len(pts) >= 4:
            continue
        hexes = {rgb_to_hex(tuple(int(v) for v in arr[py, px, :3])) for py, px in pts}
        # Tính khoảng cách tới thân chính
        p_arr = np.array(pts, dtype=np.float64)
        min_dist = min(
            float(np.sqrt(((main_pts - p) ** 2).sum(axis=1)).min()) for p in p_arr
        )
        is_valid_spark = bool(hexes & SPARK_HEXES) and min_dist <= 10.0
        if not is_valid_spark:
            for py, px in pts:
                out[py, px, 3] = 0
    return out


def place_on_canvas(sprite: np.ndarray) -> np.ndarray:
    sh, sw = sprite.shape[:2]
    canvas = np.zeros((CANVAS_SIZE, CANVAS_SIZE, 4), dtype=np.uint8)
    x0 = (CANVAS_SIZE - sw) // 2
    y0 = max(MIN_MARGIN, min(CANVAS_SIZE - MIN_MARGIN - sh, BASELINE_TARGET_Y - sh + 1))
    canvas[y0:y0 + sh, x0:x0 + sw] = sprite
    return canvas


def enforce_outer_outline(canvas: np.ndarray) -> np.ndarray:
    """Đảm bảo viền ngoài #0B091A đậm liên tục nếu pixel biên rách do downsample."""
    out = canvas.copy()
    opa = out[:, :, 3] >= 128
    padded = np.pad(opa, 1, mode="constant", constant_values=False)
    adj_bg = (
        ~padded[:-2, 1:-1] | ~padded[2:, 1:-1] | ~padded[1:-1, :-2] | ~padded[1:-1, 2:]
    )
    border = opa & adj_bg
    dark_rgb = np.array(hex_to_rgb("#0B091A"), dtype=np.uint8)
    ys, xs = np.where(border)
    for y, x in zip(ys, xs):
        hx = rgb_to_hex(tuple(int(v) for v in out[y, x, :3]))
        if hx in SPARK_HEXES:
            continue
        if hx not in DARK_OUTLINE_HEXES:
            out[y, x, :3] = dark_rgb
    return out


def make_avatar(canvas: np.ndarray, size: int = AVATAR_SIZE) -> Image.Image:
    """Crop cận đầu/mắt/sừng (top-left biased vì FACING = left) tỷ lệ 1:1 -> NEAREST 48×48."""
    ys, xs = np.where(canvas[:, :, 3] >= 128)
    y0, y1 = int(ys.min()), int(ys.max()) + 1
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    bh = y1 - y0
    side = max(24, min(CANVAS_SIZE, int(round(bh * 0.52))))
    # Center focus around upper-left quadrant of sprite bbox
    cy = y0 + int(round(bh * 0.30))
    cx = x0 + int(round((x1 - x0) * 0.36))
    top = max(0, min(CANVAS_SIZE - side, cy - side // 2))
    left = max(0, min(CANVAS_SIZE - side, cx - side // 2))
    crop = Image.fromarray(canvas[top:top + side, left:left + side], mode="RGBA")
    return crop.resize((size, size), resample=Image.Resampling.NEAREST)


def compute_metrics(canvas: np.ndarray, palette_set: set) -> Dict:
    opa = canvas[:, :, 3] >= 128
    ys, xs = np.where(opa)
    y0, y1 = int(ys.min()), int(ys.max())
    x0, x1 = int(xs.min()), int(xs.max())
    margins = {
        "top": y0,
        "bottom": CANVAS_SIZE - 1 - y1,
        "left": x0,
        "right": CANVAS_SIZE - 1 - x1,
    }
    colors = Counter(
        rgb_to_hex(tuple(int(v) for v in canvas[y, x, :3]))
        for y, x in zip(ys, xs)
    )
    padded = np.pad(opa, 1, mode="constant", constant_values=False)
    adj_bg = (
        ~padded[:-2, 1:-1] | ~padded[2:, 1:-1] | ~padded[1:-1, :-2] | ~padded[1:-1, 2:]
    )
    bys, bxs = np.where(opa & adj_bg)
    dark_cnt = sum(
        1 for y, x in zip(bys, bxs)
        if rgb_to_hex(tuple(int(v) for v in canvas[y, x, :3])) in DARK_OUTLINE_HEXES
    )
    return {
        "size": [canvas.shape[1], canvas.shape[0]],
        "alpha_values": sorted(int(v) for v in np.unique(canvas[:, :, 3])),
        "margins": margins,
        "bbox": [x0, y0, x1, y1],
        "bbox_height_ratio": round((y1 - y0 + 1) / CANVAS_SIZE, 4),
        "baseline_y": y1,
        "unique_opaque_colors": len(colors),
        "colors_all_in_locked_palette": set(colors.keys()).issubset(palette_set),
        "has_chroma_green": "#00FF00" in colors,
        "outer_outline_dark_ratio": round(dark_cnt / max(1, len(bys)), 4),
        "specular_white_pixels": colors.get("#FFFFFF", 0),
        "color_counts": dict(colors.most_common()),
    }


def normalized_silhouette_iou(a: np.ndarray, b: np.ndarray, norm_size: int = 64) -> float:
    def norm(arr: np.ndarray) -> np.ndarray:
        mask = (arr[:, :, 3] >= 128).astype(np.uint8) * 255
        ys, xs = np.where(mask > 0)
        crop = Image.fromarray(mask[ys.min():ys.max() + 1, xs.min():xs.max() + 1])
        return np.array(crop.resize((norm_size, norm_size), resample=Image.Resampling.NEAREST)) > 0

    ma, mb = norm(a), norm(b)
    inter = int((ma & mb).sum())
    union = int((ma | mb).sum())
    return round(inter / max(1, union), 4)


def make_checker(w: int, h: int, cell: int = 8) -> Image.Image:
    im = Image.new("RGBA", (w, h))
    px = im.load()
    for y in range(h):
        for x in range(w):
            c = (204, 204, 204, 255) if ((x // cell) + (y // cell)) % 2 == 0 else (240, 240, 240, 255)
            px[x, y] = c
    return im


def build_zoom_sheet(forms: Dict[int, np.ndarray], out_path: Path) -> None:
    scale = 3
    cell_w = CANVAS_SIZE * scale + 24
    cell_h = CANVAS_SIZE * scale + 24
    cols = 3
    rows = 5  # Night, Parchment, Checker, Silhouette, 1px Grid
    sheet = Image.new("RGBA", (cols * cell_w + 180, rows * cell_h + 60), (20, 16, 30, 255))
    draw = ImageDraw.Draw(sheet)
    labels = ["Night #121A30", "Parchment #F5ECD8", "Checker (alpha)", "Silhouette #111827", "1px Grid (3x)"]

    for r_idx, lbl in enumerate(labels):
        y0 = 40 + r_idx * cell_h
        draw.text((16, y0 + cell_h // 2 - 6), lbl, fill=(244, 232, 198, 255))
        for c_idx, form in enumerate([1, 2, 3]):
            x0 = 170 + c_idx * cell_w
            if r_idx == 0:
                draw.text((x0 + 10, 14), f"Form {form} (96px @ {scale}x)", fill=(255, 224, 102, 255))
            if r_idx == 0:
                bg = Image.new("RGBA", (CANVAS_SIZE * scale, CANVAS_SIZE * scale), (18, 26, 48, 255))
            elif r_idx in (1, 3):
                bg = Image.new("RGBA", (CANVAS_SIZE * scale, CANVAS_SIZE * scale), (245, 236, 216, 255))
            else:
                bg = make_checker(CANVAS_SIZE * scale, CANVAS_SIZE * scale, 12)

            arr = forms[form]
            if r_idx == 3:
                sil = arr.copy()
                sil[sil[:, :, 3] >= 128, :3] = (17, 24, 39)
                spr = Image.fromarray(sil, "RGBA")
            else:
                spr = Image.fromarray(arr, "RGBA")

            bg.alpha_composite(spr.resize((CANVAS_SIZE * scale, CANVAS_SIZE * scale), Image.Resampling.NEAREST))
            if r_idx == 4:
                gd = ImageDraw.Draw(bg)
                for g in range(0, CANVAS_SIZE * scale, scale):
                    gd.line([(g, 0), (g, CANVAS_SIZE * scale)], fill=(255, 255, 255, 42))
                    gd.line([(0, g), (CANVAS_SIZE * scale, g)], fill=(255, 255, 255, 42))
            sheet.alpha_composite(bg, (x0, y0))

    sheet.save(out_path)


def main() -> None:
    palette_hex = load_locked_palette()
    palette_set = set(palette_hex)
    forms: Dict[int, np.ndarray] = {}
    metrics_per_form: Dict[str, Dict] = {}
    total_counts = Counter()

    for form, cfg in TIER_CONFIG.items():
        raw_path = BASE_DIR / cfg["raw"]
        if not raw_path.exists():
            raise FileNotFoundError(f"Thiếu file ảnh gốc: {raw_path}")
        raw_img = Image.open(raw_path)
        clean = border_flood_remove_chroma(raw_img)
        target_px = int(round(CANVAS_SIZE * cfg["target_h"]))
        down = grid_aware_downsample(clean, target_px)
        mapped = map_to_locked_palette(down, palette_hex)
        scrubbed = smart_orphan_scrubber(mapped)
        placed = place_on_canvas(scrubbed)
        outlined = enforce_outer_outline(placed)
        forms[form] = outlined

        Image.fromarray(outlined, "RGBA").save(BASE_DIR / f"lg014_form{form}_96.png")
        make_avatar(outlined, AVATAR_SIZE).save(BASE_DIR / f"lg014_form{form}_avatar_48.png")

        m = compute_metrics(outlined, palette_set)
        metrics_per_form[f"form{form}"] = m
        total_counts.update(m["color_counts"])

    # Palette report
    palette_out = {
        "locked_palette_count": len(palette_hex),
        "used_colors_count": len(total_counts),
        "colors": [{"hex": hx, "pixels_total": cnt} for hx, cnt in total_counts.most_common()],
    }
    (BASE_DIR / "lg014_palette.json").write_text(json.dumps(palette_out, indent=2), encoding="utf-8")

    # Evolution IoU & baseline spread
    iou_12 = normalized_silhouette_iou(forms[1], forms[2])
    iou_23 = normalized_silhouette_iou(forms[2], forms[3])
    baselines = [metrics_per_form[f"form{f}"]["baseline_y"] for f in (1, 2, 3)]
    baseline_spread = max(baselines) - min(baselines)

    report = {
        "forms": metrics_per_form,
        "baseline_spread_px": baseline_spread,
        "silhouette_iou": {"form1_vs_form2": iou_12, "form2_vs_form3": iou_23},
        "assertions": {},
    }

    # 8 HARD ASSERTS
    for form, cfg in TIER_CONFIG.items():
        m = metrics_per_form[f"form{form}"]
        assert m["size"] == [96, 96], f"Form {form} size != 96x96"
        assert set(m["alpha_values"]).issubset({0, 255}), f"Form {form} alpha không nhị phân"
        assert all(v >= MIN_MARGIN for v in m["margins"].values()), f"Form {form} thiếu margin: {m['margins']}"
        assert cfg["min_h"] <= m["bbox_height_ratio"] <= cfg["max_h"], (
            f"Form {form} bbox_height_ratio={m['bbox_height_ratio']} ngoài [{cfg['min_h']}, {cfg['max_h']}]"
        )
        assert m["unique_opaque_colors"] <= 32, f"Form {form} > 32 màu"
        assert m["colors_all_in_locked_palette"] and not m["has_chroma_green"], f"Form {form} lệch Locked Palette"
        assert m["outer_outline_dark_ratio"] >= 0.70, f"Form {form} outline tối {m['outer_outline_dark_ratio']} < 0.70"

    assert baseline_spread <= 4, f"Baseline lệch {baseline_spread}px > 4px"
    assert iou_12 < 0.75, f"IoU F1↔F2 = {iou_12} >= 0.75"
    assert iou_23 < 0.75, f"IoU F2↔F3 = {iou_23} >= 0.75"

    report["assertions"] = {
        "1_canvas_96x96": "PASS",
        "2_binary_alpha": "PASS",
        "3_safe_margin_ge_2": "PASS",
        "4_tier_bbox_height": "PASS",
        "5_locked_palette_le_32": "PASS",
        "6_outer_outline_ge_70pct": "PASS",
        "7_baseline_spread_le_4px": "PASS",
        "8_evolution_iou_lt_0_75": "PASS",
    }
    (BASE_DIR / "qa_metrics.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    build_zoom_sheet(forms, BASE_DIR / "qa_zoom_sheet.png")
    print("ALL 8 QA ASSERTS PASSED!", json.dumps(report["assertions"], indent=2))


if __name__ == "__main__":
    main()
