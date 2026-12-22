#!/usr/bin/env node
/**
 * GACHA TOPIA — MULTI-TIER BATCH SPRITE PIPELINE (S / A / B / C...)
 * -----------------------------------------------------------------
 * Chạy bằng Node.js + sharp (có sẵn trong node_modules, KHÔNG cần Python).
 * Tự động đổi nền chroma:
 *   - Hệ MỘC (moc): Hồng cánh sen #FF00FF (bảo vệ lá xanh trên thân!)
 *   - 4 hệ còn lại (kim, thuy, hoa, tho): Xanh lá #00FF00
 *
 * Cách dùng:
 *   node scripts/batch_sprite_pipeline.mjs --init                      # Idempotent: khởi tạo khung còn thiếu, KHÔNG ghi đè S-tier cũ
 *   node scripts/batch_sprite_pipeline.mjs --all                       # Quét tất cả <TIER>-tier/ (bỏ qua êm nếu thiếu raw)
 *   node scripts/batch_sprite_pipeline.mjs --tier A                    # Chỉ chạy 1 tier (S | A | B | C...)
 *   node scripts/batch_sprite_pipeline.mjs --id hoa_de                 # Chỉ chạy 1 con
 *   node scripts/batch_sprite_pipeline.mjs --force                     # Ép chạy lại kể cả con đã QA PASS
 *   node scripts/batch_sprite_pipeline.mjs --all --sync-game           # Copy các con QA PASS đủ 6 file sang public/sprites/
 *   node scripts/batch_sprite_pipeline.mjs --all --sync-game --wire-json  # + gắn stageSprites/stageAvatars vào creatures.json
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { EXTRA_SPECIES_DESIGN, SPECIAL_NOTES } from "./batch_species_designs.mjs";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = process.cwd();
const CREATURES_PATH = path.join(ROOT, "src/data/creatures.json");
const BATCH_DIR = path.join(ROOT, "assets/batch");
const ALL_MANIFEST_PATH = path.join(BATCH_DIR, "all_tiers_manifest.json");
const DASHBOARD_PATH = path.join(BATCH_DIR, "progress_dashboard.html");
const PUBLIC_SPRITES = path.join(ROOT, "public/sprites");

const CANVAS = 96;
const AVATAR = 48;
const MIN_MARGIN = 2;
const BASELINE_Y = 90;

const TIERS = {
  1: { raw: "raw_form1.png", minH: 0.50, maxH: 0.65, targetH: 0.58, avatarCx: 0.36, avatarCy: 0.33, avatarSide: 0.56 },
  2: { raw: "raw_form2.png", minH: 0.70, maxH: 0.83, targetH: 0.76, avatarCx: 0.34, avatarCy: 0.31, avatarSide: 0.48 },
  3: { raw: "raw_form3.png", minH: 0.85, maxH: 0.96, targetH: 0.91, avatarCx: 0.25, avatarCy: 0.42, avatarSide: 0.46 },
};

const RARITY_ORDER = ["S", "A", "B", "C"];
const RARITY_LABEL = {
  S: "S • LEGENDARY",
  A: "A • EPIC",
  B: "B • RARE",
  C: "C • COMMON",
};

// ==================== ELEMENT LOCKED PALETTES (<= 28 màu / hệ) ====================
const ELEMENT_PALETTES = {
  kim: {
    chroma: "#00FF00",
    chromaMode: "green",
    darkOutline: ["#0B091A", "#181A3D"],
    sparkHexes: ["#E6FFFF", "#3EE8FF", "#1291EB", "#FFFFFF"],
    groups: {
      outline_outer: ["#0B091A"],
      inner_line_dark: ["#1F2852"],
      inner_line_soft: ["#525B85"],
      primary_body: ["#F4F8FF", "#D6E5FF", "#96B6E8", "#5A7CB5", "#36477C", "#202752"],
      armor_dark: ["#181A3D", "#272B59", "#3D457E"],
      accent_gold: ["#FFF4A8", "#FFCB2E", "#EB851C", "#A14222", "#5E231D"],
      energy: ["#E6FFFF", "#3EE8FF", "#1291EB", "#1356B5"],
      tip_accent: ["#C288FF", "#793CE0", "#4B1F8F"],
      specular_pop: ["#FFFFFF"],
    },
  },
  moc: {
    chroma: "#FF00FF",
    chromaMode: "magenta",
    darkOutline: ["#0C1610", "#162A1B"],
    sparkHexes: ["#EEFFD6", "#A3FF66", "#FFE87A", "#FFFFFF"],
    groups: {
      outline_outer: ["#0C1610"],
      inner_line_dark: ["#1C3B24"],
      inner_line_soft: ["#416E44"],
      foliage: ["#D9FF9E", "#8AE854", "#46B83E", "#248036", "#164F29", "#0E301E"],
      bark_wood: ["#E6B87A", "#B07542", "#7A4829", "#4D2918", "#2B160F"],
      jade_energy: ["#EEFFD6", "#A3FF66", "#3EDB84", "#179162"],
      amber_gold: ["#FFF2A6", "#FFD038", "#DE8821", "#9C4A19"],
      scarlet_cap: ["#D94A2B", "#A32E1A"],
      specular_pop: ["#FFFFFF"],
    },
  },
  thuy: {
    chroma: "#00FF00",
    chromaMode: "green",
    darkOutline: ["#081024", "#132247"],
    sparkHexes: ["#E6FFFF", "#63F2FF", "#28B8FF", "#FFFFFF"],
    groups: {
      outline_outer: ["#081024"],
      inner_line_dark: ["#143263"],
      inner_line_soft: ["#386799"],
      water_crystal: ["#E8FAFF", "#B0E4FF", "#61B8F5", "#2B7DD4", "#18499C", "#0E2761"],
      deep_coral: ["#12214A", "#223A78", "#3D5BA6"],
      ice_energy: ["#E6FFFF", "#63F2FF", "#28B8FF", "#1472C4"],
      trident_gold: ["#FFF0A6", "#FFCB3D", "#E08924", "#99481B"],
      violet_tide: ["#C79BFF", "#8347E8", "#4D2191"],
      specular_pop: ["#FFFFFF"],
    },
  },
  hoa: {
    chroma: "#00FF00",
    chromaMode: "green",
    darkOutline: ["#1A0810", "#301219"],
    sparkHexes: ["#FFF8B8", "#FFCB38", "#FF7B24", "#FFFFFF"],
    groups: {
      outline_outer: ["#1A0810"],
      inner_line_dark: ["#4A141E"],
      inner_line_soft: ["#7A3132"],
      obsidian_armor: ["#1E1524", "#382438", "#5E394C"],
      crimson_scale: ["#FF9E7A", "#F05635", "#C42525", "#871422", "#4E0B1A"],
      solar_flame: ["#FFF8B8", "#FFDB4D", "#FF8F24", "#E64C1E", "#9E1F1A"],
      ash_gold: ["#FFE89E", "#F5A82C", "#BA611A", "#6E2E14"],
      ember_accent: ["#FFADFA", "#D94CFF"],
      specular_pop: ["#FFFFFF"],
    },
  },
  tho: {
    chroma: "#00FF00",
    chromaMode: "green",
    darkOutline: ["#17100B", "#2B1D14"],
    sparkHexes: ["#FFF4B8", "#FFD04A", "#FF9A2E", "#FFFFFF"],
    groups: {
      outline_outer: ["#17100B"],
      inner_line_dark: ["#3D291C"],
      inner_line_soft: ["#6B4E38"],
      stone_body: ["#F0DFC2", "#CFAF84", "#9E7850", "#6E4F33", "#453020", "#2A1C15"],
      slate_armor: ["#2E262B", "#4C4044", "#73615C"],
      amber_core: ["#FFF4B8", "#FFD04A", "#F28B1D", "#B85118", "#6B2814"],
      rune_glow: ["#FFE88A", "#FFAE33", "#C76B1E"],
      crystal_bronze: ["#D48E50", "#915329"],
      specular_pop: ["#FFFFFF"],
    },
  },
};

function getTierFolder(rarity) {
  return path.join(BATCH_DIR, `${rarity.toUpperCase()}-tier`);
}

function getTierManifestPath(rarity) {
  return path.join(BATCH_DIR, `${rarity.toLowerCase()}_tier_manifest.json`);
}

function getPaletteForElement(element) {
  return ELEMENT_PALETTES[element] || ELEMENT_PALETTES.kim;
}

// ==================== HELPERS ====================
function hexToRgb(h) {
  const s = h.replace("#", "");
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
}
function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0").toUpperCase()).join("");
}
function srgbToLin(c) {
  const f = c / 255;
  return f <= 0.04045 ? f / 12.92 : Math.pow((f + 0.055) / 1.055, 2.4);
}
function rgbToOklab(r, g, b) {
  const rl = srgbToLin(r), gl = srgbToLin(g), bl = srgbToLin(b);
  const l = Math.cbrt(0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl);
  const m = Math.cbrt(0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl);
  const s = Math.cbrt(0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
}
function rgbToHsv(r, g, b) {
  const rf = r / 255, gf = g / 255, bf = b / 255;
  const mx = Math.max(rf, gf, bf), mn = Math.min(rf, gf, bf);
  const d = mx - mn;
  let h = 0;
  if (d !== 0) {
    if (mx === rf) h = (60 * ((gf - bf) / d) + 360) % 360;
    else if (mx === gf) h = 60 * ((bf - rf) / d) + 120;
    else h = 60 * ((rf - gf) / d) + 240;
  }
  const s = mx === 0 ? 0 : d / mx;
  return [h, s, mx];
}

function isChromaPixel(r, g, b, chromaMode) {
  const [h, s, v] = rgbToHsv(r, g, b);
  if (chromaMode === "magenta") {
    return (h >= 270 && h <= 335 && s > 0.24 && v > 0.25) || (r > g + 40 && b > g + 40 && r > 110 && b > 110);
  }
  return (h >= 82 && h <= 158 && s > 0.24 && v > 0.25) || (g > r + 32 && g > b + 32 && g > 110);
}

function despillPixel(data, i, chromaMode) {
  if (chromaMode === "magenta") {
    const g = data[i + 1];
    if (data[i] > g + 25 && data[i + 2] > g + 25) {
      data[i] = Math.round((data[i] + g) / 2);
      data[i + 2] = Math.round((data[i + 2] + g) / 2);
    }
    const [h, s, v] = rgbToHsv(data[i], data[i + 1], data[i + 2]);
    if (h >= 268 && h <= 338 && s > 0.22 && v > 0.35) data[i + 3] = 0;
  } else {
    const maxRB = Math.max(data[i], data[i + 2]);
    if (data[i + 1] > maxRB) data[i + 1] = maxRB;
    const [h, s, v] = rgbToHsv(data[i], data[i + 1], data[i + 2]);
    if (h >= 78 && h <= 162 && s > 0.18 && v > 0.35) data[i + 3] = 0;
  }
}

function getFallbackDesign(creature) {
  const [e1, e2, e3] = creature.evolutions.map((e) => e.name);
  return {
    f1: `compact young ${creature.name} (${e1}) facing left, minimalist silhouette inspired by "${creature.lore}", small minimal features, closed mouth, 1 tiny glint`,
    f2: `stronger evolved ${e2} facing left, active battle stance with light armor/crest accents fitting ${creature.element} element`,
    f3: `grand apex ${e3} (${creature.rarity}-tier) facing left in a dramatically different soaring or rearing silhouette from Form 1-2, ornate elemental accents matching ${creature.skill.name}`,
  };
}

function buildPromptText(creature, formNum, design, palCfg) {
  const chromaName =
    palCfg.chromaMode === "magenta"
      ? "flat solid #FF00FF pure magenta pink background"
      : "flat solid #00FF00 pure green background";
  const forbidColor =
    palCfg.chromaMode === "magenta"
      ? "no magenta, pink, or purple anywhere on creature or edges"
      : "no green anywhere on creature or effects";
  const outlineHex = palCfg.groups.outline_outer[0];
  const stageDesc = formNum === 1 ? design.f1 : formNum === 2 ? design.f2 : design.f3;
  const rarityStyle =
    creature.rarity === "S"
      ? "apex legendary boss majesty"
      : creature.rarity === "A"
        ? "high-grade epic champion presence"
        : creature.rarity === "B"
          ? "crisp agile rare monster design"
          : "charming clean common starter monster design";
  const evoPrefix =
    formNum === 1
      ? "Base starter form, simple readable silhouette, minimal accessories, closed mouth. "
      : formNum === 2
        ? "Evolved Form 2 inheriting DNA from Form 1 reference, clearly upgraded stance and moderate new accessories. "
        : "Final Form 3 evolution inheriting color/DNA from Form 2 reference, DRAMATICALLY DIFFERENT silhouette and pose from Form 1 and Form 2 (no copy-paste stance). ";

  return `Masterpiece crisp monster-collector RPG pixel art creature sprite (${rarityStyle}), bold-outline gacha sprite style, chunky high-contrast color clusters, crisp silhouette separation. ${evoPrefix}${stageDesc}. Crisp uniform 1px near-black outer outline (${outlineHex}) enclosing entire silhouette, colored inner linework separating overlapping layers, hard-edged chunky 3-4 step cel shading, top-left lighting, tiny pure white specular glints, ZERO gradients, ZERO dithering noise, ZERO blurry anti-aliasing, ZERO ground shadow, facing left, completely isolated and centered with generous margin on a completely ${chromaName}. Hex codes are color values only; do not render them as text. STRICTLY ${forbidColor}, no text, no watermark, no UI frame.`;
}

function generatePromptsMd(creature, design, palCfg) {
  const special = SPECIAL_NOTES[creature.id];
  const warnBlock = special ? `\n> **Lưu ý riêng loài này:** ${special}\n` : "";
  return `# Prompts Sinh Ảnh Gốc — ${creature.name} (\`${creature.id}\`)

- **Độ hiếm:** \`${RARITY_LABEL[creature.rarity] || creature.rarity}\` | **Hệ:** \`${creature.element.toUpperCase()}\` | **Tuyệt kỹ:** ${creature.skill.name}
- **Chroma nền bắt buộc:** \`${palCfg.chroma}\` (${palCfg.chromaMode === "magenta" ? "Hồng cánh sen — bảo vệ lá xanh Hệ Mộc!" : "Xanh lá chuẩn"})
- **Hướng quay:** \`FACING = left\` (không lật ngang hậu kỳ)
- **Thứ tự sinh:** **Form 1 → duyệt DNA → dùng Form 1 làm ref sinh Form 2 → dùng Form 2 làm ref sinh Form 3**
- **Chống lặp dáng:** *Nếu F2/F3 bị lặp dáng khi gen thì bỏ ảnh ref cũ và sinh lại tư thế mới.*
${warnBlock}
---

## Form 1 — ${creature.evolutions[0].name} (\`raw_form1.png\`)
- Target \`bbox_height_ratio\`: \`0.50 – 0.65\` (mục tiêu \`~58%\`)
\`\`\`text
${buildPromptText(creature, 1, design, palCfg)}
\`\`\`

## Form 2 — ${creature.evolutions[1].name} (\`raw_form2.png\`)
- Ref đầu vào: \`raw_form1.png\` | Target \`bbox_height_ratio\`: \`0.70 – 0.83\` (mục tiêu \`~76%\`)
\`\`\`text
${buildPromptText(creature, 2, design, palCfg)}
\`\`\`

## Form 3 — ${creature.evolutions[2].name} (\`raw_form3.png\`)
- Ref đầu vào: \`raw_form2.png\` | Target \`bbox_height_ratio\`: \`0.85 – 0.96\` (mục tiêu \`~91%\`)
\`\`\`text
${buildPromptText(creature, 3, design, palCfg)}
\`\`\`
`;
}

// ==================== IMAGE PROCESSING ====================
function removeChroma(data, w, h, chromaMode) {
  const out = new Uint8Array(data);
  const visited = new Uint8Array(w * h);
  const bg = new Uint8Array(w * h);
  const qx = new Int32Array(w * h);
  const qy = new Int32Array(w * h);
  let head = 0, tail = 0;

  function push(x, y) {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const p = y * w + x;
    if (visited[p]) return;
    const i = p * 4;
    if (out[i + 3] < 128 || isChromaPixel(out[i], out[i + 1], out[i + 2], chromaMode)) {
      visited[p] = 1; bg[p] = 1; qx[tail] = x; qy[tail] = y; tail++;
    }
  }
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (head < tail) {
    const cx = qx[head], cy = qy[head]; head++;
    push(cx - 1, cy); push(cx + 1, cy); push(cx, cy - 1); push(cx, cy + 1);
  }
  for (let p = 0; p < w * h; p++) if (bg[p]) out[p * 4 + 3] = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      if (bg[p]) continue;
      let near = false;
      for (let dy = -1; dy <= 1 && !near; dy++) {
        for (let dx = -1; dx <= 1 && !near; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h || bg[ny * w + nx]) near = true;
        }
      }
      if (near) despillPixel(out, p * 4, chromaMode);
    }
  }
  return out;
}

function dropWatermarkComponents(data, w, h, chromaMode) {
  const out = new Uint8Array(data);
  const label = new Int32Array(w * h);
  const comps = [];
  let cid = 0;
  const qx = new Int32Array(w * h);
  const qy = new Int32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const p = y * w + x;
      if (out[p * 4 + 3] >= 128 && label[p] === 0) {
        cid++;
        let head = 0, tail = 0;
        label[p] = cid; qx[tail] = x; qy[tail] = y; tail++;
        let minX = x, minY = y, sumR = 0, sumG = 0, sumB = 0;
        while (head < tail) {
          const cx = qx[head], cy = qy[head]; head++;
          const ci = (cy * w + cx) * 4;
          sumR += out[ci]; sumG += out[ci + 1]; sumB += out[ci + 2];
          if (cx < minX) minX = cx; if (cy < minY) minY = cy;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const nx = cx + dx, ny = cy + dy;
              if (nx >= 0 && ny >= 0 && nx < w && ny < h) {
                const np = ny * w + nx;
                if (out[np * 4 + 3] >= 128 && label[np] === 0) {
                  label[np] = cid; qx[tail] = nx; qy[tail] = ny; tail++;
                }
              }
            }
          }
        }
        comps.push({ cid, count: tail, minX, minY, avgR: sumR / tail, avgG: sumG / tail, avgB: sumB / tail });
      }
    }
  }
  if (!comps.length) return out;
  const main = comps.reduce((a, b) => (b.count > a.count ? b : a));
  const drops = new Set();
  for (const c of comps) {
    if (c.cid === main.cid) continue;
    const isChromaTint =
      chromaMode === "magenta"
        ? c.avgR > c.avgG + 25 && c.avgB > c.avgG + 25
        : c.avgG > c.avgR + 18 && c.avgG > c.avgB + 18;
    const isCorner = c.minX > w * 0.78 && c.minY > h * 0.78;
    if (isChromaTint || (isCorner && c.count < main.count * 0.05) || c.count < 8) drops.add(c.cid);
  }
  if (drops.size) {
    for (let p = 0; p < w * h; p++) if (drops.has(label[p])) out[p * 4 + 3] = 0;
  }
  return out;
}

function getBbox(data, w, h) {
  let minX = w, maxX = -1, minY = h, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] >= 128) {
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
  }
  return { minX, maxX, minY, maxY, cw: maxX - minX + 1, ch: maxY - minY + 1 };
}

function detectBlockSize(crop, cw, ch) {
  const gx = new Float64Array(Math.max(1, cw - 1));
  const gy = new Float64Array(Math.max(1, ch - 1));
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw - 1; x++) {
      const i = (y * cw + x) * 4, j = i + 4;
      if (crop[i + 3] >= 128 || crop[j + 3] >= 128) {
        gx[x] += Math.abs(crop[i] - crop[j]) + Math.abs(crop[i + 1] - crop[j + 1]) + Math.abs(crop[i + 2] - crop[j + 2]);
      }
    }
  }
  for (let y = 0; y < ch - 1; y++) {
    for (let x = 0; x < cw; x++) {
      const i = (y * cw + x) * 4, j = i + cw * 4;
      if (crop[i + 3] >= 128 || crop[j + 3] >= 128) {
        gy[y] += Math.abs(crop[i] - crop[j]) + Math.abs(crop[i + 1] - crop[j + 1]) + Math.abs(crop[i + 2] - crop[j + 2]);
      }
    }
  }
  function bestPeriod(prof) {
    const mean = prof.reduce((s, v) => s + v, 0) / prof.length + 1e-6;
    let bestP = 1, bestScore = 0;
    for (let p = 2; p <= Math.min(20, Math.floor(prof.length / 8)); p++) {
      let bestOff = 0;
      for (let off = 0; off < p; off++) {
        let sum = 0, cnt = 0;
        for (let k = off; k < prof.length; k += p) { sum += prof[k]; cnt++; }
        if (cnt && sum / cnt > bestOff) bestOff = sum / cnt;
      }
      const sc = bestOff / mean;
      if (sc > bestScore) { bestScore = sc; bestP = p; }
    }
    return [bestP, bestScore];
  }
  const [px, sx] = bestPeriod(gx);
  const [py, sy] = bestPeriod(gy);
  return sx > 1.35 && sy > 1.35 && Math.abs(px - py) <= 2 ? Math.round((px + py) / 2) : 1;
}

function downsampleGridAware(data, w, h, targetH) {
  const bb = getBbox(data, w, h);
  let crop = new Uint8Array(bb.cw * bb.ch * 4);
  for (let y = 0; y < bb.ch; y++) {
    const src = ((bb.minY + y) * w + bb.minX) * 4;
    crop.set(data.subarray(src, src + bb.cw * 4), y * bb.cw * 4);
  }
  let cw = bb.cw, ch = bb.ch;
  const block = detectBlockSize(crop, cw, ch);
  if (block >= 2 && Math.floor(ch / block) >= targetH) {
    const gw = Math.max(1, Math.floor(cw / block)), gh = Math.max(1, Math.floor(ch / block));
    const red = new Uint8Array(gw * gh * 4);
    for (let gy = 0; gy < gh; gy++) {
      for (let gx = 0; gx < gw; gx++) {
        const rs = [], gs = [], bs = [];
        for (let dy = 0; dy < block; dy++) {
          for (let dx = 0; dx < block; dx++) {
            const i = ((gy * block + dy) * cw + (gx * block + dx)) * 4;
            if (crop[i + 3] >= 128) { rs.push(crop[i]); gs.push(crop[i + 1]); bs.push(crop[i + 2]); }
          }
        }
        if (rs.length >= block * block * 0.4) {
          rs.sort((a, b) => a - b); gs.sort((a, b) => a - b); bs.sort((a, b) => a - b);
          const m = rs.length >> 1, oi = (gy * gw + gx) * 4;
          red[oi] = rs[m]; red[oi + 1] = gs[m]; red[oi + 2] = bs[m]; red[oi + 3] = 255;
        }
      }
    }
    crop = red; cw = gw; ch = gh;
  }

  const maxW = CANVAS - 2 * MIN_MARGIN;
  const scale = Math.min(targetH / ch, maxW / cw);
  const nw = Math.max(1, Math.round(cw * scale));
  const nh = Math.max(1, Math.round(ch * scale));
  const out = new Uint8Array(nw * nh * 4);

  for (let oy = 0; oy < nh; oy++) {
    const sy0 = Math.floor(oy / scale), sy1 = Math.min(ch, Math.max(sy0 + 1, Math.ceil((oy + 1) / scale)));
    for (let ox = 0; ox < nw; ox++) {
      const sx0 = Math.floor(ox / scale), sx1 = Math.min(cw, Math.max(sx0 + 1, Math.ceil((ox + 1) / scale)));
      const samples = []; let total = 0;
      for (let sy = sy0; sy < sy1; sy++) {
        for (let sx = sx0; sx < sx1; sx++) {
          total++;
          const i = (sy * cw + sx) * 4;
          if (crop[i + 3] >= 128) {
            const r = crop[i], g = crop[i + 1], b = crop[i + 2];
            samples.push({ r, g, b, lum: 0.299 * r + 0.587 * g + 0.114 * b });
          }
        }
      }
      if (samples.length >= Math.max(1, total * 0.38)) {
        const darkS = samples.filter((s) => s.lum < 42);
        const whiteS = samples.filter((s) => s.lum > 242);
        let pick;
        if (darkS.length / samples.length >= 0.32) pick = darkS.reduce((a, b) => (b.lum < a.lum ? b : a));
        else if (whiteS.length / samples.length >= 0.28) pick = whiteS.reduce((a, b) => (b.lum > a.lum ? b : a));
        else {
          const rs = samples.map((s) => s.r).sort((a, b) => a - b);
          const gs = samples.map((s) => s.g).sort((a, b) => a - b);
          const bs = samples.map((s) => s.b).sort((a, b) => a - b);
          const m = samples.length >> 1;
          pick = samples.reduce((best, s) => {
            const d = (s.r - rs[m]) ** 2 + (s.g - gs[m]) ** 2 + (s.b - bs[m]) ** 2;
            return d < best.d ? { ...s, d } : best;
          }, { ...samples[0], d: Infinity });
        }
        const oi = (oy * nw + ox) * 4;
        out[oi] = pick.r; out[oi + 1] = pick.g; out[oi + 2] = pick.b; out[oi + 3] = 255;
      }
    }
  }
  return { out, nw, nh };
}

async function processCreature(creature) {
  const tierDir = getTierFolder(creature.rarity);
  const dir = path.join(tierDir, creature.id);
  const palCfg = getPaletteForElement(creature.element);
  const paletteHex = [...new Set(Object.values(palCfg.groups).flat().map((h) => h.toUpperCase()))];
  const palRgb = paletteHex.map(hexToRgb);
  const palLab = palRgb.map(([r, g, b]) => rgbToOklab(r, g, b));
  const darkSet = new Set(palCfg.darkOutline);
  const sparkSet = new Set(palCfg.sparkHexes);
  const outlineHex = palCfg.groups.outline_outer[0];
  const [dr, dg, db] = hexToRgb(outlineHex);
  const idxWhite = paletteHex.indexOf("#FFFFFF");
  const idxDark = paletteHex.indexOf(outlineHex);

  const forms = {};
  const metricsPerForm = {};

  for (const f of [1, 2, 3]) {
    const cfg = TIERS[f];
    const rawPath = path.join(dir, cfg.raw);
    const { data, info } = await sharp(rawPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let clean = removeChroma(data, info.width, info.height, palCfg.chromaMode);
    clean = dropWatermarkComponents(clean, info.width, info.height, palCfg.chromaMode);
    const { out: down, nw, nh } = downsampleGridAware(clean, info.width, info.height, Math.round(CANVAS * cfg.targetH));

    // OKLab map
    const mapped = new Uint8Array(down);
    for (let p = 0; p < nw * nh; p++) {
      const i = p * 4;
      if (mapped[i + 3] < 128) { mapped[i + 3] = 0; continue; }
      const lab = rgbToOklab(mapped[i], mapped[i + 1], mapped[i + 2]);
      let bestIdx = 0;
      if (idxWhite >= 0 && lab[0] > 0.985) bestIdx = idxWhite;
      else if (idxDark >= 0 && lab[0] < 0.16) bestIdx = idxDark;
      else {
        let bestD = Infinity;
        for (let k = 0; k < palLab.length; k++) {
          const d = (lab[0] - palLab[k][0]) ** 2 + (lab[1] - palLab[k][1]) ** 2 + (lab[2] - palLab[k][2]) ** 2;
          if (d < bestD) { bestD = d; bestIdx = k; }
        }
      }
      mapped[i] = palRgb[bestIdx][0]; mapped[i + 1] = palRgb[bestIdx][1]; mapped[i + 2] = palRgb[bestIdx][2]; mapped[i + 3] = 255;
    }

    // Smart orphan scrubber
    const label = new Int32Array(nw * nh);
    const comps = [];
    let cid = 0;
    for (let y = 0; y < nh; y++) {
      for (let x = 0; x < nw; x++) {
        const p = y * nw + x;
        if (mapped[p * 4 + 3] >= 128 && label[p] === 0) {
          cid++;
          const pts = [[x, y]]; label[p] = cid;
          for (let k = 0; k < pts.length; k++) {
            const [cx, cy] = pts[k];
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                const nx = cx + dx, ny = cy + dy;
                if (nx >= 0 && ny >= 0 && nx < nw && ny < nh) {
                  const np = ny * nw + nx;
                  if (mapped[np * 4 + 3] >= 128 && label[np] === 0) { label[np] = cid; pts.push([nx, ny]); }
                }
              }
            }
          }
          comps.push({ cid, pts });
        }
      }
    }
    const main = comps.reduce((a, b) => (b.pts.length > a.pts.length ? b : a));
    for (const c of comps) {
      if (c.cid === main.cid) continue;
      if (c.pts.length <= 3) {
        let hasSpark = false, minD = Infinity;
        for (const [px, py] of c.pts) {
          const i = (py * nw + px) * 4;
          if (sparkSet.has(rgbToHex(mapped[i], mapped[i + 1], mapped[i + 2]))) hasSpark = true;
          for (const [mx, my] of main.pts) minD = Math.min(minD, Math.hypot(px - mx, py - my));
        }
        if (!(hasSpark && minD <= 10)) for (const [px, py] of c.pts) mapped[(py * nw + px) * 4 + 3] = 0;
      } else if (c.pts.length <= 10) {
        let darkCnt = 0;
        for (const [px, py] of c.pts) {
          const i = (py * nw + px) * 4;
          if (darkSet.has(rgbToHex(mapped[i], mapped[i + 1], mapped[i + 2]))) darkCnt++;
        }
        if (darkCnt / c.pts.length >= 0.5) for (const [px, py] of c.pts) mapped[(py * nw + px) * 4 + 3] = 0;
      }
    }

    // Place on 96x96 canvas at baseline 90
    const canvas = new Uint8Array(CANVAS * CANVAS * 4);
    const x0 = Math.floor((CANVAS - nw) / 2);
    const y0 = Math.max(MIN_MARGIN, Math.min(CANVAS - MIN_MARGIN - nh, BASELINE_Y - nh + 1));
    for (let y = 0; y < nh; y++) {
      for (let x = 0; x < nw; x++) {
        const si = (y * nw + x) * 4, di = ((y0 + y) * CANVAS + (x0 + x)) * 4;
        canvas[di] = mapped[si]; canvas[di + 1] = mapped[si + 1]; canvas[di + 2] = mapped[si + 2]; canvas[di + 3] = mapped[si + 3];
      }
    }

    // Enforce outer outline
    const outlined = new Uint8Array(canvas);
    for (let y = 0; y < CANVAS; y++) {
      for (let x = 0; x < CANVAS; x++) {
        const i = (y * CANVAS + x) * 4;
        if (outlined[i + 3] < 128) continue;
        let adj = false;
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= CANVAS || ny >= CANVAS || canvas[(ny * CANVAS + nx) * 4 + 3] < 128) { adj = true; break; }
        }
        if (!adj) continue;
        const hx = rgbToHex(outlined[i], outlined[i + 1], outlined[i + 2]);
        if (sparkSet.has(hx) || darkSet.has(hx)) continue;
        outlined[i] = dr; outlined[i + 1] = dg; outlined[i + 2] = db;
      }
    }
    forms[f] = outlined;

    await sharp(outlined, { raw: { width: CANVAS, height: CANVAS, channels: 4 } }).png().toFile(path.join(dir, `${creature.id}_f${f}_96.png`));
    const bb = getBbox(outlined, CANVAS, CANVAS);
    const side = Math.max(24, Math.min(CANVAS, Math.round(bb.ch * cfg.avatarSide)));
    const left = Math.max(0, Math.min(CANVAS - side, bb.minX + Math.round(bb.cw * cfg.avatarCx) - (side >> 1)));
    const top = Math.max(0, Math.min(CANVAS - side, bb.minY + Math.round(bb.ch * cfg.avatarCy) - (side >> 1)));
    const cropAv = new Uint8Array(side * side * 4);
    for (let y = 0; y < side; y++) cropAv.set(outlined.subarray(((top + y) * CANVAS + left) * 4, ((top + y) * CANVAS + left + side) * 4), y * side * 4);
    await sharp(cropAv, { raw: { width: side, height: side, channels: 4 } }).resize(AVATAR, AVATAR, { kernel: "nearest" }).png().toFile(path.join(dir, `${creature.id}_f${f}_avatar_48.png`));

    const colors = new Map(), alphas = new Set();
    let bTot = 0, bDark = 0;
    for (let y = 0; y < CANVAS; y++) {
      for (let x = 0; x < CANVAS; x++) {
        const i = (y * CANVAS + x) * 4;
        alphas.add(outlined[i + 3]);
        if (outlined[i + 3] < 128) continue;
        const hx = rgbToHex(outlined[i], outlined[i + 1], outlined[i + 2]);
        colors.set(hx, (colors.get(hx) || 0) + 1);
        let adj = false;
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= CANVAS || ny >= CANVAS || outlined[(ny * CANVAS + nx) * 4 + 3] < 128) { adj = true; break; }
        }
        if (adj) { bTot++; if (darkSet.has(hx)) bDark++; }
      }
    }
    const palSet = new Set(paletteHex);
    metricsPerForm[`form${f}`] = {
      size: [CANVAS, CANVAS],
      alpha_values: [...alphas].sort((a, b) => a - b),
      margins: { top: bb.minY, bottom: CANVAS - 1 - bb.maxY, left: bb.minX, right: CANVAS - 1 - bb.maxX },
      bbox_height_ratio: Number((bb.ch / CANVAS).toFixed(4)),
      baseline_y: bb.maxY,
      unique_opaque_colors: colors.size,
      colors_all_in_locked_palette: [...colors.keys()].every((h) => palSet.has(h)),
      outer_outline_dark_ratio: Number((bDark / Math.max(1, bTot)).toFixed(4)),
    };
  }

  function normIoU(a, b, norm = 64) {
    const mask = (buf) => {
      const bb = getBbox(buf, CANVAS, CANVAS), m = new Uint8Array(norm * norm);
      for (let y = 0; y < norm; y++) {
        const sy = bb.minY + Math.min(bb.ch - 1, Math.floor((y / norm) * bb.ch));
        for (let x = 0; x < norm; x++) {
          const sx = bb.minX + Math.min(bb.cw - 1, Math.floor((x / norm) * bb.cw));
          m[y * norm + x] = buf[(sy * CANVAS + sx) * 4 + 3] >= 128 ? 1 : 0;
        }
      }
      return m;
    };
    const ma = mask(a), mb = mask(b);
    let inter = 0, uni = 0;
    for (let i = 0; i < ma.length; i++) { if (ma[i] && mb[i]) inter++; if (ma[i] || mb[i]) uni++; }
    return Number((inter / Math.max(1, uni)).toFixed(4));
  }

  const iou12 = normIoU(forms[1], forms[2]);
  const iou23 = normIoU(forms[2], forms[3]);
  const baselines = [1, 2, 3].map((f) => metricsPerForm[`form${f}`].baseline_y);
  const spread = Math.max(...baselines) - Math.min(...baselines);

  const checks = {
    "1_canvas_96x96": [1, 2, 3].every((f) => metricsPerForm[`form${f}`].size[0] === 96 && metricsPerForm[`form${f}`].size[1] === 96),
    "2_binary_alpha": [1, 2, 3].every((f) => metricsPerForm[`form${f}`].alpha_values.every((a) => a === 0 || a === 255)),
    "3_safe_margin_ge_2": [1, 2, 3].every((f) => Object.values(metricsPerForm[`form${f}`].margins).every((v) => v >= MIN_MARGIN)),
    "4_tier_bbox_height": [1, 2, 3].every((f) => { const r = metricsPerForm[`form${f}`].bbox_height_ratio; return r >= TIERS[f].minH && r <= TIERS[f].maxH; }),
    "5_locked_palette_le_32": [1, 2, 3].every((f) => metricsPerForm[`form${f}`].unique_opaque_colors <= 32 && metricsPerForm[`form${f}`].colors_all_in_locked_palette),
    "6_outer_outline_ge_70pct": [1, 2, 3].every((f) => metricsPerForm[`form${f}`].outer_outline_dark_ratio >= 0.70),
    "7_baseline_spread_le_4px": spread <= 4,
    "8_evolution_iou_lt_0_75": iou12 < 0.75 && iou23 < 0.75,
  };
  const allPass = Object.values(checks).every(Boolean);
  const report = {
    id: creature.id,
    name: creature.name,
    tier: creature.rarity,
    element: creature.element,
    chroma: palCfg.chroma,
    forms: metricsPerForm,
    baseline_spread_px: spread,
    silhouette_iou: { form1_vs_form2: iou12, form2_vs_form3: iou23 },
    assertions: Object.fromEntries(Object.entries(checks).map(([k, v]) => [k, v ? "PASS" : "FAIL"])),
    overall: allPass ? "PASS" : "FAIL",
  };
  fs.writeFileSync(path.join(dir, "qa_metrics.json"), JSON.stringify(report, null, 2), "utf8");
  console.log(`[${creature.rarity}] ${creature.id}: ${report.overall} (IoU ${iou12}/${iou23}, spread ${spread}px)`);
  return report;
}

function detectCreatureStatus(creature) {
  const dir = path.join(getTierFolder(creature.rarity), creature.id);
  const hasAllRaw = [1, 2, 3].every((f) => fs.existsSync(path.join(dir, `raw_form${f}.png`)));
  const hasOutputs = [1, 2, 3].every(
    (f) => fs.existsSync(path.join(dir, `${creature.id}_f${f}_96.png`)) && fs.existsSync(path.join(dir, `${creature.id}_f${f}_avatar_48.png`))
  );
  const qaPath = path.join(dir, "qa_metrics.json");
  if (fs.existsSync(qaPath) && hasOutputs) {
    try {
      const qa = JSON.parse(fs.readFileSync(qaPath, "utf8"));
      const allPass =
        qa.overall === "PASS" ||
        (qa.assertions && Object.values(qa.assertions).every((v) => v === "PASS"));
      return allPass ? "qa_pass" : "qa_fail";
    } catch {
      return "qa_fail";
    }
  }
  if (hasAllRaw) return "ready_to_run";
  return "awaiting_raw";
}

function buildManifests(allCreatures) {
  const presentTiers = [...new Set(allCreatures.map((c) => c.rarity))];
  const sortedTiers = [
    ...RARITY_ORDER.filter((t) => presentTiers.includes(t)),
    ...presentTiers.filter((t) => !RARITY_ORDER.includes(t)).sort(),
  ];

  const allEntries = [];
  const tierSummary = {};

  for (const tier of sortedTiers) {
    const list = allCreatures.filter((c) => c.rarity === tier);
    const entries = list.map((c) => {
      const palCfg = getPaletteForElement(c.element);
      const status = detectCreatureStatus(c);
      return {
        id: c.id,
        name: c.name,
        tier,
        element: c.element,
        chroma: palCfg.chroma,
        skill: c.skill.name,
        status,
        note: SPECIAL_NOTES[c.id] || "",
      };
    });

    const manifestPath = getTierManifestPath(tier);
    const tierData = {
      batch: `${tier}-tier`,
      total: entries.length,
      qa_pass: entries.filter((e) => e.status === "qa_pass").length,
      qa_fail: entries.filter((e) => e.status === "qa_fail").length,
      ready_to_run: entries.filter((e) => e.status === "ready_to_run").length,
      awaiting_raw: entries.filter((e) => e.status === "awaiting_raw").length,
      updatedAt: new Date().toISOString(),
      creatures: entries,
    };

    // Keep s_tier_manifest.json existing metadata compatible while updating counts/statuses
    fs.writeFileSync(manifestPath, JSON.stringify(tierData, null, 2), "utf8");
    tierSummary[tier] = {
      total: tierData.total,
      qa_pass: tierData.qa_pass,
      qa_fail: tierData.qa_fail,
      ready_to_run: tierData.ready_to_run,
      awaiting_raw: tierData.awaiting_raw,
    };
    allEntries.push(...entries);
  }

  const allManifest = {
    updatedAt: new Date().toISOString(),
    total: allEntries.length,
    summary_by_tier: tierSummary,
    summary_by_status: {
      qa_pass: allEntries.filter((e) => e.status === "qa_pass").length,
      qa_fail: allEntries.filter((e) => e.status === "qa_fail").length,
      ready_to_run: allEntries.filter((e) => e.status === "ready_to_run").length,
      awaiting_raw: allEntries.filter((e) => e.status === "awaiting_raw").length,
    },
    creatures: allEntries,
  };
  fs.writeFileSync(ALL_MANIFEST_PATH, JSON.stringify(allManifest, null, 2), "utf8");
  return allManifest;
}

function writeDashboard(allManifest) {
  const dataJson = JSON.stringify(allManifest.creatures);
  const tiersJson = JSON.stringify(Object.keys(allManifest.summary_by_tier));
  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Gacha Topia • Batch Progress Dashboard (${allManifest.total} Chiến Thú)</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;padding:20px;font-family:"Be Vietnam Pro",system-ui,sans-serif;background:#171024;color:#fdf4e3}
  .wrap{max-width:1380px;margin:0 auto}
  .hero{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding:16px 20px;border:3px solid #0d0812;border-radius:16px;background:linear-gradient(180deg,#4a2c1c,#301c14);box-shadow:0 5px 0 #0d0812}
  h1{margin:0;font-size:22px;color:#fde047}
  .sub{margin:6px 0 0;font-size:12px;color:#e5cba8;line-height:1.5}
  .stats-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
  .pill{padding:8px 12px;border:2px solid #0d0812;border-radius:10px;background:#261a2c;font-size:12px;font-weight:800}
  .pill strong{color:#fde047;margin-left:4px;font-variant-numeric:tabular-nums}
  .filters{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0 18px;padding:12px 14px;border:3px solid #0d0812;border-radius:14px;background:#24182b}
  .filters select,.filters input{font:inherit;font-size:12px;font-weight:700;padding:7px 10px;border:2px solid #0d0812;border-radius:8px;background:#140d1a;color:#fdf4e3}
  .filters input{min-width:210px;flex:1}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(295px,1fr));gap:12px}
  .card{border:3px solid #0d0812;border-radius:14px;padding:12px;background:#261a2c;box-shadow:0 4px 0 #0d0812;display:flex;flex-direction:column;gap:8px}
  .card.qa_pass{border-color:#34d399;background:#192b28}
  .card.qa_fail{border-color:#f43f5e;background:#2f1620}
  .card.ready_to_run{border-color:#38bdf8;background:#182438}
  .head{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap}
  .tags{display:flex;gap:4px;align-items:center}
  .tier{font-size:10px;font-weight:900;padding:2px 6px;border-radius:5px;border:2px solid #0d0812;background:#78350f;color:#fef08a}
  .tier-A{background:#581c87;color:#e9d5ff}.tier-B{background:#0c4a6e;color:#bae6fd}.tier-C{background:#334155;color:#e2e8f0}
  .el{font-size:10px;font-weight:800;padding:2px 6px;border-radius:5px;border:2px solid #0d0812}
  .el-kim{background:#cbd5e1;color:#0f172a}.el-moc{background:#4ade80;color:#052e16}.el-thuy{background:#38bdf8;color:#082f49}.el-hoa{background:#fb923c;color:#431407}.el-tho{background:#f59e0b;color:#451a03}
  .chroma{font-size:10px;font-weight:800;padding:2px 5px;border-radius:4px;border:1px solid #0d0812}
  .status{font-size:10px;font-weight:800;padding:2px 7px;border-radius:5px;border:2px solid #0d0812}
  .st-qa_pass{background:#34d399;color:#05251a}.st-qa_fail{background:#f43f5e;color:#fff}.st-ready_to_run{background:#38bdf8;color:#051a2e}.st-awaiting_raw{background:#4a3b52;color:#fde68a}
  h3{margin:0;font-size:15px;color:#fff3cf}
  .meta{font-size:11px;color:#d6be9c}
  .note{font-size:10px;color:#fde68a;background:#3a2712;border:1px solid #d97706;border-radius:6px;padding:4px 6px}
  .thumbs{display:flex;gap:6px;justify-content:center;padding:8px;background:#121a30;border:2px solid #0d0812;border-radius:10px}
  .thumbs img{width:76px;height:76px;image-rendering:pixelated;object-fit:contain}
  .ph{min-height:80px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:11px;color:#cbb497;background:#1a1220;border:2px dashed #6e482e;border-radius:10px;padding:8px}
  .actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}
  .btn{font:inherit;font-size:11px;font-weight:800;padding:5px 8px;border:2px solid #0d0812;border-radius:7px;background:#3d2417;color:#fde68a;text-decoration:none;cursor:pointer}
  .btn:hover{filter:brightness(1.15)}
  code{background:#120b18;padding:1px 4px;border-radius:4px;font-size:10px;color:#bae6fd}
  .toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#34d399;color:#05251a;font-weight:800;font-size:12px;padding:8px 14px;border:2px solid #0d0812;border-radius:10px;display:none}
</style>
</head>
<body>
<div class="wrap">
  <div class="hero">
    <div>
      <h1>Batch Progress Dashboard — Gacha Topia (${allManifest.total} Chiến Thú)</h1>
      <p class="sub">
        Chạy 1 lượt cuối sau khi fill ảnh: <code>node scripts/batch_sprite_pipeline.mjs --all --sync-game --wire-json</code><br/>
        Hệ Mộc dùng chroma <code>#FF00FF</code> • Kim/Thủy/Hỏa/Thổ dùng chroma <code>#00FF00</code>
      </p>
    </div>
    <div style="text-align:right">
      <div style="font-size:22px;font-weight:900;color:#34d399;font-variant-numeric:tabular-nums">
        ${allManifest.summary_by_status.qa_pass} / ${allManifest.total}
      </div>
      <div style="font-size:11px;color:#d6be9c">Đã QA PASS</div>
    </div>
  </div>

  <div class="stats-row" id="tierStats"></div>

  <div class="filters">
    <select id="fTier"><option value="all">Tất cả Tier</option></select>
    <select id="fEl">
      <option value="all">Tất cả Hệ</option>
      <option value="kim">Kim (#00FF00)</option>
      <option value="moc">Mộc (#FF00FF)</option>
      <option value="thuy">Thủy (#00FF00)</option>
      <option value="hoa">Hỏa (#00FF00)</option>
      <option value="tho">Thổ (#00FF00)</option>
    </select>
    <select id="fStatus">
      <option value="all">Tất cả Trạng thái</option>
      <option value="awaiting_raw">Chưa có raw</option>
      <option value="ready_to_run">Chờ chạy (đủ 3 raw)</option>
      <option value="qa_pass">QA PASS</option>
      <option value="qa_fail">QA FAIL</option>
    </select>
    <input id="fSearch" placeholder="Tìm theo tên hoặc id..." />
    <span id="shownCount" style="font-size:12px;font-weight:700;color:#fde68a"></span>
  </div>

  <div class="grid" id="grid"></div>
</div>
<div class="toast" id="toast">Đã sao chép!</div>

<script>
const CREATURES = ${dataJson};
const TIERS = ${tiersJson};
const STATUS_LABEL = { awaiting_raw:"Chưa có raw", ready_to_run:"Chờ chạy", qa_pass:"QA PASS", qa_fail:"QA FAIL" };

const fTier = document.getElementById("fTier");
const fEl = document.getElementById("fEl");
const fStatus = document.getElementById("fStatus");
const fSearch = document.getElementById("fSearch");
const grid = document.getElementById("grid");
const tierStats = document.getElementById("tierStats");
const shownCount = document.getElementById("shownCount");
const toast = document.getElementById("toast");

TIERS.forEach(t => {
  const opt = document.createElement("option");
  opt.value = t; opt.textContent = "Tier " + t;
  fTier.appendChild(opt);
  const rows = CREATURES.filter(c => c.tier === t);
  const pass = rows.filter(c => c.status === "qa_pass").length;
  const ready = rows.filter(c => c.status === "ready_to_run").length;
  const pill = document.createElement("div");
  pill.className = "pill";
  pill.innerHTML = t + "-tier: <strong>" + pass + "/" + rows.length + "</strong>" + (ready ? " (" + ready + " chờ chạy)" : "");
  tierStats.appendChild(pill);
});

function showToast(msg) {
  toast.textContent = msg; toast.style.display = "block";
  clearTimeout(window.__t); window.__t = setTimeout(() => toast.style.display = "none", 1600);
}
function copyText(txt, label) {
  navigator.clipboard?.writeText(txt).then(() => showToast("Đã copy " + label));
}

function render() {
  const t = fTier.value, e = fEl.value, s = fStatus.value, q = fSearch.value.trim().toLowerCase();
  const list = CREATURES.filter(c =>
    (t === "all" || c.tier === t) &&
    (e === "all" || c.element === e) &&
    (s === "all" || c.status === s) &&
    (!q || c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
  );
  shownCount.textContent = list.length + " / " + CREATURES.length;
  grid.innerHTML = list.map(c => {
    const dir = c.tier + "-tier/" + c.id;
    const chromaStyle = c.chroma === "#FF00FF" ? "background:#FF00FF;color:#1a051a;" : "background:#00FF00;color:#052605;";
    const preview = c.status === "qa_pass"
      ? '<div class="thumbs">' + [1,2,3].map(f => '<img src="' + dir + '/' + c.id + '_f' + f + '_96.png" title="Form ' + f + '" />').join("") + '</div>'
      : '<div class="ph">Đặt <code>raw_form1..3.png</code> vào<br/><code>assets/batch/' + dir + '/</code></div>';
    return '<div class="card ' + c.status + '">'
      + '<div class="head"><div class="tags">'
      + '<span class="tier tier-' + c.tier + '">' + c.tier + '</span>'
      + '<span class="el el-' + c.element + '">' + c.element.toUpperCase() + '</span>'
      + '<span class="chroma" style="' + chromaStyle + '">' + c.chroma + '</span>'
      + '</div><span class="status st-' + c.status + '">' + STATUS_LABEL[c.status] + '</span></div>'
      + '<h3>' + c.name + '</h3>'
      + '<div class="meta"><code>' + c.id + '</code> • Skill: ' + c.skill + '</div>'
      + (c.note ? '<div class="note">' + c.note + '</div>' : '')
      + preview
      + '<div class="actions">'
      + '<a class="btn" href="' + dir + '/prompts_gen.md" target="_blank">Prompts</a>'
      + '<a class="btn" href="' + dir + '/creature_dna.json" target="_blank">DNA</a>'
      + (c.status === "qa_pass" || c.status === "qa_fail" ? '<a class="btn" href="' + dir + '/qa_metrics.json" target="_blank">QA</a>' : '')
      + '<button class="btn" onclick="copyText(\\'assets/batch/' + dir + '\\', \\'đường dẫn\\')">Copy Path</button>'
      + '<button class="btn" onclick="copyText(\\'node scripts/batch_sprite_pipeline.mjs --id ' + c.id + ' --sync-game --wire-json\\', \\'lệnh CLI\\')">Copy CLI</button>'
      + '</div></div>';
  }).join("");
}

[fTier, fEl, fStatus].forEach(el => el.addEventListener("change", render));
fSearch.addEventListener("input", render);
render();
</script>
</body>
</html>`;
  fs.writeFileSync(DASHBOARD_PATH, html, "utf8");
}

// ==================== INIT (IDEMPOTENT — NEVER OVERWRITES EXISTING FILES) ====================
function initAllTiers(allCreatures) {
  fs.mkdirSync(BATCH_DIR, { recursive: true });
  let created = 0;
  let skipped = 0;

  for (const creature of allCreatures) {
    const tierDir = getTierFolder(creature.rarity);
    const dir = path.join(tierDir, creature.id);
    fs.mkdirSync(dir, { recursive: true });

    const dnaPath = path.join(dir, "creature_dna.json");
    const promptPath = path.join(dir, "prompts_gen.md");

    // STRICT SAFETY: Never overwrite existing DNA or prompt files (especially S-tier!)
    if (fs.existsSync(dnaPath) && fs.existsSync(promptPath)) {
      skipped++;
      continue;
    }

    const palCfg = getPaletteForElement(creature.element);
    const design = EXTRA_SPECIES_DESIGN[creature.id] || getFallbackDesign(creature);

    if (!fs.existsSync(dnaPath)) {
      const dna = {
        id: creature.id,
        name: creature.name,
        rarity: creature.rarity,
        element: creature.element,
        chroma: palCfg.chroma,
        chromaMode: palCfg.chromaMode,
        facing: "left",
        canvas_size: [96, 96],
        avatar_size: [48, 48],
        baseline_target_y: 90,
        lore: creature.lore,
        ultimate_skill: creature.skill.name,
        evolutions: creature.evolutions.map((e, idx) => ({
          form: idx + 1,
          name: e.name,
          target_height_ratio: TIERS[idx + 1].targetH,
          range: [TIERS[idx + 1].minH, TIERS[idx + 1].maxH],
        })),
        locked_palette: palCfg.groups,
        palette_flat_count: new Set(Object.values(palCfg.groups).flat()).size,
      };
      fs.writeFileSync(dnaPath, JSON.stringify(dna, null, 2), "utf8");
    }

    if (!fs.existsSync(promptPath)) {
      fs.writeFileSync(promptPath, generatePromptsMd(creature, design, palCfg), "utf8");
    }
    created++;
  }

  console.log(`Init done: created ${created} new folders, skipped ${skipped} existing folders (untouched).`);
}

function syncGameSprites(allManifest) {
  fs.mkdirSync(PUBLIC_SPRITES, { recursive: true });
  let synced = 0;
  for (const entry of allManifest.creatures) {
    if (entry.status !== "qa_pass") continue;
    const dir = path.join(getTierFolder(entry.tier), entry.id);
    const hasAll6 = [1, 2, 3].every(
      (f) => fs.existsSync(path.join(dir, `${entry.id}_f${f}_96.png`)) && fs.existsSync(path.join(dir, `${entry.id}_f${f}_avatar_48.png`))
    );
    if (!hasAll6) continue;
    for (const f of [1, 2, 3]) {
      fs.copyFileSync(path.join(dir, `${entry.id}_f${f}_96.png`), path.join(PUBLIC_SPRITES, `${entry.id}_f${f}_96.png`));
      fs.copyFileSync(path.join(dir, `${entry.id}_f${f}_avatar_48.png`), path.join(PUBLIC_SPRITES, `${entry.id}_f${f}_avatar_48.png`));
    }
    synced++;
  }
  console.log(`Synced ${synced} QA-PASS creatures into public/sprites/`);
}

function wireCreaturesJson(allManifest) {
  const allCreatures = JSON.parse(fs.readFileSync(CREATURES_PATH, "utf8"));
  const passSet = new Set(allManifest.creatures.filter((c) => c.status === "qa_pass").map((c) => c.id));
  let wired = 0;

  for (const c of allCreatures) {
    if (!passSet.has(c.id)) continue;
    const hasPublic6 = [1, 2, 3].every(
      (f) =>
        fs.existsSync(path.join(PUBLIC_SPRITES, `${c.id}_f${f}_96.png`)) &&
        fs.existsSync(path.join(PUBLIC_SPRITES, `${c.id}_f${f}_avatar_48.png`))
    );
    if (!hasPublic6) continue;
    c.stageSprites = {
      1: `/sprites/${c.id}_f1_96.png`,
      2: `/sprites/${c.id}_f2_96.png`,
      3: `/sprites/${c.id}_f3_96.png`,
    };
    c.stageAvatars = {
      1: `/sprites/${c.id}_f1_avatar_48.png`,
      2: `/sprites/${c.id}_f2_avatar_48.png`,
      3: `/sprites/${c.id}_f3_avatar_48.png`,
    };
    wired++;
  }

  fs.writeFileSync(CREATURES_PATH, JSON.stringify(allCreatures, null, 2) + "\n", "utf8");
  console.log(`Wired stageSprites/stageAvatars for ${wired} QA-PASS creatures in src/data/creatures.json`);
}

async function main() {
  const args = process.argv.slice(2);
  const allCreatures = JSON.parse(fs.readFileSync(CREATURES_PATH, "utf8"));

  if (args.includes("--init")) {
    initAllTiers(allCreatures);
  }

  const idIdx = args.indexOf("--id");
  const targetId = idIdx !== -1 ? args[idIdx + 1] : null;
  const tierIdx = args.indexOf("--tier");
  const targetTier = tierIdx !== -1 ? String(args[tierIdx + 1]).toUpperCase() : null;
  const runAll = args.includes("--all");
  const force = args.includes("--force");
  const doSync = args.includes("--sync-game");
  const doWire = args.includes("--wire-json");

  let processed = 0;
  let skippedMissing = 0;
  let skippedPass = 0;

  if (targetId || targetTier || runAll) {
    const candidates = allCreatures.filter((c) => {
      if (targetId) return c.id === targetId;
      if (targetTier) return c.rarity.toUpperCase() === targetTier;
      return true;
    });

    if (targetId && candidates.length === 0) {
      console.error(`Không tìm thấy sinh vật id="${targetId}" trong creatures.json`);
      process.exit(1);
    }

    for (const creature of candidates) {
      const status = detectCreatureStatus(creature);
      const dir = path.join(getTierFolder(creature.rarity), creature.id);
      const hasAllRaw = [1, 2, 3].every((f) => fs.existsSync(path.join(dir, `raw_form${f}.png`)));

      if (!hasAllRaw) {
        skippedMissing++;
        if (targetId || targetTier) {
          console.log(`SKIP — missing raw: [${creature.rarity}] ${creature.id}`);
        }
        continue;
      }

      if (status === "qa_pass" && !force) {
        skippedPass++;
        continue;
      }

      await processCreature(creature);
      processed++;
    }
    console.log(`Batch run summary: processed=${processed}, skipped_missing_raw=${skippedMissing}, skipped_already_pass=${skippedPass}`);
  }

  const allManifest = buildManifests(allCreatures);
  writeDashboard(allManifest);
  console.log(
    `Manifests & dashboard updated: ${allManifest.summary_by_status.qa_pass}/${allManifest.total} QA PASS | ` +
      `${allManifest.summary_by_status.ready_to_run} chờ chạy | ${allManifest.summary_by_status.awaiting_raw} chưa có raw`
  );

  if (doSync) syncGameSprites(allManifest);
  if (doWire) wireCreaturesJson(allManifest);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
