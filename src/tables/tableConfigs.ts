import { PlasmaAudio } from "./plasma/audio";
import { NeonGravityAudio } from "./neon-gravity/ngAudio";
import { QuantumAudio } from "./quantum/audio";
import { ChillBlazerAudio } from "./chillblazer/audio";
import type { TableAudioAdapter, TableId, TableTheme, ZoneDef } from "../types";

export const PLAYFIELD_WIDTH = 540;
export const PLAYFIELD_HEIGHT = 960;
export const BALL_RADIUS = 10.5;
export const MAX_BALL_SPEED = 27.5;

export const PLAYFIELD_BOUNDS = {
  leftWallX: 24,
  dividerX: 474,
  rightWallX: 518,
  shooterCenterX: 496,
  shooterRestY: 814,
  centerX: 249,
  archCenterX: 271,
  archCenterY: 302,
  archRx: 247,
  archRy: 104,
  drainY: 862
};

export const FLIPPER_CONFIG = {
  left: {
    pivotX: 160,
    pivotY: 782,
    length: 72,
    thickness: 16,
    restDeg: 27,
    activeDeg: -29
  },
  right: {
    pivotX: 338,
    pivotY: 782,
    length: 72,
    thickness: 16,
    restDeg: 153,
    activeDeg: 209
  }
};

function createPlasmaAudioAdapter(): TableAudioAdapter {
  const a = new PlasmaAudio();
  return {
    unlock: () => a.unlock(),
    toggleMute: () => a.toggleMute(),
    isMuted: () => a.isMuted(),
    flipperUp: () => a.flipperUp(),
    flipperDown: () => a.flipperDown(),
    bumperHit: (i) => a.bumperHit(i),
    slingshotHit: () => a.slingshotHit(),
    targetHit: (c) => a.targetHit(c),
    zoneHit: (kind: ZoneDef["kind"]) => {
      if (kind === "wormhole") a.wormholeEnter();
      else if (kind === "core") a.overload();
      else a.laneBoost(kind === "loop");
    },
    plungerLaunch: (p) => a.plungerLaunch(p),
    multiball: () => a.multiball(),
    ballSave: () => a.ballSave(),
    drain: () => a.drain(),
    nudge: () => a.nudge()
  };
}

function createNeonGravityAudioAdapter(): TableAudioAdapter {
  const a = new NeonGravityAudio();
  return {
    unlock: () => a.unlock(),
    toggleMute: () => a.toggleMute(),
    isMuted: () => a.isMuted(),
    flipperUp: () => a.flipperUp(),
    flipperDown: () => a.flipperDown(),
    bumperHit: (i) => (i < 3 ? a.holoNodeHit(i) : a.hexBumperHit(i)),
    slingshotHit: () => a.slingshotHit(),
    targetHit: (c) => a.targetHit(c),
    zoneHit: (kind: ZoneDef["kind"]) => {
      if (kind === "zerog") a.gravityLockHum();
      else if (kind === "core") a.coreReactorPulse();
      else a.laserTrackZap(kind === "ramp");
    },
    plungerLaunch: (p) => a.plungerLaunch(p),
    multiball: () => a.overdriveFanfare(),
    ballSave: () => a.ballSave(),
    drain: () => a.ballDrain(),
    nudge: () => a.nudge(),
    dispose: () => a.dispose()
  };
}

function createQuantumAudioAdapter(): TableAudioAdapter {
  const a = new QuantumAudio();
  let muted = false;
  return {
    unlock: () => a.unlock(),
    toggleMute: () => {
      muted = a.toggleMute();
      return muted;
    },
    isMuted: () => muted,
    flipperUp: () => a.flipper(),
    flipperDown: () => {},
    bumperHit: (i) => a.orbHit(i),
    slingshotHit: () => a.slingshot(),
    targetHit: () => a.targetHit(),
    zoneHit: (kind: ZoneDef["kind"]) => {
      if (kind === "gate") a.entangledGate();
      else if (kind === "collapse") a.collapseCharge(0.75);
      else if (kind === "ramp") a.rampLevelUp(2);
      else a.phaseShift();
    },
    plungerLaunch: (p) => a.plungerLaunch(p),
    multiball: () => a.collapseMultiball(),
    ballSave: () => a.ballSave(),
    drain: () => a.drain(),
    nudge: () => a.nudge()
  };
}

