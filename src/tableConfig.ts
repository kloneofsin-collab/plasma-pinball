export const GAME_WIDTH = 540;
export const GAME_HEIGHT = 960;

export const COLORS = {
  bgDeep: 0x05060c,
  cabinetDark: 0x0b0e18,
  cabinetMetal: 0x1a2033,
  purple: 0xa855f7,
  purpleBright: 0xc084fc,
  purpleDeep: 0x6d28d9,
  cyan: 0x38bdf8,
  cyanBright: 0x00e5ff,
  blue: 0x3b82f6,
  white: 0xf8fafc,
  warning: 0xf43f5e,
  gold: 0xfbbf24
};

export const BALL_RADIUS = 10.5;
export const MAX_BALL_SPEED = 27;

// Collision categories (bitmasks for Matter.js)
export const CAT_WALL = 0x0001;
export const CAT_BALL = 0x0002;
export const CAT_ONEWAY_GATE = 0x0004;
export const CAT_FLIPPER = 0x0008;
export const CAT_BUMPER = 0x0010;
export const CAT_TARGET = 0x0020;

export const PLAYFIELD = {
  leftWallX: 24,
  dividerX: 474,
  rightWallX: 518,
  shooterCenterX: 498,
  shooterRestY: 814,
  centerX: 246,
  archCenterX: 271,
  archCenterY: 304,
  archRx: 247,
  archRy: 102,
  drainY: 856
};

export interface PopBumperDef {
  id: string;
  x: number;
  y: number;
  radius: number;
  color: number;
  score: number;
}

export const POP_BUMPERS: PopBumperDef[] = [
  { id: "bumper_1", x: 196, y: 288, radius: 20, color: COLORS.cyanBright, score: 15_000_000 },
  { id: "bumper_2", x: 276, y: 268, radius: 20, color: COLORS.purpleBright, score: 20_000_000 },
  { id: "bumper_3", x: 326, y: 326, radius: 20, color: COLORS.cyan, score: 15_000_000 }
];

export interface TargetDef {
  id: number;
  x: number;
  y: number;
  angle: number; // degrees
  width: number;
  height: number;
  color: number;
}

export const PLASMA_TARGETS: TargetDef[] = [
  // 3 Left bank below Hyper Loop
  { id: 0, x: 34, y: 498, angle: 90, width: 24, height: 8, color: COLORS.purpleBright },
  { id: 1, x: 34, y: 530, angle: 90, width: 24, height: 8, color: COLORS.cyanBright },
  { id: 2, x: 34, y: 562, angle: 90, width: 24, height: 8, color: COLORS.purpleBright },
  // 3 Top arch bank
  { id: 3, x: 176, y: 224, angle: -15, width: 26, height: 8, color: COLORS.cyanBright },
  { id: 4, x: 246, y: 212, angle: 0, width: 28, height: 8, color: COLORS.purpleBright },
  { id: 5, x: 316, y: 224, angle: 15, width: 26, height: 8, color: COLORS.cyanBright },
  // 2 Inner Hyper Loop wall facing center
  { id: 6, x: 120, y: 355, angle: 90, width: 24, height: 8, color: COLORS.purple },
  { id: 7, x: 120, y: 412, angle: 90, width: 24, height: 8, color: COLORS.cyan },
  // 2 Inner Ion Strike wall facing center
  { id: 8, x: 372, y: 350, angle: 90, width: 24, height: 8, color: COLORS.cyan },
  { id: 9, x: 372, y: 408, angle: 90, width: 24, height: 8, color: COLORS.purple },
  // 2 Mid flankers around Plasma Core
  { id: 10, x: 148, y: 545, angle: 55, width: 24, height: 8, color: COLORS.cyanBright },
  { id: 11, x: 344, y: 545, angle: -55, width: 24, height: 8, color: COLORS.purpleBright },
  // 2 Lower outer side targets
  { id: 12, x: 34, y: 618, angle: 90, width: 24, height: 8, color: COLORS.cyan },
  { id: 13, x: 458, y: 604, angle: 90, width: 24, height: 8, color: COLORS.purpleBright }
];

export const HYPER_LOOP_RINGS = [
  { x: 68, y: 326 },
  { x: 68, y: 356 },
  { x: 68, y: 386 },
  { x: 68, y: 416 },
  { x: 68, y: 446 }
];

export const CASCADE_NODES = [
  { x: 294, y: 422 },
  { x: 258, y: 448 },
  { x: 222, y: 474 }
];

export const QUANTUM_BOOST_POS = { x: 236, y: 366, radius: 26 };
export const ION_STRIKE_POS = { x: 416, y: 376, width: 44, height: 96 };
export const WORMHOLE_POS = { x: 428, y: 512, radius: 22 };
export const PLASMA_CORE_POS = { x: 246, y: 594, radius: 38 };

export const FLIPPERS = {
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
