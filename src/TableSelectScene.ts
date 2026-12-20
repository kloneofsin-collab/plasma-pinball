import Phaser from "phaser";

export const HUB_SCENE = "TableSelectScene";

export interface TableDef {
  key: string;
  hash: string;
  title: string;
  tagline: string;
  features: string[];
  accent: number;
  accent2: number;
  accentCss: string;
  accent2Css: string;
  scoreKey: string;
  defaultBest: number;
  motif: "plasma" | "neon" | "quantum";
}

export const TABLES: TableDef[] = [
  {
    key: "PlasmaPinballScene",
    hash: "plasma",
    title: "PLASMA PINBALL",
    tagline: "QUANTUM REACTOR",
    features: ["Hyper Loop", "Wormhole Multiball"],
    accent: 0xa855f7,
    accent2: 0x38bdf8,
    accentCss: "#c084fc",
    accent2Css: "#38bdf8",
    scoreKey: "plasma_pinball_grand_champion_v1",
    defaultBest: 987_654_320,
    motif: "plasma"
  },
  {
    key: "NeonGravityScene",
    hash: "neon-gravity",
    title: "NEON GRAVITY",
    tagline: "ZERO-G ZONE",
    features: ["Gravity Core", "Vortex Multiball"],
    accent: 0xec4899,
    accent2: 0x22d3ee,
    accentCss: "#f472b6",
    accent2Css: "#22d3ee",
    scoreKey: "neon_gravity_pinball_best_v1",
    defaultBest: 0,
    motif: "neon"
  },
  {
    key: "QuantumPinballScene",
    hash: "quantum",
    title: "QUANTUM PINBALL",
    tagline: "SUPERPOSITION & COLLAPSE",
    features: ["Superposition Ramps", "Entangled Gate", "Collapse Multiball"],
    accent: 0xd4a017,
    accent2: 0x00f0ff,
    accentCss: "#f5c542",
    accent2Css: "#00f0ff",
    scoreKey: "quantum_pinball_best_v1",
    defaultBest: 0,
    motif: "quantum"
  }
];

export function readBest(def: TableDef): number {
  try {
    const saved = window.localStorage.getItem(def.scoreKey);
    const parsed = saved ? parseInt(saved, 10) : NaN;
    if (!Number.isNaN(parsed) && parsed > def.defaultBest) return parsed;
  } catch {
    // ignore storage errors
  }
  return def.defaultBest;
}

type FsDoc = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };

export function isFullscreen(): boolean {
  const d = document as FsDoc;
  return Boolean(document.fullscreenElement || d.webkitFullscreenElement);
}

export function toggleFullscreen(): void {
  const d = document as FsDoc;
  const el = document.documentElement as FsEl;
  try {
    if (isFullscreen()) {
      if (document.exitFullscreen) void document.exitFullscreen().catch(() => undefined);
      else if (d.webkitExitFullscreen) d.webkitExitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen({ navigationUI: "hide" }).catch(() => undefined);
    } else if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen();
    }
  } catch {
    // fullscreen not supported
  }
}

export function requestFullscreenBestEffort(): void {
  if (!isFullscreen()) toggleFullscreen();
}

function setHash(hash: string): void {
  try {
    const url = new URL(window.location.href);
    url.hash = hash;
    window.history.replaceState(null, "", url.toString());
  } catch {
    // ignore
  }
}

/** Cleanly leave a table scene and return to the hub with fresh high scores. */
export function returnToHub(scene: Phaser.Scene): void {
  setHash("");
  scene.scene.start(HUB_SCENE);
}

interface Star {
  x: number;
  y: number;
  r: number;
  speed: number;
  phase: number;
  color: number;
}

export class TableSelectScene extends Phaser.Scene {
  private bgGfx!: Phaser.GameObjects.Graphics;
  private ui!: Phaser.GameObjects.Container;
  private stars: Star[] = [];
  private t = 0;
  private cardHits: Array<{ rect: Phaser.Geom.Rectangle; def: TableDef; glow: Phaser.GameObjects.Graphics }> = [];
  private fsBtn!: Phaser.GameObjects.Text;
  private launching = false;
  private readonly onResize = (): void => this.layout();
  private readonly onFsChange = (): void => this.refreshFs();

