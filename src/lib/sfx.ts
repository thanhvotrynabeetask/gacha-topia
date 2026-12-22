/**
 * Bộ tạo âm thanh 8-bit bằng Web Audio API (không cần file mp3 ngoài).
 * Hỗ trợ bật/tắt thông qua sfx.setEnabled(boolean).
 */
class RetroSfxEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(flag: boolean): void {
    this.enabled = flag;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = "square",
    gainLevel = 0.08,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainLevel, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Tiếng click/chọn nút nhẹ */
  public playClick(): void {
    this.tone(520, 0.055, "square", 0.045, 0, 660);
  }

  /** Tiếng lắc máy gacha */
  public playGachaShake(): void {
    for (let i = 0; i < 6; i++) {
      this.tone(180 + (i % 2) * 75, 0.07, "square", 0.06, i * 0.085, 110);
    }
  }

  /** Tiếng mở bóng thường (C/B) */
  public playCapsuleOpen(): void {
    this.tone(330, 0.09, "triangle", 0.08, 0, 440);
    this.tone(440, 0.12, "square", 0.06, 0.07, 660);
  }

  /** Tiếng nổ phẩm chất cao (A/S) */
  public playHighRarityBurst(isLegendary: boolean): void {
    const notes = isLegendary
      ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
      : [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      this.tone(n, 0.16, idx === notes.length - 1 ? "triangle" : "square", 0.085, idx * 0.065);
    });
    if (isLegendary) {
      this.tone(1567.98, 0.36, "triangle", 0.09, 0.34, 1760);
    }
  }

  /** Tiếng tiến hóa chiến thú */
  public playEvolve(): void {
    const melody = [392, 493.88, 587.33, 783.99, 987.77];
    melody.forEach((f, idx) => {
      this.tone(f, 0.13, "square", 0.075, idx * 0.075);
    });
    this.tone(1174.66, 0.35, "triangle", 0.09, 0.38);
  }

  /** Tiếng nhận xu / điểm danh Daily */
  public playCoin(): void {
    this.tone(987.77, 0.08, "square", 0.06, 0);
    this.tone(1318.51, 0.18, "square", 0.065, 0.07);
  }

  /** Tiếng nối ngọc Match-3 (pitch tăng theo combo) */
  public playMatch(combo = 1): void {
    const base = 360 * Math.pow(1.12, Math.min(combo - 1, 7));
    this.tone(base, 0.09, "triangle", 0.085, 0, base * 1.25);
    this.tone(base * 1.5, 0.11, "square", 0.045, 0.05);
  }

  /** Tiếng đổi ngọc sai (trả về chỗ cũ) */
  public playInvalidSwap(): void {
    this.tone(210, 0.08, "sawtooth", 0.05, 0, 150);
  }

  /** Tiếng chiến thú lao lên tấn công (phân biệt thường / khắc hệ / chí mạng) */
  public playAttack(advantage = false, isCrit = false, element?: string): void {
    const pitchByEl: Record<string, number> = {
      kim: 320,
      moc: 240,
      thuy: 260,
      hoa: 195,
      tho: 140,
    };
    const base = (element && pitchByEl[element]) || 220;

    if (isCrit) {
      // Cú đòn chí mạng: tiếng chém trầm mạnh + ngân sáng sắc nét
      this.tone(base * 1.1, 0.08, "sawtooth", 0.1, 0, 68);
      this.tone(680, 0.09, "square", 0.075, 0.03, 1320);
      this.tone(1046.5, 0.18, "triangle", 0.085, 0.08, 1567.98);
      return;
    }

    this.tone(advantage ? base * 1.25 : base, 0.11, "sawtooth", 0.075, 0, 72);
    if (element === "kim") {
      this.tone(920, 0.06, "square", 0.04, 0.03, 620);
    } else if (element === "thuy") {
      this.tone(420, 0.1, "sine", 0.055, 0.02, 220);
    } else if (element === "hoa") {
      this.tone(150, 0.14, "sawtooth", 0.065, 0.02, 55);
    } else if (element === "tho") {
      this.tone(110, 0.15, "triangle", 0.09, 0.01, 48);
    }
    if (advantage) {
      this.tone(740, 0.09, "square", 0.055, 0.04, 980);
    }
  }

  /** Tiếng va chạm đòn đánh khi chiêu thức trúng đích */
  public playImpact(isCrit = false): void {
    if (isCrit) {
      this.tone(140, 0.16, "sawtooth", 0.11, 0, 42);
      this.tone(880, 0.12, "triangle", 0.075, 0.02, 440);
      this.tone(1320, 0.14, "square", 0.055, 0.05, 1760);
    } else {
      this.tone(185, 0.09, "sawtooth", 0.075, 0, 68);
      this.tone(420, 0.05, "square", 0.035, 0.01, 210);
    }
  }

  /** Tiếng hồi máu từ ngọc Tim */
  public playHeal(): void {
    this.tone(523.25, 0.1, "sine", 0.08, 0, 659.25);
    this.tone(659.25, 0.15, "sine", 0.08, 0.08, 880);
  }

  /** Tiếng tung kỹ năng đặc biệt (chung) */
  public playSkill(): void {
    this.tone(320, 0.12, "sawtooth", 0.08, 0, 960);
    this.tone(640, 0.18, "square", 0.07, 0.1, 1280);
    this.tone(160, 0.22, "sawtooth", 0.09, 0.2, 55);
  }

  /** Tiếng tung kỹ năng theo loại thẻ và hệ */
  public playSkillByKind(
    kind: "damage" | "heal" | "buff" | "debuff" | "hybrid",
    element?: string
  ): void {
    if (kind === "heal") {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        this.tone(f, 0.16, "sine", 0.075, idx * 0.06, f * 1.08);
      });
      return;
    }
    if (kind === "buff") {
      [392, 523.25, 659.25, 783.99].forEach((f, idx) => {
        this.tone(f, 0.12, "triangle", 0.075, idx * 0.055);
      });
      return;
    }
    if (kind === "debuff") {
      this.tone(520, 0.14, "sawtooth", 0.07, 0, 220);
      this.tone(340, 0.18, "square", 0.055, 0.09, 140);
      this.tone(240, 0.2, "sawtooth", 0.065, 0.18, 95);
      return;
    }

    // damage / hybrid
    const elShift =
      element === "kim" ? 1.25 : element === "tho" ? 0.78 : element === "hoa" ? 0.92 : element === "thuy" ? 1.12 : 1;
    this.tone(300 * elShift, 0.14, "sawtooth", 0.08, 0, 920 * elShift);
    this.tone(560 * elShift, 0.18, "square", 0.065, 0.09, 1180 * elShift);
    if (kind === "hybrid") {
      this.tone(783.99, 0.2, "triangle", 0.07, 0.18, 1046.5);
    }
  }

  /** Tiếng quái/boss gầm tung chiêu NỘ */
  public playEnemyUltimate(): void {
    this.tone(180, 0.24, "sawtooth", 0.095, 0, 62);
    this.tone(360, 0.16, "square", 0.07, 0.08, 140);
    this.tone(110, 0.28, "sawtooth", 0.09, 0.18, 48);
  }

  /** Tiếng mở màn ải / cảnh báo xuất hiện Boss */
  public playStageIntro(isBoss = false): void {
    if (isBoss) {
      this.tone(130.81, 0.22, "sawtooth", 0.09, 0, 110);
      this.tone(130.81, 0.22, "sawtooth", 0.09, 0.2, 98);
      this.tone(196, 0.18, "square", 0.075, 0.38, 185);
      this.tone(261.63, 0.38, "sawtooth", 0.095, 0.54, 146.83);
    } else {
      const notes = [330, 440, 523.25, 659.25];
      notes.forEach((f, idx) => {
        this.tone(f, 0.11, "triangle", 0.07, idx * 0.075);
      });
    }
  }

  /** Tiếng tích tắc đồng hồ khi sắp hết 15s */
  public playTimerTick(urgent = false): void {
    this.tone(urgent ? 980 : 660, 0.045, "square", urgent ? 0.055 : 0.032, 0, urgent ? 880 : 600);
  }

  /** Tiếng hết giờ 15s bị bỏ lượt */
  public playTimeout(): void {
    this.tone(310, 0.14, "sawtooth", 0.075, 0, 220);
    this.tone(220, 0.26, "sawtooth", 0.085, 0.14, 105);
  }

  /** Tiếng quái phản công */
  public playEnemyHit(): void {
    this.tone(150, 0.14, "sawtooth", 0.085, 0, 62);
  }

  /** Tiếng thắng ải */
  public playVictory(): void {
    const fanfare = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const delays = [0, 0.09, 0.18, 0.27, 0.36];
    const durs = [0.08, 0.08, 0.08, 0.08, 0.36];
    fanfare.forEach((f, i) => {
      this.tone(f, durs[i], "square", 0.07, delays[i]);
    });
  }

  /** Tiếng thua ải */
  public playDefeat(): void {
    const notes = [330, 293.66, 261.63, 196];
    notes.forEach((f, i) => {
      this.tone(f, 0.18, "sawtooth", 0.06, i * 0.14, f * 0.92);
    });
  }

  /** Tiếng xáo bàn cờ */
  public playShuffle(): void {
    for (let i = 0; i < 4; i++) {
      this.tone(300 + i * 110, 0.05, "triangle", 0.06, i * 0.05);
    }
  }
}

export const sfx = new RetroSfxEngine();
