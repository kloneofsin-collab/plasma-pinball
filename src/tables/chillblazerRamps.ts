import type { QuantumRampDef, RampPoint } from "./quantumRamps";

/**
 * Swirling Purple (left) & Cyan (right) elevated 3D glass S-curve tunnels for ChillBlazer.
 * Kept cleanly inside the playfield (y >= 338, max elevation h = 0.90) so the orange
 * CHILLBLAZER DMD and backglass stay 100% unobstructed, with exact 1:1 visual-to-physics alignment.
 */
export const CHILL_LEFT_PURPLE_POINTS: RampPoint[] = [
  { x: 78, y: 648, h: 0.12 },
  { x: 64, y: 584, h: 0.40 },
  { x: 92, y: 518, h: 0.66 },
  { x: 66, y: 452, h: 0.84 },
  { x: 86, y: 388, h: 0.90 },
  { x: 132, y: 342, h: 0.86 },
  { x: 158, y: 406, h: 0.70 },
  { x: 136, y: 486, h: 0.50 },
  { x: 114, y: 572, h: 0.28 },
  { x: 108, y: 662, h: 0.10 },
  { x: 126, y: 744, h: 0.0 }
];

export const CHILL_RIGHT_CYAN_POINTS: RampPoint[] = [
  { x: 420, y: 648, h: 0.12 },
  { x: 434, y: 584, h: 0.40 },
  { x: 406, y: 518, h: 0.66 },
  { x: 432, y: 452, h: 0.84 },
  { x: 412, y: 388, h: 0.90 },
  { x: 366, y: 342, h: 0.86 },
  { x: 340, y: 406, h: 0.70 },
  { x: 362, y: 486, h: 0.50 },
  { x: 384, y: 572, h: 0.28 },
  { x: 390, y: 662, h: 0.10 },
  { x: 372, y: 744, h: 0.0 }
];

export const CHILLBLAZER_RAMPS: QuantumRampDef[] = [
  {
    id: "chill_purple_ramp",
    side: "left",
    label: "PURPLE COSMIC RAMP",
    mouth: { x: 78, y: 648 },
    mouthRadius: 28,
    exit: { x: 126, y: 744 },
    exitVelocity: { x: 1.2, y: 6.2 },
    points: CHILL_LEFT_PURPLE_POINTS
  },
  {
    id: "chill_cyan_ramp",
    side: "right",
    label: "CYAN COSMIC RAMP",
    mouth: { x: 420, y: 648 },
    mouthRadius: 28,
    exit: { x: 372, y: 744 },
    exitVelocity: { x: -1.2, y: 6.2 },
    points: CHILL_RIGHT_CYAN_POINTS
  }
];
