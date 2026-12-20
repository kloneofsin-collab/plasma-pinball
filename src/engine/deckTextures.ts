import * as THREE from "three";
import { PLAYFIELD_BOUNDS, PLAYFIELD_WIDTH } from "../tables/tableConfigs";
import type { TableTheme } from "../types";
import chillblazerRefUrl from "../assets/chillblazer-ref.jpg";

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

export function drawCannabisLeaf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  fill: string,
  stroke: string,
  glowBlur = 18
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.shadowColor = stroke;
  ctx.shadowBlur = glowBlur;
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(1.5, scale * 0.03);
  ctx.lineJoin = "round";

  // 7 iconic slender pointed blades radiating from base
  const blades: [number, number, number][] = [
    [0, 1.0, 0.17],
    [-0.48, 0.84, 0.15],
    [0.48, 0.84, 0.15],
    [-0.96, 0.64, 0.13],
    [0.96, 0.64, 0.13],
    [-1.44, 0.38, 0.10],
    [1.44, 0.38, 0.10]
  ];

  for (const [angle, lenFactor, widthFactor] of blades) {
    ctx.save();
    ctx.rotate(angle);
    const L = scale * lenFactor;
    const W = scale * widthFactor;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-W, -L * 0.42, 0, -L);
    ctx.quadraticCurveTo(W, -L * 0.42, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Central vein highlight
    ctx.beginPath();
    ctx.moveTo(0, -L * 0.08);
    ctx.lineTo(0, -L * 0.86);
    ctx.lineWidth = Math.max(1, scale * 0.015);
    ctx.strokeStyle = "rgba(220, 255, 230, 0.65)";
    ctx.stroke();
    ctx.restore();
  }

  // Stem
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(scale * 0.03, scale * 0.2, -scale * 0.02, scale * 0.36);
  ctx.lineWidth = Math.max(2, scale * 0.045);
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.restore();
}

export function createCannabisLeafEmblemTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, size, size);
  drawCannabisLeaf(ctx, size * 0.5, size * 0.64, 92, "rgba(34, 255, 102, 0.88)", "#7dff9e", 22);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createOrangeDmdTexture(text = "CHILLBLAZER"): THREE.CanvasTexture {
  const w = 1024;
  const h = 160;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  // Smoked dark LED panel background
  ctx.fillStyle = "#0a0502";
  ctx.fillRect(0, 0, w, h);

  // Subtle unlit dot grid across entire panel
  ctx.fillStyle = "rgba(255, 110, 15, 0.10)";
  const step = 10;
  for (let y = 10; y < h - 6; y += step) {
    for (let x = 10; x < w - 6; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Render text onto an offscreen mask canvas so we light up exact LED dots!
  const mask = document.createElement("canvas");
  mask.width = w;
  mask.height = h;
  const mctx = mask.getContext("2d")!;
  mctx.fillStyle = "#000";
  mctx.fillRect(0, 0, w, h);
  mctx.fillStyle = "#fff";
  mctx.textAlign = "center";
  mctx.textBaseline = "middle";
  mctx.font = "900 104px Orbitron, monospace, sans-serif";
  mctx.fillText(text, w / 2, h / 2 + 4);
  const data = mctx.getImageData(0, 0, w, h).data;

  // Draw glowing orange LED dots where text mask is active
  ctx.save();
  ctx.shadowColor = "#ff6a00";
  ctx.shadowBlur = 12;
  for (let y = 10; y < h - 6; y += step) {
    for (let x = 10; x < w - 6; x += step) {
      const idx = (y * w + x) * 4;
      if (data[idx] > 90) {
        ctx.fillStyle = "#ff941a";
        ctx.beginPath();
        ctx.arc(x, y, 4.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffd699";
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();

  // Orange LED inner border frame
  ctx.strokeStyle = "rgba(255, 128, 24, 0.55)";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function drawBackglass(theme: TableTheme): THREE.CanvasTexture {
  const w = 1024;
  const h = 384;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  if (theme.id === "chillblazer") {
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;

    const paintChillBackglass = (heroImg?: HTMLImageElement) => {
      // Deep psychedelic cosmic purple & emerald gradient
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#120426");
      bg.addColorStop(0.5, "#081c18");
      bg.addColorStop(1, "#180630");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Glowing cosmic aura bursts
      const auraL = ctx.createRadialGradient(w * 0.2, h * 0.5, 10, w * 0.2, h * 0.5, 280);
      auraL.addColorStop(0, "rgba(168, 85, 247, 0.55)");
      auraL.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = auraL;
      ctx.fillRect(0, 0, w, h);

      const auraR = ctx.createRadialGradient(w * 0.8, h * 0.5, 10, w * 0.8, h * 0.5, 280);
      auraR.addColorStop(0, "rgba(34, 211, 238, 0.42)");
      auraR.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = auraR;
      ctx.fillRect(0, 0, w, h);

      const auraC = ctx.createRadialGradient(w * 0.5, h * 0.54, 16, w * 0.5, h * 0.54, 340);
      auraC.addColorStop(0, "rgba(34, 255, 102, 0.48)");
      auraC.addColorStop(0.55, "rgba(168, 85, 247, 0.22)");
      auraC.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = auraC;
      ctx.fillRect(0, 0, w, h);

      // Side glowing cannabis leaves
      drawCannabisLeaf(ctx, 136, h * 0.66, 98, "rgba(34, 255, 102, 0.58)", "#22ff66", 18);
      drawCannabisLeaf(ctx, w - 136, h * 0.66, 98, "rgba(34, 255, 102, 0.58)", "#22ff66", 18);

      // Composite Philip's ChillBlazer cover ref cleanly into the center frame!
      if (heroImg && heroImg.naturalWidth > 0) {
        const cropW = heroImg.naturalWidth * 0.86;
        const cropH = heroImg.naturalHeight * 0.54;
        const cropX = heroImg.naturalWidth * 0.07;
        const cropY = heroImg.naturalHeight * 0.28;
        const dstW = 460;
        const dstH = 310;
        const dstX = (w - dstW) * 0.5;
        const dstY = 66;

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(dstX, dstY, dstW, dstH, 26);
        ctx.clip();
        ctx.drawImage(heroImg, cropX, cropY, cropW, cropH, dstX, dstY, dstW, dstH);
        // Subtle vignette so edges blend into cosmic purple/green aura
        const vig = ctx.createRadialGradient(w * 0.5, dstY + dstH * 0.5, dstW * 0.24, w * 0.5, dstY + dstH * 0.5, dstW * 0.62);
        vig.addColorStop(0, "rgba(0,0,0,0)");
        vig.addColorStop(1, "rgba(8, 4, 20, 0.72)");
        ctx.fillStyle = vig;
        ctx.fillRect(dstX, dstY, dstW, dstH);
        ctx.restore();

        // Neon green & gold hero border
        ctx.save();
        ctx.strokeStyle = "#22ff66";
        ctx.shadowColor = "#22ff66";
        ctx.shadowBlur = 18;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(dstX, dstY, dstW, dstH, 26);
        ctx.stroke();
        ctx.restore();
      }

      // Gold & neon-green outer arcade frame
      ctx.strokeStyle = "#f5c542";
      ctx.lineWidth = 5;
      ctx.strokeRect(14, 14, w - 28, h - 28);
      ctx.strokeStyle = "#22ff66";
      ctx.globalAlpha = 0.75;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(24, 24, w - 48, h - 48);
      ctx.globalAlpha = 1;

      // Bold arched neon-green CHILLBLAZER arcade title across top!
      const title = "CHILLBLAZER";
      ctx.save();
      ctx.font = "900 76px Orbitron, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const radius = 980;
      const arcSpan = 0.66;
      const baseAngle = -Math.PI / 2;
      for (let i = 0; i < title.length; i++) {
        const f = i / (title.length - 1) - 0.5;
        const a = baseAngle + f * arcSpan;
        ctx.save();
        ctx.translate(w * 0.5 + Math.cos(a) * radius, 82 + radius + Math.sin(a) * radius);
        ctx.rotate(a + Math.PI / 2);
        ctx.shadowColor = "#22ff66";
        ctx.shadowBlur = 24;
        ctx.lineWidth = 8;
        ctx.strokeStyle = "#04140a";
        ctx.strokeText(title[i], 0, 0);
        const grad = ctx.createLinearGradient(0, -34, 0, 34);
        grad.addColorStop(0, "#d9ff66");
        grad.addColorStop(0.5, "#39ff14");
        grad.addColorStop(1, "#00c853");
        ctx.fillStyle = grad;
        ctx.fillText(title[i], 0, 0);
        ctx.restore();
      }
      ctx.restore();

      tex.needsUpdate = true;
    };

    paintChillBackglass();
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => paintChillBackglass(img);
    img.src = chillblazerRefUrl;
    return tex;
  }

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
  } else if (theme.id === "chillblazer") {
    deckGrad.addColorStop(0, "rgba(34, 255, 102, 0.24)");
    deckGrad.addColorStop(0.38, "rgba(168, 85, 247, 0.22)");
    deckGrad.addColorStop(0.72, "rgba(34, 211, 238, 0.14)");
    deckGrad.addColorStop(1, "rgba(6, 4, 18, 0.98)");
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
  } else if (theme.id === "chillblazer") {
    // Psychedelic cosmic starfield + swirling purple, cyan, magenta & emerald nebula ribbons
    for (let i = 0; i < 280; i++) {
      const sx = (i * 211.7) % w;
      const sy = (i * 389.3) % h;
      const sr = (i % 3) + 0.9;
      const cols = ["rgba(34,255,102,0.55)", "rgba(168,85,247,0.55)", "rgba(34,211,238,0.5)", "rgba(245,197,66,0.55)"];
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    // Swirling cosmic nebula waves
    const nebulaColors = [
      "rgba(168, 85, 247, 0.20)",
      "rgba(34, 211, 238, 0.16)",
      "rgba(236, 72, 153, 0.15)",
      "rgba(34, 255, 102, 0.16)"
    ];
    for (let n = 0; n < 4; n++) {
      ctx.save();
      ctx.strokeStyle = nebulaColors[n];
      ctx.lineWidth = 42 - n * 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let t = 0; t <= 24; t++) {
        const f = t / 24;
        const px = w * (0.15 + 0.7 * (0.5 + 0.42 * Math.sin(f * Math.PI * 2.4 + n * 1.3)));
        const py = h * (0.08 + f * 0.84);
        if (t === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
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
  } else if (theme.id === "chillblazer") {
    // Glowing Left Guard Rail neon lane accent + right target bank accent
    drawNeonPath(
      [
        { x: 24, y: 356 },
        { x: 40, y: 396 },
        { x: 40, y: 560 },
        { x: 56, y: 624 },
        { x: 158, y: 760 }
      ],
      "#a855f7",
      8,
      0.72
    );
    drawNeonPath(
      [
        { x: 446, y: 378 },
        { x: 446, y: 576 },
        { x: 344, y: 760 }
      ],
      "#22d3ee",
      7,
      0.62
    );

    // Subtle glowing laser firing-line lane through the 3 enemy positions from the mid-right Cosmic Cannon
    drawNeonPath(
      [
        { x: 410, y: 536 },
        { x: 306, y: 526 },
        { x: 226, y: 518 },
        { x: 146, y: 510 },
        { x: 96, y: 505 }
      ],
      "#22ff66",
      4,
      0.42
    );

    // Crimson/orange danger rings under the 3 Enemy Drones
    for (const [ex, ey] of [[306, 526], [226, 518], [146, 510]]) {
      const px = mapX(ex, w);
      const py = mapY(ey, h);
      for (const [target, alpha] of [[ctx, 0.85], [ectx, 0.7]] as const) {
        target.save();
        target.globalAlpha = alpha;
        target.strokeStyle = "#ff4500";
        target.lineWidth = 4;
        target.beginPath();
        target.arc(px, py, 34, 0, Math.PI * 2);
        target.stroke();
        target.restore();
      }
    }

    // Large glowing neon-green cannabis leaf centerpiece at (249, 594)!
    const leafCx = mapX(249, w);
    const leafCy = mapY(598, h);
    for (const [target, alpha] of [[ctx, 0.92], [ectx, 0.82]] as const) {
      target.save();
      target.globalAlpha = alpha;
      drawCannabisLeaf(target, leafCx, leafCy, 136, "rgba(34, 255, 102, 0.52)", "#22ff66", 24);
      target.restore();
    }

    // Smaller glowing accent cannabis leaves
    for (const [lx, ly, ls] of [[150, 628, 38], [348, 628, 38], [249, 224, 42]]) {
      const ax = mapX(lx, w);
      const ay = mapY(ly, h);
      drawCannabisLeaf(ctx, ax, ay, ls, "rgba(34, 255, 102, 0.48)", "#39ff14", 12);
      drawCannabisLeaf(ectx, ax, ay, ls, "rgba(34, 255, 102, 0.42)", "#39ff14", 12);
    }

    // Warm golden arrow inserts pointing to Bong Lock, Laser Cannon, and center enemies
    const drawGoldArrow = (x: number, y: number, angleRad: number) => {
      const px = mapX(x, w);
      const py = mapY(y, h);
      for (const [target, alpha] of [[ctx, 0.95], [ectx, 0.82]] as const) {
        target.save();
        target.translate(px, py);
        target.rotate(angleRad);
        target.globalAlpha = alpha;
        target.fillStyle = "#f5c542";
        target.strokeStyle = "#fff3b0";
        target.lineWidth = 3;
        target.shadowColor = "#f5c542";
        target.shadowBlur = 14;
        target.beginPath();
        target.moveTo(0, -24);
        target.lineTo(18, 10);
        target.lineTo(7, 10);
        target.lineTo(7, 22);
        target.lineTo(-7, 22);
        target.lineTo(-7, 10);
        target.lineTo(-18, 10);
        target.closePath();
        target.fill();
        target.stroke();
        target.restore();
      }
    };
    drawGoldArrow(148, 366, -0.52); // upper-left bong lock
    drawGoldArrow(372, 608, 0.34);  // laser cannon trigger
    drawGoldArrow(249, 668, 0);     // center shot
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