function createChillBlazerAudioAdapter(): TableAudioAdapter {
  const a = new ChillBlazerAudio();
  return {
    unlock: () => a.unlock(),
    toggleMute: () => a.toggleMute(),
    isMuted: () => a.isMuted(),
    flipperUp: () => a.flipperUp(),
    flipperDown: () => a.flipperDown(),
    bumperHit: (i) => a.bumperHit(i),
    slingshotHit: () => a.slingshotHit(),
    targetHit: (c) => a.targetHit(c),
    zoneHit: (kind: ZoneDef["kind"]) => {
      if (kind === "bong") a.bongLockChime();
      else a.cannonBeam();
    },
    plungerLaunch: (p) => a.plungerLaunch(p),
    multiball: () => a.multiball(),
    ballSave: () => a.ballSave(),
    drain: () => a.drain(),
    nudge: () => a.nudge(),
    enemyHit: (i) => a.enemyHit(i),
    laserZapEnemies: (c) => a.laserZapEnemies(c)
  };
}

export const TABLE_THEMES: Record<TableId, TableTheme> = {
  plasma: {
    id: "plasma",
    name: "PLASMA PINBALL",
    subtitle: "ENERGY · CONTROL · DOMINATE",
    tagline: "Quantum Reactor · Hyper Loop · Wormhole 2x · Plasma Core Multiball",
    storageKey: "plasma_pinball_grand_champion_v1",
    badgeText: "REACTOR ONLINE",
    primaryHex: "#a855f7",
    secondaryHex: "#38bdf8",
    accentHex: "#c084fc",
    primaryColor: 0xa855f7,
    secondaryColor: 0x38bdf8,
    accentColor: 0xc084fc,
    cabinetColor: 0x0b0e18,
    trimColor: 0x8b5cf6,
    trimMetalness: 0.85,
    deckBg: "#070914",
    scoreScale: 1_000_000,
    ballSaveSeconds: 18,
    bumpers: [
      { id: "p_b1", x: 174, y: 312, radius: 17, color: 0x38bdf8, accent: 0xa855f7, score: 15_000_000, shape: "round" },
      { id: "p_b2", x: 252, y: 274, radius: 18, color: 0xc084fc, accent: 0x38bdf8, score: 25_000_000, shape: "round", label: "REACTOR" },
      { id: "p_b3", x: 326, y: 316, radius: 17, color: 0x38bdf8, accent: 0xc084fc, score: 15_000_000, shape: "round" }
    ],
    targets: [
      { id: 0, x: 34, y: 492, angleDeg: 90, width: 24, height: 8, color: 0xc084fc },
      { id: 1, x: 34, y: 526, angleDeg: 90, width: 24, height: 8, color: 0x38bdf8 },
      { id: 2, x: 34, y: 560, angleDeg: 90, width: 24, height: 8, color: 0xc084fc },
      { id: 3, x: 178, y: 222, angleDeg: -14, width: 26, height: 8, color: 0x38bdf8 },
      { id: 4, x: 249, y: 210, angleDeg: 0, width: 28, height: 8, color: 0xc084fc },
      { id: 5, x: 320, y: 222, angleDeg: 14, width: 26, height: 8, color: 0x38bdf8 },
      { id: 6, x: 112, y: 392, angleDeg: 90, width: 24, height: 8, color: 0xa855f7 },
      { id: 7, x: 112, y: 432, angleDeg: 90, width: 24, height: 8, color: 0x38bdf8 },
      { id: 8, x: 384, y: 392, angleDeg: 90, width: 24, height: 8, color: 0x38bdf8 },
      { id: 9, x: 384, y: 432, angleDeg: 90, width: 24, height: 8, color: 0xa855f7 },
      { id: 10, x: 152, y: 536, angleDeg: 50, width: 24, height: 8, color: 0x38bdf8 },
      { id: 11, x: 346, y: 536, angleDeg: -50, width: 24, height: 8, color: 0xc084fc },
      { id: 12, x: 34, y: 610, angleDeg: 90, width: 24, height: 8, color: 0x38bdf8 },
      { id: 13, x: 462, y: 604, angleDeg: 90, width: 24, height: 8, color: 0xc084fc }
    ],
    rails: [
      {
        id: "hyper_loop_guide",
        points: [
          { x: 104, y: 348 },
          { x: 104, y: 452 }
        ],
        thickness: 9,
        color: 0xa855f7,
        physics: true
      },
      {
        id: "ion_strike_guide",
        points: [
          { x: 392, y: 348 },
          { x: 392, y: 452 }
        ],
        thickness: 9,
        color: 0x38bdf8,
        physics: true
      },
      {
        id: "energy_cascade_ramp",
        points: [
          { x: 346, y: 382 },
          { x: 276, y: 438 },
          { x: 204, y: 478 }
        ],
        thickness: 10,
        color: 0x38bdf8,
        elevated: true,
        physics: false
      }
    ],
    zones: [
      { id: "hyper_loop", kind: "loop", label: "HYPER LOOP", x: 64, y: 398, radius: 24, color: 0xa855f7, score: 50_000_000 },
      { id: "quantum_boost", kind: "boost", label: "QUANTUM BOOST", x: 249, y: 384, radius: 26, color: 0x38bdf8, score: 30_000_000 },
      { id: "ion_strike", kind: "ramp", label: "ION STRIKE", x: 432, y: 398, radius: 24, color: 0x38bdf8, score: 50_000_000 },
      { id: "wormhole", kind: "wormhole", label: "WORMHOLE 2X", x: 428, y: 508, radius: 22, color: 0xc084fc, score: 40_000_000 },
      { id: "plasma_core", kind: "core", label: "PLASMA CORE", x: 249, y: 586, radius: 34, color: 0xa855f7, score: 75_000_000 }
    ],
    createAudio: createPlasmaAudioAdapter
  },

  "neon-gravity": {
    id: "neon-gravity",
    name: "NEON GRAVITY",
    subtitle: "QUANTUM PINBALL SYSTEM · NG-7X",
    tagline: "Holo Hex Beacons · Gravity Core Gyro · Zero-G Zone · Vortex Multiball",
    storageKey: "neon_gravity_pinball_best_v1",
    badgeText: "ZERO-G READY",
    primaryHex: "#ec4899",
    secondaryHex: "#22d3ee",
    accentHex: "#f59e0b",
    primaryColor: 0xec4899,
    secondaryColor: 0x22d3ee,
    accentColor: 0xf59e0b,
    cabinetColor: 0x090816,
    trimColor: 0xec4899,
    trimMetalness: 0.82,
    deckBg: "#060612",
    scoreScale: 1_000,
    ballSaveSeconds: 16,
    bumpers: [
      { id: "ng_holo_1", x: 138, y: 304, radius: 17, color: 0x22d3ee, accent: 0xa855f7, score: 25_000, shape: "hex", label: "HYPER BOOST" },
      { id: "ng_holo_2", x: 249, y: 274, radius: 18, color: 0xec4899, accent: 0x22d3ee, score: 35_000, shape: "hex", label: "ENERGY CORE" },
      { id: "ng_holo_3", x: 360, y: 304, radius: 17, color: 0xa855f7, accent: 0x22d3ee, score: 30_000, shape: "hex", label: "GRAVITY LOCK" },
      { id: "ng_hex_l", x: 102, y: 444, radius: 16, color: 0xec4899, accent: 0x22d3ee, score: 18_000, shape: "hex" },
      { id: "ng_hex_r", x: 396, y: 444, radius: 16, color: 0x22d3ee, accent: 0xec4899, score: 18_000, shape: "hex" }
    ],
    targets: [
      { id: 0, x: 186, y: 218, angleDeg: -12, width: 26, height: 8, color: 0x22d3ee },
      { id: 1, x: 249, y: 208, angleDeg: 0, width: 28, height: 8, color: 0xec4899 },
      { id: 2, x: 312, y: 218, angleDeg: 12, width: 26, height: 8, color: 0x22d3ee },
      { id: 3, x: 34, y: 500, angleDeg: 90, width: 24, height: 8, color: 0xec4899 },
      { id: 4, x: 34, y: 540, angleDeg: 90, width: 24, height: 8, color: 0x22d3ee },
      { id: 5, x: 34, y: 580, angleDeg: 90, width: 24, height: 8, color: 0xf59e0b },
      { id: 6, x: 462, y: 500, angleDeg: 90, width: 24, height: 8, color: 0x22d3ee },
      { id: 7, x: 462, y: 540, angleDeg: 90, width: 24, height: 8, color: 0xec4899 },
      { id: 8, x: 462, y: 580, angleDeg: 90, width: 24, height: 8, color: 0xf59e0b },
      { id: 9, x: 170, y: 570, angleDeg: 45, width: 24, height: 8, color: 0x22d3ee },
      { id: 10, x: 328, y: 570, angleDeg: -45, width: 24, height: 8, color: 0xec4899 }
    ],
    rails: [
      {
        id: "ng_laser_left",
        points: [
          { x: 76, y: 314 },
          { x: 158, y: 390 },
          { x: 249, y: 492 }
        ],
        thickness: 8,
        color: 0x22d3ee,
        elevated: true,
        physics: false
      },
      {
        id: "ng_laser_right",
        points: [
          { x: 422, y: 314 },
          { x: 340, y: 390 },
          { x: 249, y: 492 }
        ],
        thickness: 8,
        color: 0xec4899,
        elevated: true,
        physics: false
      }
    ],
    zones: [
      { id: "ng_core_reactor", kind: "core", label: "GRAVITY CORE", x: 249, y: 416, radius: 34, color: 0xec4899, score: 45_000 },
      { id: "ng_zerog", kind: "zerog", label: "ZERO-G ZONE", x: 249, y: 534, radius: 38, color: 0x22d3ee, score: 35_000 },
      { id: "ng_left_spinner", kind: "loop", label: "LASER RAMP", x: 64, y: 368, radius: 22, color: 0x22d3ee, score: 30_000 },
      { id: "ng_right_spinner", kind: "ramp", label: "VORTEX LANE", x: 432, y: 368, radius: 22, color: 0xec4899, score: 30_000 }
    ],
    createAudio: createNeonGravityAudioAdapter
  },

  quantum: {
    id: "quantum",
    name: "QUANTUM PINBALL",
    subtitle: "OBSERVE · COLLAPSE · CONTROL",
    tagline: "Golden Quantum Sphere · S-Curve Ramps · Entangled Gate · Collapse Well",
    storageKey: "quantum_pinball_best_v1",
    badgeText: "SUPERPOSITION",
    primaryHex: "#f5c542",
    secondaryHex: "#00f0ff",
    accentHex: "#fde68a",
    primaryColor: 0xf5c542,
    secondaryColor: 0x00f0ff,
    accentColor: 0xfde68a,
    cabinetColor: 0x070a12,
    trimColor: 0xf5c542,
    trimMetalness: 0.92,
    deckBg: "#05070e",
    scoreScale: 1_000_000,
    ballSaveSeconds: 18,
    bumpers: [
      { id: "q_orb_1", x: 196, y: 294, radius: 17, color: 0xf5c542, accent: 0x00f0ff, score: 25_000_000, shape: "orb" },
      { id: "q_orb_2", x: 302, y: 294, radius: 17, color: 0xfde68a, accent: 0x00f0ff, score: 25_000_000, shape: "orb" },
      { id: "q_orb_3", x: 249, y: 366, radius: 17, color: 0x00f0ff, accent: 0xf5c542, score: 35_000_000, shape: "orb" }
    ],
    targets: [
      { id: 0, x: 184, y: 218, angleDeg: -14, width: 26, height: 8, color: 0x00f0ff },
      { id: 1, x: 249, y: 207, angleDeg: 0, width: 28, height: 8, color: 0xfde68a },
      { id: 2, x: 314, y: 218, angleDeg: 14, width: 26, height: 8, color: 0x00f0ff },
      { id: 3, x: 34, y: 536, angleDeg: 90, width: 24, height: 8, color: 0xf5c542 },
      { id: 4, x: 34, y: 576, angleDeg: 90, width: 24, height: 8, color: 0x00f0ff },
      { id: 5, x: 462, y: 536, angleDeg: 90, width: 24, height: 8, color: 0xf5c542 },
      { id: 6, x: 462, y: 576, angleDeg: 90, width: 24, height: 8, color: 0x00f0ff },
      { id: 7, x: 148, y: 506, angleDeg: 48, width: 24, height: 8, color: 0xf5c542 },
      { id: 8, x: 350, y: 506, angleDeg: -48, width: 24, height: 8, color: 0x00f0ff },
      { id: 9, x: 249, y: 466, angleDeg: 0, width: 28, height: 8, color: 0xfde68a }
    ],
    rails: [
      {
        id: "quantum_ramp_left",
        points: [
          { x: 120, y: 262 },
          { x: 84, y: 312 },
          { x: 132, y: 374 },
          { x: 88, y: 446 },
          { x: 112, y: 518 }
        ],
        thickness: 11,
        color: 0x00f0ff,
        elevated: true,
        physics: false
      },
      {
        id: "superposition_loop_right",
        points: [
          { x: 378, y: 262 },
          { x: 414, y: 312 },
          { x: 366, y: 374 },
          { x: 410, y: 446 },
          { x: 386, y: 518 }
        ],
        thickness: 11,
        color: 0x00f0ff,
        elevated: true,
        physics: false
      }
    ],
    zones: [
      { id: "q_ramp_l", kind: "ramp", label: "QUANTUM RAMP", x: 96, y: 388, radius: 26, color: 0x00f0ff, score: 45_000_000 },
      { id: "q_loop_r", kind: "loop", label: "SUPERPOSITION LOOP", x: 402, y: 388, radius: 26, color: 0x00f0ff, score: 45_000_000 },
      { id: "q_entangled", kind: "gate", label: "ENTANGLED GATE", x: 249, y: 442, radius: 30, color: 0x00f0ff, score: 50_000_000 },
      { id: "q_collapse", kind: "collapse", label: "COLLAPSE WELL", x: 249, y: 588, radius: 36, color: 0xf5c542, score: 85_000_000 }
    ],
    createAudio: createQuantumAudioAdapter
  },

  chillblazer: {
    id: "chillblazer",
    name: "CHILLBLAZER",
    subtitle: "COSMIC LEAF · KUSH MULTIBALL · CHILL",
    tagline: "Glass Bong Multiball · Rotating Laser Cannon · 3 Left-Wall Enemies · Gold Targets",
    storageKey: "chillblazer_pinball_best_v1",
    badgeText: "LASER ARMED · 3 ENEMIES",
    primaryHex: "#22ff66",
    secondaryHex: "#a855f7",
    accentHex: "#f5c542",
    primaryColor: 0x22ff66,
    secondaryColor: 0xa855f7,
    accentColor: 0xf5c542,
    cabinetColor: 0x0b0816,
    trimColor: 0xf5c542,
    trimMetalness: 0.9,
    deckBg: "#060412",
    scoreScale: 1_000_000,
    ballSaveSeconds: 12,
    bumpers: [
      { id: "cb_b1", x: 184, y: 272, radius: 20, color: 0x22ff66, accent: 0xf5c542, score: 25_000_000, shape: "round", label: "LEAF" },
      { id: "cb_b2", x: 286, y: 264, radius: 20, color: 0xf5c542, accent: 0x22ff66, score: 30_000_000, shape: "cone", label: "GOLD" },
      { id: "cb_b3", x: 238, y: 352, radius: 22, color: 0x10b981, accent: 0xfbbf24, score: 35_000_000, shape: "round", label: "CHILL" },
      { id: "cb_b4", x: 358, y: 326, radius: 19, color: 0xf5c542, accent: 0xa855f7, score: 25_000_000, shape: "cone" },
      { id: "cb_b5", x: 154, y: 412, radius: 18, color: 0xa855f7, accent: 0x22ff66, score: 30_000_000, shape: "orb" },
      { id: "cb_b6", x: 350, y: 424, radius: 18, color: 0x22d3ee, accent: 0xf5c542, score: 30_000_000, shape: "cone" }
    ],
    targets: [
      { id: 1, x: 140, y: 452, angleDeg: 0, width: 30, height: 10, color: 0xf5c542 },
      { id: 2, x: 140, y: 506, angleDeg: 0, width: 30, height: 10, color: 0xa855f7 },
      { id: 3, x: 140, y: 560, angleDeg: 0, width: 30, height: 10, color: 0x22ff66 },
      { id: 4, x: 448, y: 392, angleDeg: -85, width: 30, height: 10, color: 0xf5c542 },
      { id: 5, x: 448, y: 444, angleDeg: -85, width: 30, height: 10, color: 0x00f0ff },
      { id: 6, x: 448, y: 496, angleDeg: -85, width: 30, height: 10, color: 0xf5c542 },
      { id: 7, x: 446, y: 556, angleDeg: -75, width: 28, height: 10, color: 0xec4899 },
      { id: 8, x: 152, y: 330, angleDeg: 35, width: 28, height: 10, color: 0x00f0ff }
    ],
    rails: [
      {
        id: "cb_arch_deflector",
        points: [
          { x: 26, y: 286 },
          { x: 84, y: 338 }
        ],
        thickness: 12,
        color: 0xf5c542,
        elevated: false,
        physics: true
      },
      {
        id: "cb_left_guard_rail",
        points: [
          { x: 24, y: 356 },
          { x: 40, y: 396 },
          { x: 40, y: 560 },
          { x: 56, y: 624 }
        ],
        thickness: 10,
        color: 0xa855f7,
        elevated: false,
        physics: true
      }
    ],
    zones: [
      { id: "cb_bong_lock", kind: "bong", label: "BONG LOCK", x: 112, y: 294, radius: 32, color: 0x22ff66, score: 75_000_000 },
      { id: "cb_leaf_core", kind: "core", label: "COSMIC LEAF", x: 249, y: 576, radius: 32, color: 0x22ff66, score: 60_000_000 },
      { id: "cb_cannon_trigger", kind: "boost", label: "LASER CANNON", x: 392, y: 536, radius: 26, color: 0x22ff66, score: 50_000_000 }
    ],
    createAudio: createChillBlazerAudioAdapter
  }
};

export const TABLE_ORDER: TableId[] = ["plasma", "neon-gravity", "quantum", "chillblazer"];

export function getSavedBestScore(tableId: TableId): number {
  try {
    const raw = localStorage.getItem(TABLE_THEMES[tableId].storageKey);
    const parsed = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(tableId: TableId, score: number): number {
  const prev = getSavedBestScore(tableId);
  const next = Math.max(prev, Math.floor(score));
  try {
    localStorage.setItem(TABLE_THEMES[tableId].storageKey, String(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}
