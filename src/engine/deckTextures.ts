import * as THREE from "three";
import { PLAYFIELD_BOUNDS, PLAYFIELD_WIDTH } from "../tables/tableConfigs";
import type { TableTheme } from "../types";

export const DECK_MIN_Y = 186;
export const DECK_MAX_Y = 884;
export const DECK_SPAN_Y = DECK_MAX_Y - DECK_MIN_Y;

function mapX(x: number, w: number): number {
  return (x / PLAYFIELD_WIDTH) * w;
}

function mapY(y: number, h: number): number {
  return ((y - DECK_MIN_Y) / DECK_SPAN_Y) * h;
}

export interface DeckTextureBundle {
  colorMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  backglassMap: THREE.CanvasTexture;
  haloMap: THREE.CanvasTexture;
}

export function createBlueHaloTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, "rgba(125, 211, 252, 0.55)");
  g.addColorStop(0.28, "rgba(56, 189, 248, 0.34)");
  g.addColorStop(0.62, "rgba(37, 99, 235, 0.14)");
  g.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawBackglass(theme: TableTheme): THREE.CanvasTexture {
  const w = 1024;
  const h = 384;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  // Rich background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#050712");
  bg.addColorStop(0.5, theme.id === "quantum" ? "#0b0e18" : theme.id === "neon-gravity" ? "#100820" : "#0e0820");
  bg.addColorStop(1, "#04050c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Radial centerpiece glow
  const rg = ctx.createRadialGradient(w * 0.5, h * 0.56, 18, w * 0.5, h * 0.56, 360);
  if (theme.id === "plasma") {
    rg.addColorStop(0, "rgba(192, 132, 252, 0.45)");
    rg.addColorStop(0.45, "rgba(56, 189, 248, 0.18)");
    rg.addColorStop(1, "rgba(0, 0, 0, 0)");
  } else if (theme.id === "neon-gravity") {
    rg.addColorStop(0, "rgba(236, 72, 153, 0.45)");
    rg.addColorStop(0.45, "rgba(34, 211, 238, 0.18)");
    rg.addColorStop(1, "rgba(0, 0, 0, 0)");
  } else {
    rg.addColorStop(0, "rgba(245, 197, 66, 0.42)");
    rg.addColorStop(0.45, "rgba(0, 240, 255, 0.18)");
    rg.addColorStop(1, "rgba(0, 0, 0, 0)");
  }
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);

  // Geometric tech frame & ornamental rings
  ctx.strokeStyle = theme.primaryHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = theme.secondaryHex;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, w - 60, h - 60);

  // Decorative side bars / matrix lines
  for (let i = 0; i < 18; i++) {
    const xL = 56 + i * 10;
    const xR = w - 56 - i * 10;
    const barH = 40 + ((i * 37) % 140);
    ctx.fillStyle = i % 2 === 0 ? theme.primaryHex : theme.secondaryHex;
    ctx.globalAlpha = 0.18;
    ctx.fillRect(xL, h / 2 - barH / 2, 4, barH);
    ctx.fillRect(xR, h / 2 - barH / 2, 4, barH);
  }
  ctx.globalAlpha = 1;

  // Emblem ring behind title
  ctx.save();
  ctx.translate(w / 2, h * 0.58);
  ctx.strokeStyle = theme.secondaryHex;
  ctx.globalAlpha = 0.32;
  ctx.lineWidth = 2;
  for (let r = 64; r <= 136; r += 24) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Main Title
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = theme.primaryHex;
  ctx.shadowBlur = 28;
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 84px Orbitron, system-ui, sans-serif";
  ctx.fillText(theme.name, w / 2, h * 0.42);

  // Subtitle
  ctx.shadowColor = theme.secondaryHex;
  ctx.shadowBlur = 14;
  ctx.fillStyle = theme.secondaryHex;
  ctx.font = "700 26px Orbitron, system-ui, sans-serif";
  ctx.fillText(theme.subtitle, w / 2, h * 0.68);

  // Bottom status ticker line
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.font = "600 18px Orbitron, system-ui, sans-serif";
  ctx.fillText(">>  " + theme.badgeText + "  <<", w / 2, h * 0.84);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createDeckTextures(theme: TableTheme): DeckTextureBundle {
  const w = 1024;
  const h = 1408;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext("2d")!;

  const emCanvas = document.createElement("canvas");
  emCanvas.width = w;
  emCanvas.height = h;
  const ectx = emCanvas.getContext("2d")!;

  // 1. Base Deck Surface
  ctx.fillStyle = theme.deckBg;
  ctx.fillRect(0, 0, w, h);
  ectx.fillStyle = "#000000";
  ectx.fillRect(0, 0, w, h);

  // Subtle ambient deck gradient
  const deckGrad = ctx.createRadialGradient(w * 0.46, h * 0.56, 30, w * 0.46, h * 0.56, h * 0.6);
  if (theme.id === "plasma") {
    deckGrad.addColorStop(0, "rgba(109, 40, 217, 0.24)");
    deckGrad.addColorStop(0.55, "rgba(14, 165, 233, 0.08)");
    deckGrad.addColorStop(1, "rgba(5, 6, 14, 0.96)");
  } else if (theme.id === "neon-gravity") {
    deckGrad.addColorStop(0, "rgba(236, 72, 153, 0.22)");
    deckGrad.addColorStop(0.55, "rgba(34, 211, 238, 0.10)");
    deckGrad.addColorStop(1, "rgba(4, 5, 12, 0.96)");
  } else {
    deckGrad.addColorStop(0, "rgba(245, 197, 66, 0.18)");
    deckGrad.addColorStop(0.5, "rgba(0, 240, 255, 0.10)");
    deckGrad.addColorStop(1, "rgba(4, 6, 12, 0.98)");
  }
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Micro-pattern per table
  if (theme.id === "plasma") {
    // Carbon fiber weave
    ctx.fillStyle = "rgba(255,255,255,0.032)";
    for (let y = 0; y < h; y += 16) {
      for (let x = 0; x < w; x += 16) {
        if (((x + y) / 16) % 2 === 0) ctx.fillRect(x, y, 8, 8);
      }
    }
  } else if (theme.id === "neon-gravity") {
    // Cyberpunk circuit grid
    ctx.strokeStyle = "rgba(34, 211, 238, 0.09)";
    ctx.lineWidth = 1.5;
    for (let x = 0; x < w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else {
    // Quantum cosmic starfield + golden constellation arcs
    for (let i = 0; i < 240; i++) {
      const sx = (i * 197.3) % w;
      const sy = (i * 353.7) % h;
      const sr = (i % 3) + 0.8;
      ctx.fillStyle = i % 3 === 0 ? "rgba(245, 197, 66, 0.55)" : "rgba(0, 240, 255, 0.45)";
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    // Fine golden orbital arcs
    ctx.strokeStyle = "rgba(245, 197, 66, 0.16)";
    ctx.lineWidth = 2;
    for (let r = 120; r <= 440; r += 80) {
      ctx.beginPath();
      ctx.arc(mapX(249, w), mapY(520, h), r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Helper to stroke glowing lines on both color and emissive maps
  const drawNeonPath = (
    pts: { x: number; y: number }[],
    color: string,
    lineW: number,
    emissiveAlpha = 0.72
  ) => {
    for (const [target, alpha] of [
      [ctx, 0.9],
      [ectx, emissiveAlpha]
    ] as const) {
      target.save();
      target.strokeStyle = color;
      target.globalAlpha = alpha;
      target.lineWidth = lineW;
      target.lineCap = "round";
      target.lineJoin = "round";
      target.shadowColor = color;
      target.shadowBlur = lineW * 2.4;
      target.beginPath();
      pts.forEach((p, i) => {
        const px = mapX(p.x, w);
        const py = mapY(p.y, h);
        if (i === 0) target.moveTo(px, py);
        else target.lineTo(px, py);
      });
      target.stroke();
      target.restore();
    }
  };

  // 3. Playfield guide art & signature lanes
  if (theme.id === "plasma") {
    // Plasma energy streams from upper field down toward Plasma Core and flippers
    drawNeonPath(
      [
        { x: 136, y: 270 },
        { x: 158, y: 420 },
        { x: 196, y: 540 },
        { x: 186, y: 740 }
      ],
      "#38bdf8",
      8,
      0.65
    );
    drawNeonPath(
      [
        { x: 362, y: 270 },
        { x: 340, y: 420 },
        { x: 302, y: 540 },
        { x: 312, y: 740 }
      ],
      "#a855f7",
      8,
      0.65
    );
    // Hyper loop glowing rings on deck
    for (let i = 0; i < 5; i++) {
      const cx = mapX(64, w);
      const cy = mapY(346 + i * 26, h);
      for (const target of [ctx, ectx]) {
        target.save();
        target.strokeStyle = "#c084fc";
        target.lineWidth = 5;
        target.globalAlpha = 0.72;
        target.beginPath();
        target.ellipse(cx, cy, 34, 15, 0, 0, Math.PI * 2);
        target.stroke();
        target.restore();
      }
    }
  } else if (theme.id === "neon-gravity") {
    // Sweeping magenta & cyan laser guidance curves
    drawNeonPath(
      [
        { x: 86, y: 290 },
        { x: 182, y: 410 },
        { x: 249, y: 534 },
        { x: 174, y: 734 }
      ],
      "#22d3ee",
      9,
      0.75
    );
    drawNeonPath(
      [
        { x: 412, y: 290 },
        { x: 316, y: 410 },
        { x: 249, y: 534 },
        { x: 324, y: 734 }
      ],
      "#ec4899",
      9,
      0.75
    );
  } else {
    // Quantum gold & cyan S-curve tracks
    drawNeonPath(
      [
        { x: 120, y: 262 },
        { x: 84, y: 312 },
        { x: 132, y: 374 },
        { x: 88, y: 446 },
        { x: 112, y: 518 },
        { x: 180, y: 736 }
      ],
      "#00f0ff",
      8,
      0.7
    );
    drawNeonPath(
      [
        { x: 378, y: 262 },
        { x: 414, y: 312 },
        { x: 366, y: 374 },
        { x: 410, y: 446 },
        { x: 386, y: 518 },
        { x: 318, y: 736 }
      ],
      "#f5c542",
      8,
      0.65
    );
  }

  // 4. Special Zone decals & labels on the deck
  for (const z of theme.zones) {
    const zx = mapX(z.x, w);
    const zy = mapY(z.y, h);
    const zr = (z.radius / PLAYFIELD_WIDTH) * w * 1.35;
    const hex = "#" + z.color.toString(16).padStart(6, "0");

    for (const [target, alpha] of [
      [ctx, 0.92],
      [ectx, 0.72]
    ] as const) {
      target.save();
      target.globalAlpha = alpha;
      const rg = target.createRadialGradient(zx, zy, 4, zx, zy, zr);
      rg.addColorStop(0, hex);
      rg.addColorStop(0.5, hex + "44");
      rg.addColorStop(1, "rgba(0,0,0,0)");
      target.fillStyle = rg;
      target.beginPath();
      target.arc(zx, zy, zr, 0, Math.PI * 2);
      target.fill();

      target.strokeStyle = hex;
      target.lineWidth = 4;
      target.beginPath();
      target.arc(zx, zy, zr * 0.78, 0, Math.PI * 2);
      target.stroke();

      target.beginPath();
      target.arc(zx, zy, zr * 0.46, 0, Math.PI * 2);
      target.stroke();
      target.restore();
    }

    // Crisp label pill below zone
    ctx.save();
    ctx.font = "800 20px Orbitron, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const textW = ctx.measureText(z.label).width + 24;
    ctx.fillStyle = "rgba(5, 8, 18, 0.85)";
    ctx.strokeStyle = hex;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(zx - textW / 2, zy + zr * 0.82 - 14, textW, 28, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.fillText(z.label, zx, zy + zr * 0.82);
    ctx.restore();
  }

  // 5. Shooter lane chevron chevrons
  const sx = mapX(PLAYFIELD_BOUNDS.shooterCenterX, w);
  for (let y = 340; y <= 740; y += 56) {
    const sy = mapY(y, h);
    for (const target of [ctx, ectx]) {
      target.save();
      target.strokeStyle = theme.secondaryHex;
      target.globalAlpha = 0.42;
      target.lineWidth = 4;
      target.beginPath();
      target.moveTo(sx - 14, sy + 10);
      target.lineTo(sx, sy - 6);
      target.lineTo(sx + 14, sy + 10);
      target.stroke();
      target.restore();
    }
  }

  // 6. Center lower apron emblem
  const ax = mapX(PLAYFIELD_BOUNDS.centerX, w);
  const ay = mapY(842, h);
  ctx.save();
  ctx.textAlign = "center";
  ctx.font = "800 24px Orbitron, system-ui, sans-serif";
  ctx.fillStyle = theme.primaryHex;
  ctx.fillText(theme.name, ax, ay);
  ctx.restore();

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 4;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 4;

  return {
    colorMap,
    emissiveMap,
    backglassMap: drawBackglass(theme),
    haloMap: createBlueHaloTexture()
  };
}
