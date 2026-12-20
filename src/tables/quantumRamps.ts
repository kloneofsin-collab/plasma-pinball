// Quantum Pinball: ONE continuous elevated glass S-curve tunnel loop.
// Left mouth (PHASE SHIFT / QUANTUM RAMP) -> S-curve up the left side -> across the top arch
// -> mirrored S-curve down the right side (SUPERPOSITION LOOP) -> right inlane exit.
// The right mouth runs the same tunnel in reverse. Shared by physics and the 3D renderer.
// x/y are playfield units; h is the tunnel centre height above the deck in 3D world units.

export interface RampPoint {
  x: number;
  y: number;
  h: number;
}

export interface QuantumRampDef {
  id: "quantum_ramp" | "superposition_loop";
  side: "left" | "right";
  label: string;
  mouth: { x: number; y: number };
  mouthRadius: number;
  exit: { x: number; y: number };
  exitVelocity: { x: number; y: number };
  points: RampPoint[];
}

export const QUANTUM_TUNNEL_POINTS: RampPoint[] = [
  { x: 78, y: 664, h: 0.3 }, // left mouth
  { x: 70, y: 612, h: 0.62 },
  { x: 60, y: 556, h: 0.95 },
  { x: 58, y: 498, h: 1.2 },
  { x: 70, y: 440, h: 1.38 },
  { x: 96, y: 392, h: 1.48 },
  { x: 112, y: 340, h: 1.52 },
  { x: 98, y: 288, h: 1.54 },
  { x: 76, y: 246, h: 1.56 },
  { x: 96, y: 214, h: 1.58 },
  { x: 146, y: 200, h: 1.6 }, // sweep across the top arch
  { x: 200, y: 194, h: 1.6 },
  { x: 249, y: 192, h: 1.6 },
  { x: 298, y: 194, h: 1.6 },
  { x: 352, y: 200, h: 1.6 },
  { x: 402, y: 214, h: 1.58 },
  { x: 422, y: 246, h: 1.56 },
  { x: 400, y: 288, h: 1.54 },
  { x: 386, y: 340, h: 1.52 },
  { x: 402, y: 392, h: 1.48 },
  { x: 428, y: 440, h: 1.38 },
  { x: 440, y: 498, h: 1.2 },
  { x: 438, y: 556, h: 0.95 },
  { x: 428, y: 612, h: 0.62 },
  { x: 420, y: 664, h: 0.3 }, // right mouth
  { x: 404, y: 708, h: 0.08 },
  { x: 372, y: 744, h: 0.0 } // right inlane exit
];

const LEFT_EXIT: RampPoint = { x: 126, y: 744, h: 0.0 };

export const QUANTUM_RAMPS: QuantumRampDef[] = [
  {
    id: "quantum_ramp",
    side: "left",
    label: "QUANTUM TUNNEL",
    mouth: { x: 78, y: 664 },
    mouthRadius: 30,
    exit: { x: 372, y: 744 },
    exitVelocity: { x: -1.2, y: 6.5 },
    points: QUANTUM_TUNNEL_POINTS
  },
  {
    id: "superposition_loop",
    side: "right",
    label: "SUPERPOSITION TUNNEL",
    mouth: { x: 420, y: 664 },
    mouthRadius: 30,
    exit: { x: LEFT_EXIT.x, y: LEFT_EXIT.y },
    exitVelocity: { x: 1.2, y: 6.5 },
    // reverse: from right mouth back across the top and down the left side
    points: [...QUANTUM_TUNNEL_POINTS.slice(0, 25)].reverse().concat([
      { x: 94, y: 708, h: 0.08 },
      LEFT_EXIT
    ])
  }
];

/** Minimum upward speed (vy < -5) required to engage a tunnel ride. */
export const RAMP_ENTRY_MIN_UP_SPEED = 5;
