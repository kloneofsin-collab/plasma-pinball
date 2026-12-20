export const NG_GAME_WIDTH = 540;
export const NG_GAME_HEIGHT = 960;

export const NG_COLORS = {
  bgDeep: 0x04050c,
  cabinetDark: 0x090b18,
  cabinetMetal: 0x161b2e,
  magenta: 0xec4899,
  magentaBright: 0xf472b6,
  fuchsia: 0xd946ef,
  violet: 0xa855f7,
  violetBright: 0xc084fc,
  violetDeep: 0x581c87,
  cyan: 0x22d3ee,
  cyanBright: 0x38bdf8,
  laserBlue: 0x0ea5e9,
  white: 0xf8fafc,
  warning: 0xf43f5e,
  gold: 0xfbbf24
};

export const NG_BALL_RADIUS = 10.5;
export const NG_MAX_BALL_SPEED = 27;

// Collision categories (Matter.js bitmasks)
export const NG_CAT_WALL = 0x0001;
export const NG_CAT_BALL = 0x0002;
export const NG_CAT_ONEWAY_GATE = 0x0004;
export const NG_CAT_FLIPPER = 0x0008;
export const NG_CAT_BUMPER = 0x0010;
export const NG_CAT_TARGET = 0x0020;

export const NG_PLAYFIELD = {
  leftWallX: 24,
  dividerX: 474,
  rightWallX: 518,
  shooterCenterX: 498,
  shooterRestY: 814,
  centerX: 246,
  archCenterX: 271,
  archCenterY: 304,
  archRx: 247,
  archRy: 108,
  drainY: 856
};

export interface HoloNodeDef {
  id: "holo_boost" | "holo_core" | "holo_lock";
  label: string;
  x: number;
  y: number;
  holoY: number;
  radius: number;
  color: number;
  accent: number;
  score: number;
}

// 3 Holographic Upper Nodes (HYPER BOOST, ENERGY CORE, GRAVITY LOCK)
export const HOLO_NODES: HoloNodeDef[] = [
  {
    id: "holo_boost",
    label: "HYPER BOOST",
    x: 126,
    y: 304,
    holoY: 236,
    radius: 17,
    color: NG_COLORS.cyan,
    accent: NG_COLORS.violetBright,
    score: 25_000
  },
  {
    id: "holo_core",
    label: "ENERGY CORE",
    x: 246,
    y: 276,
    holoY: 226,
    radius: 18,
    color: NG_COLORS.cyanBright,
    accent: NG_COLORS.magenta,
    score: 35_000
  },
  {
    id: "holo_lock",
    label: "GRAVITY LOCK",
    x: 366,
    y: 304,
    holoY: 236,
    radius: 17,
    color: NG_COLORS.violetBright,
    accent: NG_COLORS.cyan,
    score: 30_000
  }
];

export interface HexBumperDef {
  id: string;
  x: number;
  y: number;
  radius: number;
  color: number;
  accent: number;
  score: number;
  shape: "hex" | "round";
}

// Flanking hexagonal plasma bumpers + lower plasma nodes (all gaps >= 47px)
export const HEX_BUMPERS: HexBumperDef[] = [
  { id: "hex_ul", x: 88, y: 410, radius: 17, color: NG_COLORS.violet, accent: NG_COLORS.cyan, score: 18_000, shape: "hex" },
  { id: "hex_ml", x: 88, y: 514, radius: 17, color: NG_COLORS.cyan, accent: NG_COLORS.violetBright, score: 18_000, shape: "hex" },
  { id: "hex_ur", x: 406, y: 410, radius: 17, color: NG_COLORS.fuchsia, accent: NG_COLORS.cyan, score: 18_000, shape: "hex" },
  { id: "hex_mr", x: 406, y: 514, radius: 17, color: NG_COLORS.violetBright, accent: NG_COLORS.magenta, score: 18_000, shape: "hex" },
  { id: "hex_ll", x: 168, y: 566, radius: 15, color: NG_COLORS.violet, accent: NG_COLORS.cyanBright, score: 22_000, shape: "round" },
  { id: "hex_lr", x: 324, y: 566, radius: 16, color: NG_COLORS.magenta, accent: NG_COLORS.cyan, score: 22_000, shape: "hex" }
];

export interface NgTargetDef {
  id: number;
  x: number;
  y: number;
  angle: number;
  width: number;
  height: number;
  color: number;
}

export const NG_TARGETS: NgTargetDef[] = [
  // Left wall bank
  { id: 0, x: 30, y: 356, angle: 90, width: 24, height: 8, color: NG_COLORS.cyan },
  { id: 1, x: 30, y: 462, angle: 90, width: 24, height: 8, color: NG_COLORS.magenta },
  { id: 2, x: 30, y: 570, angle: 90, width: 24, height: 8, color: NG_COLORS.violetBright },
  // Right divider bank
  { id: 3, x: 466, y: 356, angle: 90, width: 24, height: 8, color: NG_COLORS.magenta },
  { id: 4, x: 466, y: 462, angle: 90, width: 24, height: 8, color: NG_COLORS.cyan },
  { id: 5, x: 466, y: 570, angle: 90, width: 24, height: 8, color: NG_COLORS.violetBright },
  // Upper arch targets
  { id: 6, x: 184, y: 208, angle: -14, width: 26, height: 8, color: NG_COLORS.cyanBright },
  { id: 7, x: 246, y: 200, angle: 0, width: 28, height: 8, color: NG_COLORS.magentaBright },
  { id: 8, x: 308, y: 208, angle: 14, width: 26, height: 8, color: NG_COLORS.cyanBright }
];

export const CORE_REACTOR_POS = { x: 246, y: 444, radius: 34 };

// Dual Laser Guidance Tracks (Cyan left-to-center-to-left, Magenta right-to-center-to-left/right)
export const CYAN_LASER_PATH: Array<{ x: number; y: number }> = [
  { x: 64, y: 286 },
  { x: 78, y: 336 },
  { x: 148, y: 374 },
  { x: 212, y: 416 },
  { x: 246, y: 444 },
  { x: 230, y: 506 },
  { x: 170, y: 598 },
  { x: 152, y: 668 },
  { x: 196, y: 734 }
];

export const MAGENTA_LASER_PATH: Array<{ x: number; y: number }> = [
  { x: 432, y: 286 },
  { x: 418, y: 336 },
  { x: 348, y: 376 },
  { x: 288, y: 416 },
  { x: 246, y: 444 },
  { x: 256, y: 516 },
  { x: 236, y: 602 },
  { x: 274, y: 682 },
  { x: 302, y: 734 }
];

export const NG_FLIPPERS = {
  left: {
    pivotX: 156,
    pivotY: 782,
    length: 68,
    thickness: 16,
    restDeg: 26,
    activeDeg: -28
  },
  right: {
    pivotX: 336,
    pivotY: 782,
    length: 68,
    thickness: 16,
    restDeg: 154,
    activeDeg: 208
  }
};
