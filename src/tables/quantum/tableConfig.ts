export const GAME_WIDTH = 540;
export const GAME_HEIGHT = 960;

export const COLORS = {
  bgDeep: 0x04060b,
  cabinetDark: 0x080c15,
  cabinetPanel: 0x0c1220,
  gold: 0xf5c542,
  goldDeep: 0xd4a017,
  goldBright: 0xfde68a,
  goldDark: 0x7c580c,
  cyan: 0x38bdf8,
  cyanBright: 0x00f0ff,
  cyanSoft: 0x7dd3fc,
  cyanDeep: 0x0284c7,
  white: 0xf8fafc,
  warning: 0xf43f5e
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
  shooterCenterX: 496,
  shooterRestY: 814,
  centerX: 249,
  archCenterX: 271,
  archCenterY: 300,
  archRx: 247,
  archRy: 100,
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

// 3 Golden Quantum Orbs in the upper cosmic field.
// Every orb-to-orb, orb-to-arch, and orb-to-rail gap is >= 50px (> 2.3x ball diameter).
export const QUANTUM_ORBS: PopBumperDef[] = [
  { id: "orb_1", x: 204, y: 286, radius: 17, color: COLORS.gold, score: 25_000_000 },
  { id: "orb_2", x: 288, y: 286, radius: 17, color: COLORS.goldBright, score: 25_000_000 },
  { id: "orb_3", x: 246, y: 360, radius: 17, color: COLORS.cyanBright, score: 35_000_000 }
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

// 10 Quantum Targets positioned flush along walls & rails with zero trap pockets
export const QUANTUM_TARGETS: TargetDef[] = [
  // Top arch trio
  { id: 0, x: 184, y: 218, angle: -14, width: 26, height: 8, color: COLORS.cyanBright },
  { id: 1, x: 246, y: 207, angle: 0, width: 28, height: 8, color: COLORS.goldBright },
  { id: 2, x: 308, y: 218, angle: 14, width: 26, height: 8, color: COLORS.cyanBright },
  // Left outer wall bank (below Quantum Ramp exit)
  { id: 3, x: 33, y: 540, angle: 90, width: 24, height: 8, color: COLORS.gold },
  { id: 4, x: 33, y: 576, angle: 90, width: 24, height: 8, color: COLORS.cyanBright },
  // Right outer wall bank (below Superposition Loop exit)
  { id: 5, x: 464, y: 540, angle: 90, width: 24, height: 8, color: COLORS.gold },
  { id: 6, x: 464, y: 576, angle: 90, width: 24, height: 8, color: COLORS.cyanBright },
  // Mid-field flankers near Entangled Gate & Collapse Well
  { id: 7, x: 162, y: 492, angle: 58, width: 24, height: 8, color: COLORS.goldBright },
  { id: 8, x: 330, y: 492, angle: -58, width: 24, height: 8, color: COLORS.goldBright },
  { id: 9, x: 33, y: 616, angle: 90, width: 22, height: 8, color: COLORS.goldDeep }
];

// S-Curved Inner Guide Rails for Left Quantum Ramp and Right Superposition Loop.
// Channel width between outer wall and inner S-rail stays >= 74px (> 3.5x ball diameter).
export const LEFT_RAMP_RAIL: Array<{ x: number; y: number }> = [
  { x: 114, y: 304 },
  { x: 130, y: 368 },
  { x: 102, y: 438 },
  { x: 114, y: 504 }
];

export const RIGHT_LOOP_RAIL: Array<{ x: number; y: number }> = [
  { x: 380, y: 304 },
  { x: 364, y: 368 },
  { x: 392, y: 438 },
  { x: 380, y: 504 }
];

// Visual & sensor checkpoints inside the S-Curved Quantum Ramp (left)
export const QUANTUM_RAMP_SENSORS = [
  { x: 68, y: 326 },
  { x: 82, y: 384 },
  { x: 62, y: 444 },
  { x: 74, y: 496 }
];

// Visual & sensor checkpoints inside the S-Curved Superposition Loop (right)
export const SUPERPOSITION_LOOP_SENSORS = [
  { x: 426, y: 326 },
  { x: 412, y: 384 },
  { x: 432, y: 444 },
  { x: 420, y: 496 }
];

export const ENTANGLED_GATE_POS = { x: 246, y: 446, radius: 30 };
export const PHASE_SHIFT_POS = { x: 78, y: 584, radius: 28 };
export const COLLAPSE_WELL_POS = { x: 246, y: 596, radius: 38 };

export const FLIPPERS = {
  left: {
    pivotX: 154,
    pivotY: 782,
    length: 72,
    thickness: 13,
    restDeg: 26,
    activeDeg: -30
  },
  right: {
    pivotX: 338,
    pivotY: 782,
    length: 72,
    thickness: 13,
    restDeg: 154,
    activeDeg: 210
  }
};
