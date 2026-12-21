import type { ElementType } from "@/types/game";

export type GemType = ElementType | "heart";

export interface GemCell {
  id: number;
  type: GemType;
}

export type Board = (GemCell | null)[][];

export interface GridPos {
  r: number;
  c: number;
}

export interface MatchResult {
  matchedKeys: Set<string>;
  matchedPositions: GridPos[];
  countsByType: Record<GemType, number>;
  maxRunLength: number;
}

export interface ValidMove {
  a: GridPos;
  b: GridPos;
  result: MatchResult;
}

export interface AiMoveOptions {
  aiLevel: "easy" | "normal" | "hard";
  enemyElement: ElementType;
  enemyHpRatio: number; // 0..1
  playerWeakElements?: ElementType[];
}

export const BOARD_SIZE = 6;
export const GEM_TYPES: GemType[] = ["kim", "moc", "thuy", "hoa", "tho", "heart"];

let nextGemUid = 1;

function createGem(type?: GemType): GemCell {
  const chosen = type ?? GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)];
  return {
    id: nextGemUid++,
    type: chosen,
  };
}

export function posKey(r: number, c: number): string {
  return `${r},${c}`;
}

export function areAdjacent(a: GridPos, b: GridPos): boolean {
  return Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
}

export function cloneBoard(board: Board): Board {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

export function swapCells(board: Board, a: GridPos, b: GridPos): Board {
  const next = cloneBoard(board);
  const tmp = next[a.r][a.c];
  next[a.r][a.c] = next[b.r][b.c];
  next[b.r][b.c] = tmp;
  return next;
}

export function findMatches(board: Board): MatchResult {
  const size = board.length;
  const matchedKeys = new Set<string>();
  let maxRunLength = 0;

  // Quét ngang
  for (let r = 0; r < size; r++) {
    let runStart = 0;
    for (let c = 1; c <= size; c++) {
      const prev = board[r][c - 1]?.type;
      const curr = c < size ? board[r][c]?.type : undefined;
      if (curr && prev && curr === prev) continue;
      const len = c - runStart;
      if (prev && len >= 3) {
        maxRunLength = Math.max(maxRunLength, len);
        for (let k = runStart; k < c; k++) {
          matchedKeys.add(posKey(r, k));
        }
      }
      runStart = c;
    }
  }

  // Quét dọc
  for (let c = 0; c < size; c++) {
    let runStart = 0;
    for (let r = 1; r <= size; r++) {
      const prev = board[r - 1][c]?.type;
      const curr = r < size ? board[r][c]?.type : undefined;
      if (curr && prev && curr === prev) continue;
      const len = r - runStart;
      if (prev && len >= 3) {
        maxRunLength = Math.max(maxRunLength, len);
        for (let k = runStart; k < r; k++) {
          matchedKeys.add(posKey(k, c));
        }
      }
      runStart = r;
    }
  }

  const countsByType: Record<GemType, number> = {
    kim: 0,
    moc: 0,
    thuy: 0,
    hoa: 0,
    tho: 0,
    heart: 0,
  };
  const matchedPositions: GridPos[] = [];

  for (const key of matchedKeys) {
    const [rStr, cStr] = key.split(",");
    const r = Number(rStr);
    const c = Number(cStr);
    const cell = board[r]?.[c];
    if (cell) {
      countsByType[cell.type] += 1;
      matchedPositions.push({ r, c });
    }
  }

  return { matchedKeys, matchedPositions, countsByType, maxRunLength };
}

/** Liệt kê toàn bộ các nước đi hợp lệ hiện tại trên bàn cờ */
export function getAllValidMoves(board: Board): ValidMove[] {
  const size = board.length;
  const moves: ValidMove[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!board[r][c]) continue;
      if (c + 1 < size && board[r][c + 1]) {
        const swapped = swapCells(board, { r, c }, { r, c: c + 1 });
        const result = findMatches(swapped);
        if (result.matchedKeys.size > 0) {
          moves.push({ a: { r, c }, b: { r, c: c + 1 }, result });
        }
      }
      if (r + 1 < size && board[r + 1][c]) {
        const swapped = swapCells(board, { r, c }, { r: r + 1, c });
        const result = findMatches(swapped);
        if (result.matchedKeys.size > 0) {
          moves.push({ a: { r, c }, b: { r: r + 1, c }, result });
        }
      }
    }
  }
  return moves;
}

/** Kiểm tra xem bàn cờ hiện tại còn nước đi hợp lệ nào không */
export function hasValidMoves(board: Board): boolean {
  return getAllValidMoves(board).length > 0;
}

