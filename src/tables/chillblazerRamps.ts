import type { QuantumRampDef, RampPoint } from "./quantumRamps";

/**
 * Swirling Purple (left) & Cyan (right) elevated 3D glass S-curve ramps for ChillBlazer.
 * Both ramps carry the ball smoothly above the playfield, fire the Cosmic Cannon on completion,
 * and drop cleanly into the opposite flipper inlane.
 */
export const CHILL_LEFT_PURPLE_POINTS: RampPoint[] = [
  { x: 78, y: 656, h: 0.28 },
  { x: 64, y: 592, h: 0.68 },
  { x: 96, y: 522, h: 1.04 },
  { x: 62, y: 448, h: 1.34 },
  { x: 76, y: 372, h: 1.50 },
  { x: 112, y: 242, h: 1.62 },
  { x: 184, y: 214, h: 1.68 },
  { x: 249, y: 208, h: 1.70 },
  { x: 316, y: 214, h: 1.68 },
  { x: 386, y: 242, h: 1.60 },
  { x: 428, y: 334, h: 1.38 },
  { x: 440, y: 454, h: 1.02 },
  { x: 432, y: 576, h: 0.58 },
  { x: 408, y: 682, h: 0.18 },
  { x: 372, y: 744, h: 0.0 }
];

export const CHILL_RIGHT_CYAN_POINTS: RampPoint[] = [
  { x: 420, y: 656, h: 0.28 },
  { x: 434, y: 592, h: 0.66 },
  { x: 400, y: 522, h: 1.00 },
  { x: 434, y: 448, h: 1.26 },
  { x: 412, y: 368, h: 1.38 },
  { x: 362, y: 274, h: 1.44 },
  { x: 304, y: 246, h: 1.46 },
  { x: 249, y: 240, h: 1.46 },
  { x: 194, y: 246, h: 1.44 },
  { x: 140, y: 274, h: 1.38 },
  { x: 76, y: 366, h: 1.16 },
  { x: 60, y: 482, h: 0.80 },
  { x: 68, y: 596, h: 0.44 },
  { x: 96, y: 688, h: 0.14 },
  { x: 126, y: 744, h: 0.0 }
];

export const CHILLBLAZER_RAMPS: QuantumRampDef[] = [
  {
    id: "chill_purple_ramp",
    side: "left",
    label: "PURPLE COSMIC RAMP",
    mouth: { x: 78, y: 656 },
    mouthRadius: 30,
    exit: { x: 372, y: 744 },
    exitVelocity: { x: -1.2, y: 6.5 },
    points: CHILL_LEFT_PURPLE_POINTS
  },
  {
    id: "chill_cyan_ramp",
    side: "right",
    label: "CYAN COSMIC RAMP",
    mouth: { x: 420, y: 656 },
    mouthRadius: 30,
    exit: { x: 126, y: 744 },
    exitVelocity: { x: 1.2, y: 6.5 },
    points: CHILL_RIGHT_CYAN_POINTS
  }
];
