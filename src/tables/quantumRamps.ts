// Quantum Pinball: ONE continuous elevated glass S-curve tunnel.
// SHORTENED left entrance (raised high on the left side, above the slingshots) -> S-curve up the
// left side -> across the top arch -> mirrored S-curve down the right side -> right inlane exit.
// The right mouth still runs the same tunnel in reverse and drops the ball out of the raised left mouth.
// Shared by physics and the 3D renderer.
// x/y are playfield units; h is the tunnel centre height above the deck in 3D world units.

export interface RampPoint {
  x: number;
  y: number;
  h: number;
}

export interface QuantumRampDef {
  id: string;
  side: "left" | "right";
  label: string;
  mouth: { x: number; y: number };
  mouthRadius: number;
  exit: { x: number; y: number };
  exitVelocity: { x: number; y: number };
  points: RampPoint[];
}

/** Index (in QUANTUM_TUNNEL_POINTS) of the right mouth where the right-side entry begins. */
export const QUANTUM_RIGHT_MOUTH_INDEX = 22;

export const QUANTUM_TUNNEL_POINTS: RampPoint[] = [
  { x: 84, y: 512, h: 0.34 }, // SHORTENED left entrance mouth (raised, faces down toward the flippers)
  { x: 70, y: 462, h: 1.05 },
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

const LEFT_MOUTH = QUANTUM_TUNNEL_POINTS[0];

export const QUANTUM_RAMPS: QuantumRampDef[] = [
  {
    id: "quantum_ramp",
    side: "left",
    label: "QUANTUM TUNNEL",
    mouth: { x: LEFT_MOUTH.x, y: LEFT_MOUTH.y },
    mouthRadius: 40,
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
    exit: { x: LEFT_MOUTH.x + 6, y: LEFT_MOUTH.y + 26 },
    exitVelocity: { x: 0.8, y: 5.5 },
    // reverse: from right mouth back across the top and out of the raised left mouth
    points: QUANTUM_TUNNEL_POINTS.slice(0, 23).reverse()
  }
];

/** Minimum upward speed (vy < -5) required to engage a tunnel ride. */
export const RAMP_ENTRY_MIN_UP_SPEED = 5;
