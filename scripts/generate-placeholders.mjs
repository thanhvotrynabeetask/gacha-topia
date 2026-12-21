/**
 * Script sinh 12 PNG Sprite Sheet placeholder (128x64 px, 2 frame 64x64 ngang)
 * bằng raw PNG buffer + zlib có sẵn của Node.js (không cài thêm thư viện).
 *
 * Chạy: node scripts/generate-placeholders.mjs
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const OUT_DIR = path.resolve(process.cwd(), "public", "sprites");
fs.mkdirSync(OUT_DIR, { recursive: true });

// ---- Raw PNG encoder ----
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter none
    rgba.copy(raw, rowStart + 1, y * stride, y * stride + stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    makeChunk("IHDR", ihdr),
    makeChunk("IDAT", idat),
    makeChunk("IEND", Buffer.alloc(0)),
  ]);
}

function hexToRgba(hex, a = 255) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
    a,
  ];
}

// Render 16x16 pixel art scaled 4x -> 64x64 frame
const GRID = 16;
const SCALE = 4;
const FRAME_SIZE = GRID * SCALE; // 64
const SHEET_W = FRAME_SIZE * 2; // 128
const SHEET_H = FRAME_SIZE; // 64

function createSheetBuffer() {
  return Buffer.alloc(SHEET_W * SHEET_H * 4, 0);
}

function setPixel(buf, x, y, color) {
  if (x < 0 || y < 0 || x >= SHEET_W || y >= SHEET_H) return;
  const idx = (y * SHEET_W + x) * 4;
  buf[idx] = color[0];
  buf[idx + 1] = color[1];
  buf[idx + 2] = color[2];
  buf[idx + 3] = color[3];
}

function drawGridFrame(buf, frameIndex, grid, palette, dyShift = 0, extraPixels = []) {
  const offsetX = frameIndex * FRAME_SIZE;
  const combined = grid.map((row) => row.split(""));

  for (const [ex, ey, ch] of extraPixels) {
    if (ey >= 0 && ey < GRID && ex >= 0 && ex < GRID) {
      combined[ey][ex] = ch;
    }
  }

  // Subtle shadow oval at base
  const shadow = [10, 14, 28, 120];
  for (let gx = 4; gx < 12; gx++) {
    for (let sy = 0; sy < 2; sy++) {
      const px = offsetX + gx * SCALE;
      const py = 14 * SCALE + sy + 2;
      for (let i = 0; i < SCALE; i++) {
        setPixel(buf, px + i, py, shadow);
      }
    }
  }

  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      const ch = combined[gy][gx];
      if (!ch || ch === "." || !palette[ch]) continue;
      const color = palette[ch];
      const baseX = offsetX + gx * SCALE;
      const baseY = gy * SCALE + dyShift * SCALE;
      for (let dy = 0; dy < SCALE; dy++) {
        for (let dx = 0; dx < SCALE; dx++) {
          setPixel(buf, baseX + dx, baseY + dy, color);
        }
      }
    }
  }
}

// 16x16 pixel templates (clear cute/fierce retro silhouettes)
// Legend: O=outline, B=body, L=light/belly, D=dark/shade, A=accent/horn/wing, E=eye, W=white glint, G=glow
const TEMPLATES = {
  // Armored beetle/turtle warrior
  beetle: [
    "................",
    "....AA....AA....",
    "...AOOBBBBOOA...",
    "..OBBBBBBBBBBO..",
    "..OBLBBBBBBBLO..",
    ".OOBBBDBBBBDBOO.",
    ".OBBEEBBBBEEBBO.",
    ".OBBWBBBBBBWBBO.",
    ".OOBBLLLLLLBBOO.",
    "..ODDDDDDDDDDO..",
    "..OBBAABBAABBO..",
    "...OOBBBBBBOO...",
    "...OOBO..OBOO...",
    "..OO.OO..OO.OO..",
    "................",
    "................",
  ],
  // Sprout/leaf critter
  sprout: [
    ".......AA.......",
    "......AGGA..A...",
    ".....AGAA..AGA..",
    "......OO..AGOA..",
    ".....OBBOOOOA...",
    "...OOBBBBBBBBOO.",
    "..OBBLLLLLLBBBO.",
    "..OBBBBBBBBBBBBO",
    "..OBBEWBBBBWEBO.",
    "..OBBBDDDDDBBBO.",
    "...OBBLLLLLLBO..",
    "...OOBBBBBBBBOO.",
    "....OOOBBBBOOO..",
    "....OBO....OBO..",
    "................",
    "................",
  ],
  // Water droplet slime
  slime: [
    ".......OO.......",
    "......OGGO......",
    ".....OBBBBO.....",
    "....OBBWBBBO....",
    "...OBBBBBBBBO...",
    "..OBBLLLLLLBBO..",
    "..OBBBBBBBBBBO..",
    ".OBBBEWBBBWEBBO.",
    ".OBBBBBDDDDDBBO.",
    ".OBBLLLLLLLLBBO.",
    ".OBBBBBBBBBBBBO.",
    "..ODBBBBBBBBDO..",
    "...OOOOOOOOOO...",
    "................",
    "................",
    "................",
  ],
  // Rocky golem
  golem: [
    "................",
    "....OOOOOOOO....",
    "...ODDDDDDDDO...",
    "..OBBBBBBBBBBO..",
    ".OABBLBBBBBLBAO.",
    ".OOBBEWBBBWEBOO.",
    ".OBBBDDDDDDBBBO.",
    "OOBBBAAOOAABBBBO",
    "OBBBOLLLLLLOBBBO",
    "ODBBOBBBBBBOOBDO",
    ".OO.OOBBBBOO.OO.",
    "....OOBBBBOO....",
    "...OBBO..OBBO...",
    "...OOOO..OOOO...",
    "................",
    "................",
  ],
  // Fire fox/wolf
  fox: [
    "..OO........OO..",
    ".OAAO..OO..OAAO.",
    ".OGAOOBBBBOOGAO.",
    "..OBBBBBBBBBBO..",
    "..OBLLBBBBLLBO..",
    ".OBBBEWBBBWEBBO.",
    ".OBBBBBBBBBBBBO.",
    "..OBBBLWWLBBBO..",
    "..OOBBDDDDDBBOO.",
    "...OBBBBBBBBBOAA",
    "...OBBLLLLBBBOAG",
    "...OBBBOOBBBOAA.",
    "...OBO.OO.OBO...",
    "...OO..OO..OO...",
    "................",
    "................",
  ],
  // Winged eagle/phoenix
  bird: [
    ".......OO.......",
    "..OO..OGGO..OO..",
    ".OAAOOBBBBOOAOO.",
    "OABBBBBBBBBBBBAO",
    "OALBBBEWWBBBLBAO",
    ".OABBBBAAABBBAA.",
    ".OOBBLLLLLLBBOO.",
    "..OOBBBBBBBBOO..",
    "...OODDDDDDOO...",
    "....OBOAAOBO....",
    "...OAAO..OAAO...",
    "....OO....OO....",
    "................",
    "................",
    "................",
    "................",
  ],
  // Rhino tank
  rhino: [
    "................",
    "......OOO...AA..",
    "....OOBBBBOAGA..",
    "...OBBBBBBBBOO..",
    "..OBBLLLLLLBBBO.",
    ".OBBBBBBBBEWBBBO",
    ".OBBDDDDDDDBBBBO",
    ".OOBBAABBBBAABOO",
    ".OBBBOLLLLOBBBBO",
    ".ODBBBBBBBBBBBDO",
    "..OOBBOOOOBBOO..",
    "..OBBO....OBBO..",
    "..OOOO....OOOO..",
    "................",
    "................",
    "................",
  ],
  // Serpent / ice dragon
  dragon: [
    "...AA.....AA....",
    "..OGAO...OAGO...",
    "...OOBBBBBOO....",
    "..OBBGGGGGBBO...",
    "..OBBEWBBWEBO...",
    ".OOBBBBBBBBBOO..",
    ".OABBLAAAALBBAO.",
    "..OOBBBBBBBBOO..",
    "...OODDDDDDOO...",
    "....OOBBBBOO..OO",
    ".....OOBBBBOOGAO",
    "....OOBBBBBBBOO.",
    "...OOBBLLLLBOO..",
    "...OOOOOOOOOO...",
    "................",
    "................",
  ],
  // Legendary Kirin / Flame Emperor
  sovereign: [
    "....G..AA..G....",
    "..AOO.OGGO.OOA..",
    ".OAGAOOBBBOAGAO.",
    "..OOBBGGGGGBBOO.",
    "..OBBLEWWELBBBO.",
    ".OABBBBBBBBBBAO.",
    ".OABBLAAAAALBBAO",
    ".OOBBDDDDDDDBBOO",
    "..OOBBLLLLLLBOO.",
    "..OBBO.OO.OBBO..",
    ".OAAO..OO..OAAO.",
    "..OBO..OO..OBO..",
    "..OOO..OO..OOO..",
    "................",
    "................",
    "................",
  ],
};

const CREATURE_SPECS = [
  {
    id: "kim_be",
    template: "beetle",
    colors: { O: "#1e293b", B: "#94a3b8", L: "#e2e8f0", D: "#475569", A: "#facc15", E: "#0f172a", W: "#ffffff", G: "#fde047" },
    sparkle: [13, 2, "G"],
  },
  {
    id: "moc_mam",
    template: "sprout",
    colors: { O: "#052e16", B: "#22c55e", L: "#86efac", D: "#15803d", A: "#4ade80", E: "#052e16", W: "#f0fdf4", G: "#bbf7d0" },
    sparkle: [12, 3, "G"],
  },
  {
    id: "thuy_bong",
    template: "slime",
    colors: { O: "#082f49", B: "#38bdf8", L: "#bae6fd", D: "#0284c7", A: "#7dd3fc", E: "#082f49", W: "#ffffff", G: "#e0f2fe" },
    sparkle: [2, 3, "G"],
  },
  {
    id: "tho_soi",
    template: "golem",
    colors: { O: "#291807", B: "#d97706", L: "#fcd34d", D: "#92400e", A: "#f59e0b", E: "#1c1917", W: "#fef3c7", G: "#fde68a" },
    sparkle: [13, 2, "G"],
  },
  {
    id: "hoa_ti",
    template: "fox",
    colors: { O: "#431407", B: "#f97316", L: "#fed7aa", D: "#c2410c", A: "#ef4444", E: "#450a0a", W: "#ffffff", G: "#fde047" },
    sparkle: [14, 7, "G"],
  },
  {
    id: "kim_ung",
    template: "bird",
    colors: { O: "#0f172a", B: "#cbd5e1", L: "#f8fafc", D: "#64748b", A: "#38bdf8", E: "#020617", W: "#ffffff", G: "#7dd3fc" },
    sparkle: [13, 1, "G"],
  },
  {
    id: "moc_ho",
    template: "fox",
    colors: { O: "#064e3b", B: "#10b981", L: "#a7f3d0", D: "#047857", A: "#f472b6", E: "#022c22", W: "#ffffff", G: "#6ee7b7" },
    sparkle: [1, 2, "G"],
  },
  {
    id: "tho_giap",
    template: "rhino",
    colors: { O: "#271c10", B: "#b45309", L: "#fbbf24", D: "#78350f", A: "#a8a29e", E: "#1c1917", W: "#fef9c3", G: "#fde047" },
    sparkle: [14, 3, "G"],
  },
  {
    id: "thuy_long",
    template: "dragon",
    colors: { O: "#0c4a6e", B: "#0ea5e9", L: "#a5f3fc", D: "#0369a1", A: "#818cf8", E: "#082f49", W: "#ffffff", G: "#67e8f9" },
    sparkle: [1, 4, "G"],
  },
  {
    id: "hoa_phung",
    template: "bird",
    colors: { O: "#450a0a", B: "#ef4444", L: "#fde047", D: "#b91c1c", A: "#fb923c", E: "#1c0505", W: "#ffffff", G: "#fef08a" },
    sparkle: [14, 2, "G"],
  },
  {
    id: "kim_ky_lan",
    template: "sovereign",
    colors: { O: "#422006", B: "#facc15", L: "#fef9c3", D: "#ca8a04", A: "#38bdf8", E: "#1e1b4b", W: "#ffffff", G: "#fef08a" },
    sparkle: [14, 4, "W"],
  },
  {
    id: "hoa_de",
    template: "sovereign",
    colors: { O: "#3b0764", B: "#f97316", L: "#fde047", D: "#dc2626", A: "#c084fc", E: "#ffffff", W: "#fef08a", G: "#facc15" },
    sparkle: [1, 5, "W"],
  },
];

for (const spec of CREATURE_SPECS) {
  const sheet = createSheetBuffer();
  const palette = {};
  for (const [k, hex] of Object.entries(spec.colors)) {
    palette[k] = hexToRgba(hex, 255);
  }
  const grid = TEMPLATES[spec.template];

  // Frame 0: base stance
  drawGridFrame(sheet, 0, grid, palette, 0, []);
  // Frame 1: clear bounce down 1 grid pixel + sparkle twinkle for lively idle motion
  drawGridFrame(sheet, 1, grid, palette, 1, spec.sparkle ? [spec.sparkle] : []);

  const png = encodePNG(SHEET_W, SHEET_H, sheet);
  const outPath = path.join(OUT_DIR, `${spec.id}.png`);
  fs.writeFileSync(outPath, png);
  console.log(`Generated ${path.relative(process.cwd(), outPath)} (${SHEET_W}x${SHEET_H}, ${png.length} bytes)`);
}

console.log(`Done! Generated ${CREATURE_SPECS.length} placeholder sprite sheets in public/sprites/.`);
