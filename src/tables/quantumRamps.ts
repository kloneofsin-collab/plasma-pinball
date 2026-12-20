// Quantum Pinball elevated 3D S-curve ramps: QUANTUM RAMP (left) & SUPERPOSITION LOOP (right).
// Shared by physics (ramp ride) and the 3D renderer so the ball rides exactly on the visible track.
// x/y are playfield units; h is height above the deck in 3D world units.
// Each ramp: deck entrance lane -> climb up the outer S-curve -> crest at the top ->
// elevated return lane -> exit chute dropping onto the flipper inlane.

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

const LEFT_POINTS: RampPoint[] = [
  { x: 80, y: 600, h: 0.0 }, // entrance (fast upward shot engages here)
  { x: 74, y: 552, h: 0.3 },
  { x: 66, y: 500, h: 0.68 },
  { x: 64, y: 446, h: 1.0 },
  { x: 76, y: 392, h: 1.24 },
  { x: 100, y: 344, h: 1.38 },
  { x: 112, y: 296, h: 1.44 },
  { x: 96, y: 252, h: 1.4 },
  { x: 70, y: 236, h: 1.28 },
  { x: 60, y: 262, h: 1.12 }, // crest hairpin at top-left
  { x: 84, y: 292, h: 0.98 },
  { x: 116, y: 330, h: 0.84 },
  { x: 128, y: 382, h: 0.7 },
  { x: 112, y: 436, h: 0.58 },
  { x: 100, y: 500, h: 0.46 },
  { x: 104, y: 566, h: 0.34 },
  { x: 116, y: 626, h: 0.22 },
  { x: 128, y: 684, h: 0.12 },
  { x: 142, y: 728, h: 0.04 },
  { x: 158, y: 758, h: 0.0 } // exit chute onto the left flipper inlane
];

function mirror(p: RampPoint): RampPoint {
  return { x: 498 - p.x, y: p.y, h: p.h };
}

export const QUANTUM_RAMPS: QuantumRampDef[] = [
  {
    id: "quantum_ramp",
    side: "left",
    label: "QUANTUM RAMP",
    mouth: { x: 80, y: 600 },
    mouthRadius: 28,
    exit: { x: 158, y: 758 },
    exitVelocity: { x: 1.4, y: 6.5 },
    points: LEFT_POINTS
  },
  {
    id: "superposition_loop",
    side: "right",
    label: "SUPERPOSITION LOOP",
    mouth: { x: 498 - 80, y: 600 },
    mouthRadius: 28,
    exit: { x: 498 - 158, y: 758 },
    exitVelocity: { x: -1.4, y: 6.5 },
    points: LEFT_POINTS.map(mirror)
  }
];

/** Minimum upward speed (vy < -5) required to engage a ramp ride. */
export const RAMP_ENTRY_MIN_UP_SPEED = 5;
