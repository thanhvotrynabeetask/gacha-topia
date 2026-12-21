"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Film,
  Grid,
  Layers,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { CreatureDef, SpriteState } from "@/types/game";
import { RARITY_META } from "@/lib/elements";
import { CreatureSprite } from "@/components/CreatureSprite";
import { ElementBadge, RarityBadge } from "@/components/Badges";

type EditorTab = "spritesheet" | "animated" | "stitch";
type PreviewBg = "dark" | "checker" | "light";

interface StitchFrame {
  id: string;
  name: string;
  url: string;
  img: HTMLImageElement;
}

interface VisualEditorModalProps {
  creature: CreatureDef;
  writable: boolean;
  onClose: () => void;
  onUpdated: (creatures: CreatureDef[], message: string) => void;
  onError: (message: string) => void;
}

const FRAME_SIZE_PRESETS = [32, 48, 64, 96, 128];

export function VisualEditorModal({
  creature,
  writable,
  onClose,
  onUpdated,
  onError,
}: VisualEditorModalProps) {
  const initialTab: EditorTab =
    creature.visualType === "animated" ? "animated" : "spritesheet";

  const [tab, setTab] = useState<EditorTab>(initialTab);
  const [previewState, setPreviewState] = useState<SpriteState>("idle");
  const [previewSize, setPreviewSize] = useState<number>(112);
  const [previewBg, setPreviewBg] = useState<PreviewBg>("checker");
  const [saving, setSaving] = useState(false);

  // Common metadata state
  const [frameSize, setFrameSize] = useState<number>(creature.frameSize || 64);
  const [frames, setFrames] = useState<number>(creature.animations.idle.frames || 2);
  const [fps, setFps] = useState<number>(creature.animations.idle.fps || 4);

  // Tab 1: Sprite Sheet PNG
  const [sheetFile, setSheetFile] = useState<File | null>(null);
  const [sheetPreviewUrl, setSheetPreviewUrl] = useState<string | null>(null);
  const [sheetDimensions, setSheetDimensions] = useState<{ w: number; h: number } | null>(null);

  // Tab 2: Animated GIF/WebP
  const [animFile, setAnimFile] = useState<File | null>(null);
  const [animPreviewUrl, setAnimPreviewUrl] = useState<string | null>(null);

  // Tab 3: Stitch multiple PNG frames
  const [stitchFrames, setStitchFrames] = useState<StitchFrame[]>([]);
  const [stitchSize, setStitchSize] = useState<number>(creature.frameSize || 64);
  const [stitchFps, setStitchFps] = useState<number>(creature.animations.idle.fps || 4);
  const [stitchedPreviewUrl, setStitchedPreviewUrl] = useState<string | null>(null);
  const stitchedBlobRef = useRef<Blob | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      if (sheetPreviewUrl) URL.revokeObjectURL(sheetPreviewUrl);
      if (animPreviewUrl) URL.revokeObjectURL(animPreviewUrl);
      if (stitchedPreviewUrl) URL.revokeObjectURL(stitchedPreviewUrl);
      stitchFrames.forEach((f) => URL.revokeObjectURL(f.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tự ghép ngang các frame PNG trên canvas (giữ pixel sắc nét)
  useEffect(() => {
    if (stitchFrames.length === 0) {
      setStitchedPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      stitchedBlobRef.current = null;
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = stitchSize * stitchFrames.length;
    canvas.height = stitchSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;

    stitchFrames.forEach((frame, idx) => {
      const iw = frame.img.naturalWidth;
      const ih = frame.img.naturalHeight;
      // Scale giữ tỷ lệ vừa ô stitchSize x stitchSize, căn giữa dưới đáy
      const scale = Math.min(stitchSize / iw, stitchSize / ih);
      const dw = Math.round(iw * scale);
      const dh = Math.round(ih * scale);
      const dx = idx * stitchSize + Math.floor((stitchSize - dw) / 2);
      const dy = stitchSize - dh;
      ctx.drawImage(frame.img, dx, dy, dw, dh);
    });

    canvas.toBlob((blob) => {
      if (!blob) return;
      stitchedBlobRef.current = blob;
      const nextUrl = URL.createObjectURL(blob);
      setStitchedPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return nextUrl;
      });
    }, "image/png");
  }, [stitchFrames, stitchSize]);

  const handleSelectSheet = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.includes("png") && !file.name.toLowerCase().endsWith(".png")) {
      onError("Mục Sprite Sheet chỉ nhận file .png");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setSheetDimensions({ w: img.naturalWidth, h: img.naturalHeight });
      const detectedFrameSize = img.naturalHeight >= 16 ? img.naturalHeight : frameSize;
      setFrameSize(detectedFrameSize);
      const detectedFrames = Math.max(1, Math.round(img.naturalWidth / detectedFrameSize));
      setFrames(detectedFrames);
    };
    img.src = url;
    setSheetPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setSheetFile(file);
  };

  const handleSelectAnim = (file: File | undefined) => {
    if (!file) return;
    const lower = file.name.toLowerCase();
    const valid =
      file.type === "image/gif" ||
      file.type === "image/webp" ||
      lower.endsWith(".gif") ||
      lower.endsWith(".webp");
    if (!valid) {
      onError("Mục Animated Image chỉ nhận file .gif hoặc .webp");
      return;
    }
    const url = URL.createObjectURL(file);
    setAnimPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setAnimFile(file);
  };

  const handleAddStitchFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList)
      .filter((f) => f.type.includes("png") || f.name.toLowerCase().endsWith(".png"))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    if (files.length === 0) {
      onError("Vui lòng chọn các file PNG frame lẻ.");
      return;
    }

    const loaded: StitchFrame[] = [];
    for (const file of files.slice(0, 16)) {
      const url = URL.createObjectURL(file);
      const img = await new Promise<HTMLImageElement | null>((resolve) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);
        image.src = url;
      });
      if (img) {
        loaded.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          url,
          img,
        });
      } else {
        URL.revokeObjectURL(url);
      }
    }

    setStitchFrames((prev) => [...prev, ...loaded].slice(0, 16));
  };

  const moveFrame = (idx: number, dir: -1 | 1) => {
    setStitchFrames((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const removeFrame = (idx: number) => {
    setStitchFrames((prev) => {
      const item = prev[idx];
      if (item) URL.revokeObjectURL(item.url);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleDownloadStitched = () => {
    if (!stitchedPreviewUrl) return;
    const a = document.createElement("a");
    a.href = stitchedPreviewUrl;
    a.download = `${creature.id}_sheet_${stitchSize}px_${stitchFrames.length}f.png`;
    a.click();
  };

  const previewOverride: CreatureDef = useMemo(() => {
    if (tab === "animated" && animPreviewUrl) {
      return {
        ...creature,
        visualType: "animated",
        spriteSheet: animPreviewUrl,
      };
    }
    if (tab === "stitch" && stitchedPreviewUrl) {
      return {
        ...creature,
        visualType: "spritesheet",
        frameSize: stitchSize,
        spriteSheet: stitchedPreviewUrl,
        animations: {
          ...creature.animations,
          idle: { row: 0, frames: stitchFrames.length, fps: stitchFps },
          attack: { row: 0, frames: stitchFrames.length, fps: Math.min(30, stitchFps * 2) },
          hit: { row: 0, frames: stitchFrames.length, fps: stitchFps },
        },
      };
    }
    return {
      ...creature,
      visualType: creature.visualType,
      frameSize,
      spriteSheet: tab === "spritesheet" && sheetPreviewUrl ? sheetPreviewUrl : creature.spriteSheet,
      animations: {
        ...creature.animations,
        idle: { row: 0, frames, fps },
        attack: { row: 0, frames, fps: Math.min(30, fps * 2) },
        hit: { row: 0, frames, fps },
      },
    };
  }, [
    animPreviewUrl,
    creature,
    fps,
    frameSize,
    frames,
    sheetPreviewUrl,
    stitchFps,
    stitchFrames.length,
    stitchSize,
    stitchedPreviewUrl,
    tab,
  ]);

  const handleSave = async () => {
    if (!writable) {
      onError(
        "Môi trường Vercel production là read-only. Hãy chuyển sang Object Storage/R2 (xem docs/ADMIN_VISUAL_GUIDE.md)."
      );
      return;
    }

    setSaving(true);
    try {
      // Nếu người dùng chọn file mới -> POST FormData
      if (tab === "spritesheet" && sheetFile) {
        const fd = new FormData();
        fd.append("file", sheetFile);
        fd.append("visualType", "spritesheet");
        fd.append("frameSize", String(frameSize));
        fd.append("idleFrames", String(frames));
        fd.append("idleFps", String(fps));

        const res = await fetch(`/api/admin/creatures/${creature.id}/visual`, {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload thất bại");
        onUpdated(data.creatures, `Đã lưu PNG Sprite Sheet cho ${creature.name} (${data.savedFile})`);
        onClose();
        return;
      }

      if (tab === "animated" && animFile) {
        const fd = new FormData();
        fd.append("file", animFile);
        fd.append("visualType", "animated");
        fd.append("frameSize", String(frameSize));
        fd.append("idleFrames", "1");
        fd.append("idleFps", "1");

        const res = await fetch(`/api/admin/creatures/${creature.id}/visual`, {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload thất bại");
        onUpdated(data.creatures, `Đã lưu GIF/WebP động cho ${creature.name} (${data.savedFile})`);
        onClose();
        return;
      }

      if (tab === "stitch" && stitchedBlobRef.current && stitchFrames.length > 0) {
        const stitchedFile = new File(
          [stitchedBlobRef.current],
          `${creature.id}.png`,
          { type: "image/png" }
        );
        const fd = new FormData();
        fd.append("file", stitchedFile);
        fd.append("visualType", "spritesheet");
        fd.append("frameSize", String(stitchSize));
        fd.append("idleFrames", String(stitchFrames.length));
        fd.append("idleFps", String(stitchFps));

        const res = await fetch(`/api/admin/creatures/${creature.id}/visual`, {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload ghép frame thất bại");
        onUpdated(
          data.creatures,
          `Đã ghép ${stitchFrames.length} frame & lưu cho ${creature.name}!`
        );
        onClose();
        return;
      }

      // Không chọn file mới -> chỉ cập nhật metadata (frames / fps / frameSize / visualType)
      const res = await fetch("/api/admin/creatures", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: creature.id,
          visualType: tab === "animated" ? "animated" : "spritesheet",
          frameSize,
          idleFrames: tab === "animated" ? 1 : frames,
          idleFps: tab === "animated" ? 1 : fps,
          attackFrames: tab === "animated" ? 1 : frames,
          attackFps: tab === "animated" ? 1 : Math.min(30, fps * 2),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Cập nhật thông số thất bại");
      onUpdated(data.creatures, `Đã cập nhật thông số visual cho ${creature.name}!`);
      onClose();
    } catch (err) {
      onError(err instanceof Error ? err.message : "Đã có lỗi xảy ra");
    } finally {
      setSaving(false);
    }
  };

  const bgClass =
    previewBg === "light"
      ? "bg-slate-200"
      : previewBg === "dark"
        ? "bg-[#070b18]"
        : "bg-[linear-gradient(45deg,#1e293b_25%,transparent_25%),linear-gradient(-45deg,#1e293b_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#1e293b_75%),linear-gradient(-45deg,transparent_75%,#1e293b_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] bg-slate-900";

  const rMeta = RARITY_META[creature.rarity];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5">
      <div
        className={`relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 bg-[#0d152b] p-4 shadow-2xl sm:p-6 ${rMeta.borderClass}`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          aria-label="Đóng"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex flex-wrap items-center gap-2 pr-8">
          <RarityBadge rarity={creature.rarity} size="md" />
          <ElementBadge element={creature.element} size="md" />
          <h2 className="text-lg font-extrabold text-white">{creature.name}</h2>
          <span className="font-mono text-xs text-slate-400">({creature.id})</span>
        </div>

        {/* Live Preview Box */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-5 space-y-2.5">
            <div
              className={`flex h-48 flex-col items-center justify-center rounded-2xl border border-slate-700 ${bgClass}`}
            >
              <CreatureSprite
                creatureId={creature.id}
                creatureOverride={previewOverride}
                state={previewState}
                size={previewSize}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex gap-1">
                {(["idle", "attack", "hit"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setPreviewState(st)}
                    className={`rounded-md border px-2 py-1 font-mono font-bold uppercase ${
                      previewState === st
                        ? "border-yellow-400 bg-yellow-400/20 text-yellow-200"
                        : "border-slate-700 bg-slate-900 text-slate-400"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="flex gap-1">
                {(
                  [
                    ["checker", "Ca-rô"],
                    ["dark", "Tối"],
                    ["light", "Sáng"],
                  ] as const
                ).map(([bg, label]) => (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => setPreviewBg(bg)}
                    className={`rounded-md border px-1.5 py-1 font-semibold ${
                      previewBg === bg
                        ? "border-sky-400 bg-sky-500/20 text-sky-200"
                        : "border-slate-700 bg-slate-900 text-slate-400"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>Kích thước xem thử: {previewSize}px</span>
              <input
                type="range"
                min={48}
                max={160}
                step={8}
                value={previewSize}
                onChange={(e) => setPreviewSize(Number(e.target.value))}
                className="w-32 accent-yellow-400"
              />
            </label>
          </div>

          {/* 3-Mode Upload Panel */}
          <div className="md:col-span-7 flex flex-col">
            {/* Mode Tabs */}
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-800 bg-slate-950/70 p-1">
              <button
                type="button"
                onClick={() => setTab("spritesheet")}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition ${
                  tab === "spritesheet"
                    ? "bg-sky-500/25 text-sky-200 border border-sky-400/60"
                    : "text-slate-400 hover:text-white border border-transparent"
                }`}
              >
                <Grid className="h-4 w-4" />
                <span>1. Sprite Sheet</span>
              </button>

              <button
                type="button"
                onClick={() => setTab("animated")}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition ${
                  tab === "animated"
                    ? "bg-purple-500/25 text-purple-200 border border-purple-400/60"
                    : "text-slate-400 hover:text-white border border-transparent"
                }`}
              >
                <Film className="h-4 w-4" />
                <span>2. GIF / WebP</span>
              </button>

              <button
                type="button"
                onClick={() => setTab("stitch")}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-[11px] font-bold transition ${
                  tab === "stitch"
                    ? "bg-emerald-500/25 text-emerald-200 border border-emerald-400/60"
                    : "text-slate-400 hover:text-white border border-transparent"
                }`}
              >
                <Layers className="h-4 w-4" />
                <span>3. Ghép Frame</span>
              </button>
            </div>

            {/* Tab 1: Sprite Sheet PNG */}
            {tab === "spritesheet" && (
              <div className="mt-3 space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs">
                <p className="text-slate-300">
                  <strong>Khuyên dùng nhất:</strong> File PNG ngang gồm N frame vuông (vd{" "}
                  <code>128x64</code> = 2 frame <code>64x64</code>). Pixel nét tuyệt đối và dễ chỉnh FPS.
                </p>

                <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-sky-400/50 bg-sky-500/5 px-4 py-4 text-center transition hover:bg-sky-500/10">
                  <Upload className="h-5 w-5 text-sky-300" />
                  <span className="font-bold text-sky-200">
                    {sheetFile ? sheetFile.name : "Chọn file PNG Sprite Sheet ngang"}
                  </span>
                  {sheetDimensions && (
                    <span className="font-mono text-[10px] text-slate-400">
                      Kích thước thật: {sheetDimensions.w}x{sheetDimensions.h}px → Tự tính {frames} frame
                    </span>
                  )}
                  <input
                    type="file"
                    accept="image/png"
                    className="hidden"
                    onChange={(e) => handleSelectSheet(e.target.files?.[0])}
                  />
                </label>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold text-slate-400">
                      Frame Size (px)
                    </label>
                    <input
                      type="number"
                      min={16}
                      max={512}
                      value={frameSize}
                      onChange={(e) => setFrameSize(Math.max(16, Number(e.target.value) || 64))}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-bold text-slate-400">
                      Số Frame
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={64}
                      value={frames}
                      onChange={(e) => setFrames(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-bold text-slate-400">
                      Tốc độ (FPS)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={fps}
                      onChange={(e) => setFps(Math.max(1, Number(e.target.value) || 4))}
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Animated GIF / WebP */}
            {tab === "animated" && (
              <div className="mt-3 space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs">
                <p className="text-slate-300">
                  Upload trực tiếp 1 file <strong>GIF</strong> hoặc <strong>WebP động (lossless)</strong>.
                  Trình duyệt tự chạy animation mà không cần nhập số frame hay FPS.
                </p>

                <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-purple-400/50 bg-purple-500/5 px-4 py-5 text-center transition hover:bg-purple-500/10">
                  <Film className="h-6 w-6 text-purple-300" />
                  <span className="font-bold text-purple-200">
                    {animFile ? animFile.name : "Chọn file .gif hoặc .webp động"}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Tối đa 4 MB • Ưu tiên WebP lossless để nền trong suốt đẹp không răng cưa
                  </span>
                  <input
                    type="file"
                    accept="image/gif,image/webp"
                    className="hidden"
                    onChange={(e) => handleSelectAnim(e.target.files?.[0])}
                  />
                </label>

                <div className="rounded-lg border border-purple-400/25 bg-purple-500/10 p-2.5 text-[11px] text-purple-200">
                  Lưu ý: Với GIF/WebP động, trạng thái <code>attack</code> / <code>hit</code> vẫn
                  chạy hiệu ứng lao tới và chớp đỏ, chỉ không đổi sang hàng animation khác.
                </div>
              </div>
            )}

            {/* Tab 3: Stitch multiple PNG frames */}
            {tab === "stitch" && (
              <div className="mt-3 space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs">
                <p className="text-slate-300">
                  Chọn nhiều ảnh <strong>PNG frame lẻ</strong> (tối đa 16). Trình duyệt sẽ{" "}
                  <strong>tự ghép ngang thành 1 PNG Sprite Sheet chuẩn</strong> (không làm mờ pixel).
                </p>

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-emerald-400/50 bg-emerald-500/5 px-3 py-3 font-bold text-emerald-200 transition hover:bg-emerald-500/10">
                  <Upload className="h-4 w-4" />
                  <span>Chọn nhiều file PNG (thêm frame)</span>
                  <input
                    type="file"
                    accept="image/png"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      void handleAddStitchFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <span>Cỡ ô:</span>
                    <select
                      value={stitchSize}
                      onChange={(e) => setStitchSize(Number(e.target.value))}
                      className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-xs text-white"
                    >
                      {FRAME_SIZE_PRESETS.map((sz) => (
                        <option key={sz} value={sz}>
                          {sz}x{sz}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <span>FPS:</span>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={stitchFps}
                      onChange={(e) => setStitchFps(Math.max(1, Number(e.target.value) || 4))}
                      className="w-16 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-xs text-white"
                    />
                  </label>
                  {stitchedPreviewUrl && (
                    <button
                      type="button"
                      onClick={handleDownloadStitched}
                      className="ml-auto flex items-center gap-1 rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-200 hover:bg-slate-700"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Tải PNG ghép
                    </button>
                  )}
                </div>

                {stitchFrames.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {stitchFrames.map((f, idx) => (
                      <div
                        key={f.id}
                        className="flex shrink-0 flex-col items-center rounded-lg border border-slate-700 bg-slate-900 p-1.5"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={f.url}
                          alt={f.name}
                          className="pixelated h-12 w-12 object-contain bg-slate-950 rounded"
                        />
                        <span className="mt-0.5 font-mono text-[9px] text-slate-400">
                          F{idx + 1}
                        </span>
                        <div className="mt-1 flex items-center gap-0.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveFrame(idx, -1)}
                            className="rounded bg-slate-800 p-0.5 text-slate-300 disabled:opacity-30"
                            title="Dịch trái"
                          >
                            <ArrowLeft className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === stitchFrames.length - 1}
                            onClick={() => moveFrame(idx, 1)}
                            className="rounded bg-slate-800 p-0.5 text-slate-300 disabled:opacity-30"
                            title="Dịch phải"
                          >
                            <ArrowRight className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFrame(idx)}
                            className="rounded bg-rose-500/20 p-0.5 text-rose-300"
                            title="Xóa frame"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Save Actions */}
            <div className="mt-auto pt-4 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-700"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={saving || !writable}
                onClick={() => void handleSave()}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-[0_0_16px_rgba(250,204,21,0.3)] hover:brightness-110 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Đang lưu..." : "Lưu Visual & Áp Dụng"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