/**
 * AI Quái chọn nước đi trên chung bàn cờ dựa theo độ khó:
 * - easy: chọn ngẫu nhiên (ưu tiên nhẹ nếu thấy nước 4+)
 * - normal: ưu tiên nối 4+, đúng hệ quái, hồi máu khi thấp máu
 * - hard: chấm điểm tối ưu nhất (lấy 4+, chặn ngọc khắc hệ của người chơi, hồi máu thông minh)
 */
export function chooseAiMove(board: Board, opts: AiMoveOptions): ValidMove | null {
  const moves = getAllValidMoves(board);
  if (moves.length === 0) return null;

  if (opts.aiLevel === "easy") {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  const scored = moves.map((move) => {
    const { countsByType, maxRunLength, matchedKeys } = move.result;
    let score = matchedKeys.size * 10;

    // Ưu tiên cực lớn cho nước 4+ viên (được +1 lượt!)
    if (maxRunLength >= 4) {
      score += opts.aiLevel === "hard" ? 95 : 55;
    }

    // Ưu tiên ngọc đúng hệ quái (sát thương mạnh + tích Mana Boss!)
    score += countsByType[opts.enemyElement] * (opts.aiLevel === "hard" ? 18 : 12);

    // Ưu tiên Ngọc Tim khi quái thấp máu
    if (opts.enemyHpRatio < 0.45) {
      score += countsByType.heart * (opts.aiLevel === "hard" ? 26 : 16);
    } else if (opts.enemyHpRatio < 0.75) {
      score += countsByType.heart * 8;
    } else {
      score -= countsByType.heart * 2;
    }

    // AI Hard biết cướp ngọc khắc hệ của người chơi
    if (opts.aiLevel === "hard" && opts.playerWeakElements) {
      for (const el of opts.playerWeakElements) {
        score += countsByType[el] * 8;
      }
    }

    // Thêm chút nhiễu nhẹ để nước đi tự nhiên
    score += Math.random() * (opts.aiLevel === "hard" ? 4 : 18);
    return { move, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0].move;
}

/** Khởi tạo bàn cờ đảm bảo KHÔNG có sẵn chuỗi 3 và LUÔN có nước đi hợp lệ */
export function createInitialBoard(size = BOARD_SIZE): Board {
  for (let attempt = 0; attempt < 50; attempt++) {
    const board: Board = Array.from({ length: size }, () => Array(size).fill(null));
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const forbidden = new Set<GemType>();
        if (c >= 2 && board[r][c - 1]?.type === board[r][c - 2]?.type) {
          forbidden.add(board[r][c - 1]!.type);
        }
        if (r >= 2 && board[r - 1][c]?.type === board[r - 2][c]?.type) {
          forbidden.add(board[r - 1][c]!.type);
        }
        const candidates = GEM_TYPES.filter((t) => !forbidden.has(t));
        const chosen = candidates[Math.floor(Math.random() * candidates.length)];
        board[r][c] = createGem(chosen);
      }
    }
    if (findMatches(board).matchedKeys.size === 0 && hasValidMoves(board)) {
      return board;
    }
  }
  // Fallback cực hiếm: tạo lại rồi shuffle
  return shuffleBoard(
    Array.from({ length: size }, () => Array.from({ length: size }, () => createGem()))
  );
}

/** Xáo lại bàn cờ giữ nguyên kích thước, đảm bảo không tự match & có nước đi */
export function shuffleBoard(board: Board): Board {
  const size = board.length;
  const types: GemType[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      types.push(board[r][c]?.type ?? GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)]);
    }
  }

  for (let attempt = 0; attempt < 60; attempt++) {
    const copy = [...types];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const next: Board = Array.from({ length: size }, (_, r) =>
      Array.from({ length: size }, (_, c) => createGem(copy[r * size + c]))
    );
    if (findMatches(next).matchedKeys.size === 0 && hasValidMoves(next)) {
      return next;
    }
  }

  return createInitialBoard(size);
}

/** Xóa các ô đã match, cho ngọc rơi xuống và sinh ngọc mới ở trên */
export function clearAndRefillBoard(board: Board, matchedKeys: Set<string>): Board {
  const size = board.length;
  const next: Board = Array.from({ length: size }, () => Array(size).fill(null));

  for (let c = 0; c < size; c++) {
    let writeRow = size - 1;
    for (let r = size - 1; r >= 0; r--) {
      if (!matchedKeys.has(posKey(r, c)) && board[r][c]) {
        next[writeRow][c] = board[r][c];
        writeRow -= 1;
      }
    }
    while (writeRow >= 0) {
      next[writeRow][c] = createGem();
      writeRow -= 1;
    }
  }

  return next;
}