  constructor() {
    super(HUB_SCENE);
  }

  public create(): void {
    this.launching = false;
    this.cameras.main.setZoom(1);
    this.cameras.main.setScroll(0, 0);
    this.bgGfx = this.add.graphics().setDepth(0);
    this.ui = this.add.container(0, 0).setDepth(5);
    this.seedStars();
    this.layout();

    this.scale.on("resize", this.onResize);
    document.addEventListener("fullscreenchange", this.onFsChange);
    document.addEventListener("webkitfullscreenchange", this.onFsChange);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.cleanup, this);
    this.events.once(Phaser.Scenes.Events.DESTROY, this.cleanup, this);

    (window as unknown as Record<string, unknown>).__ARCADE_SCENE__ = () => this.scene.key;
  }

  private cleanup(): void {
    this.scale.off("resize", this.onResize);
    document.removeEventListener("fullscreenchange", this.onFsChange);
    document.removeEventListener("webkitfullscreenchange", this.onFsChange);
  }

  private seedStars(): void {
    this.stars = [];
    const colors = [0xa855f7, 0x38bdf8, 0xec4899, 0xf5c542, 0x00f0ff, 0xffffff];
    for (let i = 0; i < 90; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.6,
        speed: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        color: colors[i % colors.length]
      });
    }
  }

  private refreshFs(): void {
    if (this.fsBtn && this.fsBtn.active) this.fsBtn.setColor(isFullscreen() ? "#38bdf8" : "#e2e8f0");
  }

  public update(_time: number, delta: number): void {
    this.t += delta / 1000;
    for (const s of this.stars) {
      s.y -= (s.speed * delta) / 1000 / Math.max(1, this.scale.height);
      if (s.y < -0.02) s.y = 1.02;
    }
    this.drawBackground();
    for (let i = 0; i < this.cardHits.length; i++) {
      const g = this.cardHits[i].glow;
      g.setAlpha(0.55 + 0.45 * Math.sin(this.t * 2 + i * 1.3));
    }
  }

  private drawBackground(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    const g = this.bgGfx;
    g.clear();
    g.fillStyle(0x03040a, 1);
    g.fillRect(0, 0, w, h);
    // soft cabinet glow bands
    g.fillStyle(0x1a0b33, 0.55);
    g.fillEllipse(w * 0.5, h * 0.18, w * 1.3, h * 0.5);
    g.fillStyle(0x061a2b, 0.35);
    g.fillEllipse(w * 0.5, h * 0.95, w * 1.4, h * 0.5);

    // perspective-ish neon grid
    const horizon = h * 0.62;
    const spacing = Math.max(28, Math.min(w, h) / 14);
    const drift = (this.t * 14) % spacing;
    g.lineStyle(1, 0x7c3aed, 0.16);
    for (let y = horizon + drift; y < h; y += spacing) {
      g.lineBetween(0, y, w, y);
    }
    g.lineStyle(1, 0x22d3ee, 0.1);
    for (let y = drift - spacing; y < horizon; y += spacing) {
      g.lineBetween(0, y, w, y);
    }
    for (let x = drift - spacing; x < w + spacing; x += spacing) {
      g.lineBetween(x, 0, x, h);
    }

    for (const s of this.stars) {
      const a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(this.t * 1.7 + s.phase));
      g.fillStyle(s.color, a);
      g.fillCircle(s.x * w, s.y * h, s.r);
    }
  }

  private layout(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    this.ui.removeAll(true);
    this.cardHits = [];
    this.drawBackground();

    const portrait = h >= w;
    const pad = Math.max(12, Math.min(w, h) * 0.03);

    // Header
    const headerH = portrait ? Math.min(120, h * 0.15) : Math.min(110, h * 0.16);
    const titleSize = Math.round(Math.max(22, Math.min(46, (w - pad * 2 - 96) / 8.6, w * (portrait ? 0.1 : 0.045))));
    const title = this.add
      .text(w / 2, headerH * 0.42, "PINBALL ARCADE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: `${titleSize}px`,
        fontStyle: "bold",
        color: "#f8fafc",
        stroke: "#a855f7",
        strokeThickness: Math.max(3, Math.round(titleSize / 7))
      })
      .setOrigin(0.5);
    const subSize = Math.round(Math.max(11, Math.min(18, titleSize * 0.42)));
    const sub = this.add
      .text(w / 2, headerH * 0.42 + titleSize * 0.85, "CHOOSE YOUR TABLE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: `${subSize}px`,
        fontStyle: "bold",
        color: "#67e8f9",
        letterSpacing: 3
      })
      .setOrigin(0.5);
    this.ui.add([title, sub]);

    const fsSize = Math.round(Math.max(16, Math.min(22, w * 0.05)));
    this.fsBtn = this.add
      .text(w - pad - 4, pad + 2, "\u26F6", {
        fontFamily: "system-ui, sans-serif",
        fontSize: `${fsSize}px`,
        fontStyle: "bold",
        color: "#e2e8f0",
        backgroundColor: "#151033",
        padding: { x: 10, y: 6 }
      })
      .setOrigin(1, 0)
      .setInteractive({ useHandCursor: true });
    this.fsBtn.on("pointerdown", (_p: Phaser.Input.Pointer, _x: number, _y: number, ev: Phaser.Types.Input.EventData) => {
      ev.stopPropagation();
      toggleFullscreen();
    });
    this.refreshFs();
    this.ui.add(this.fsBtn);

    // Cards area
    const top = headerH + pad * 0.4;
    const bottom = h - pad - (portrait ? 22 : 26);
    const areaH = bottom - top;
    const areaW = w - pad * 2;
    const gap = Math.max(10, Math.min(22, (portrait ? areaH : areaW) * 0.03));

    TABLES.forEach((def, i) => {
      let x: number, y: number, cw: number, ch: number;
      if (portrait) {
        cw = Math.min(areaW, 560);
        ch = (areaH - gap * 2) / 3;
        x = (w - cw) / 2;
        y = top + i * (ch + gap);
      } else {
        cw = (areaW - gap * 2) / 3;
        ch = Math.min(areaH, 640);
        x = pad + i * (cw + gap);
        y = top + (areaH - ch) / 2;
      }
      this.buildCard(def, x, y, cw, ch, portrait);
    });

    const foot = this.add
      .text(w / 2, h - pad * 0.5 - 6, "TAP A CABINET TO PLAY  \u2022  TABLES RETURNS HERE", {
        fontFamily: "system-ui, sans-serif",
        fontSize: `${Math.round(Math.max(9, Math.min(12, w * 0.028)))}px`,
        fontStyle: "bold",
        color: "#94a3b8",
        letterSpacing: 1
      })
      .setOrigin(0.5, 1);
    this.ui.add(foot);
  }

  private buildCard(def: TableDef, x: number, y: number, cw: number, ch: number, portrait: boolean): void {
    const c = this.add.container(x, y);
    const g = this.add.graphics();
    const radius = 16;
    g.fillStyle(0x070a16, 0.94);
    g.fillRoundedRect(0, 0, cw, ch, radius);
    g.fillStyle(def.accent, 0.1);
    g.fillRoundedRect(3, 3, cw - 6, ch - 6, radius - 2);
    g.lineStyle(3, def.accent, 0.95);
    g.strokeRoundedRect(0, 0, cw, ch, radius);
    g.lineStyle(1.5, def.accent2, 0.6);
    g.strokeRoundedRect(6, 6, cw - 12, ch - 12, radius - 4);
    // cabinet legs hint
    g.fillStyle(def.accent, 0.8);
    g.fillRoundedRect(cw * 0.12, ch - 2, 14, 8, 2);
    g.fillRoundedRect(cw * 0.88 - 14, ch - 2, 14, 8, 2);
    c.add(g);

    const glow = this.add.graphics();
    glow.lineStyle(6, def.accent2, 0.35);
    glow.strokeRoundedRect(-3, -3, cw + 6, ch + 6, radius + 3);
    c.add(glow);

    const best = readBest(def);
    const horiz = portrait && cw > ch * 1.25;

    if (horiz) {
      const artW = Math.min(ch * 0.9, cw * 0.28);
      this.drawMotif(c, def, artW * 0.5 + 10, ch * 0.5, Math.min(artW, ch) * 0.36);
      const tx = artW + 20;
      const right = cw - 16;
      const avail = right - tx;
      const titleSize = Math.round(Math.max(15, Math.min(30, avail / (def.title.length * 0.78), ch * 0.2)));
      const title = this.add
        .text(tx, ch * 0.22, def.title, {
          fontFamily: "Orbitron, system-ui, sans-serif",
          fontSize: `${titleSize}px`,
          fontStyle: "bold italic",
          color: def.accentCss,
          stroke: "#02030a",
          strokeThickness: 3
        })
        .setOrigin(0, 0.5);
      const tagSize = Math.max(9, Math.round(titleSize * 0.48));
      const tag = this.add
        .text(tx, ch * 0.22 + titleSize * 0.62 + tagSize * 0.7, def.tagline, {
          fontFamily: "Orbitron, system-ui, sans-serif",
          fontSize: `${tagSize}px`,
          fontStyle: "bold",
          color: def.accent2Css,
          letterSpacing: 1
        })
        .setOrigin(0, 0.5);
      const feat = this.add
        .text(tx, ch * 0.6, def.features.join("  \u2022  "), {
          fontFamily: "system-ui, sans-serif",
          fontSize: `${Math.max(10, Math.round(titleSize * 0.5))}px`,
          color: "#cbd5e1",
          wordWrap: { width: avail }
        })
        .setOrigin(0, 0.5);
      const bw = Math.min(104, avail * 0.42);
      const bh = Math.min(42, ch * 0.22);
      const bestText = this.add
        .text(tx, ch * 0.82, `BEST  ${best.toLocaleString("en-US")}`, {
          fontFamily: "Orbitron, system-ui, sans-serif",
          fontSize: `${Math.max(11, Math.round(titleSize * 0.58))}px`,
          fontStyle: "bold",
          color: "#f8fafc"
        })
        .setOrigin(0, 0.5);
      const bestRoom = avail - bw - 12;
      if (bestText.width > bestRoom) bestText.setFontSize(Math.max(9, Math.floor(bestText.style.fontSize ? parseFloat(String(bestText.style.fontSize)) * bestRoom / bestText.width : 10)));
      c.add([title, tag, feat, bestText]);
      this.addPlayBadge(c, right - bw / 2, ch * 0.82, bw, bh, def);
    } else {
      const artR = Math.min(cw * 0.26, ch * 0.17);
      this.drawMotif(c, def, cw / 2, ch * 0.24, artR);
      const titleSize = Math.round(Math.max(16, Math.min(32, Math.min(cw / 8.4, ch * 0.075))));
      const title = this.add
        .text(cw / 2, ch * 0.47, def.title, {
          fontFamily: "Orbitron, system-ui, sans-serif",
          fontSize: `${titleSize}px`,
          fontStyle: "bold italic",
          color: def.accentCss,
          stroke: "#02030a",
          strokeThickness: 3,
          align: "center"
        })
        .setOrigin(0.5);
      const tag = this.add
        .text(cw / 2, ch * 0.47 + titleSize * 0.95, def.tagline, {
          fontFamily: "Orbitron, system-ui, sans-serif",
          fontSize: `${Math.max(9, Math.round(titleSize * 0.46))}px`,
          fontStyle: "bold",
          color: def.accent2Css,
          letterSpacing: 1
        })
        .setOrigin(0.5);
      const feat = this.add
        .text(cw / 2, ch * 0.64, def.features.join("\n"), {
          fontFamily: "system-ui, sans-serif",
          fontSize: `${Math.max(11, Math.round(titleSize * 0.5))}px`,
          color: "#cbd5e1",
          align: "center",
          lineSpacing: 3
        })
        .setOrigin(0.5);
      const bestText = this.add
        .text(cw / 2, ch * 0.78, `BEST  ${best.toLocaleString("en-US")}`, {
          fontFamily: "Orbitron, system-ui, sans-serif",
          fontSize: `${Math.max(11, Math.round(titleSize * 0.56))}px`,
          fontStyle: "bold",
          color: "#f8fafc"
        })
        .setOrigin(0.5);
      c.add([title, tag, feat, bestText]);
      const bw = Math.min(cw * 0.5, 150);
      const bh = Math.min(48, ch * 0.11);
      this.addPlayBadge(c, cw / 2, ch * 0.9, bw, bh, def);
    }

    const hit = this.add.zone(cw / 2, ch / 2, cw, ch).setInteractive({ useHandCursor: true });
    hit.on("pointerdown", () => this.launch(def, c));
    c.add(hit);
    this.ui.add(c);
    this.cardHits.push({ rect: new Phaser.Geom.Rectangle(x, y, cw, ch), def, glow });
  }

  private addPlayBadge(c: Phaser.GameObjects.Container, cx: number, cy: number, bw: number, bh: number, def: TableDef): void {
    const bg = this.add.graphics();
    bg.fillStyle(def.accent, 0.95);
    bg.fillRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
    bg.lineStyle(2, def.accent2, 0.95);
    bg.strokeRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
    const label = this.add
      .text(cx, cy, "\u25B6 PLAY", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: `${Math.round(Math.max(12, Math.min(20, bh * 0.48)))}px`,
        fontStyle: "bold",
        color: "#05060c"
      })
      .setOrigin(0.5);
    c.add([bg, label]);
  }

  private drawMotif(c: Phaser.GameObjects.Container, def: TableDef, cx: number, cy: number, r: number): void {
    const g = this.add.graphics();
    g.fillStyle(def.accent, 0.12);
    g.fillCircle(cx, cy, r * 1.25);
    if (def.motif === "plasma") {
      g.lineStyle(3, def.accent, 0.95);
      g.strokeCircle(cx, cy, r);
      g.lineStyle(2, def.accent2, 0.9);
      g.strokeCircle(cx, cy, r * 0.68);
      g.fillStyle(def.accent2, 1);
      g.fillCircle(cx, cy, r * 0.34);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(cx, cy, r * 0.15);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        g.fillStyle(i % 2 ? def.accent2 : def.accent, 1);
        g.fillCircle(cx + Math.cos(a) * r * 1.15, cy + Math.sin(a) * r * 1.15, r * 0.09);
      }
    } else if (def.motif === "neon") {
      g.lineStyle(3, def.accent, 0.95);
      g.strokeCircle(cx, cy, r);
      g.lineStyle(2, def.accent2, 0.9);
      g.beginPath();
      g.arc(cx, cy, r * 0.7, Math.PI * 0.15, Math.PI * 1.35);
      g.strokePath();
      g.lineStyle(2, 0xf59e0b, 0.9);
      g.beginPath();
      g.arc(cx, cy, r * 0.45, Math.PI * 1.1, Math.PI * 2.4);
      g.strokePath();
      g.fillStyle(0xffffff, 1);
      g.fillCircle(cx, cy, r * 0.16);
      // orbiting ball
      g.fillStyle(def.accent2, 1);
      g.fillCircle(cx + r * 0.95, cy - r * 0.55, r * 0.16);
    } else {
      // atom orbits
      g.lineStyle(2.5, def.accent, 0.95);
      for (let k = 0; k < 3; k++) {
        g.save();
        // approximate rotated ellipse with polygon
        const rot = (k / 3) * Math.PI;
        const pts: Phaser.Math.Vector2[] = [];
        for (let i = 0; i <= 40; i++) {
          const a = (i / 40) * Math.PI * 2;
          const ex = Math.cos(a) * r * 1.15;
          const ey = Math.sin(a) * r * 0.42;
          pts.push(new Phaser.Math.Vector2(cx + ex * Math.cos(rot) - ey * Math.sin(rot), cy + ex * Math.sin(rot) + ey * Math.cos(rot)));
        }
        g.strokePoints(pts, false);
        g.restore();
      }
      g.fillStyle(def.accent2, 1);
      g.fillCircle(cx, cy, r * 0.26);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(cx, cy, r * 0.1);
    }
    c.add(g);
  }

  private launch(def: TableDef, card: Phaser.GameObjects.Container): void {
    if (this.launching) return;
    this.launching = true;
    requestFullscreenBestEffort();
    setHash(def.hash);
    this.tweens.add({
      targets: card,
      scale: 0.97,
      duration: 80,
      yoyo: true,
      onComplete: () => this.scene.start(def.key)
    });
  }
}

export function tableKeyFromUrl(): string | null {
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  const query = new URLSearchParams(window.location.search).get("table")?.toLowerCase() ?? "";
  const wanted = hash || query;
  const found = TABLES.find((t) => t.hash === wanted);
  return found ? found.key : null;
}
