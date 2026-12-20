import type { QuantumRampDef, RampPoint } from "./quantumRamps";

/**
 * ChillBlazer: ONE sleek swirling purple-to-cyan elevated 3D glass S-curve tunnel.
 * Mouth on the mid-left (shot upward from the flippers) -> up the left side ->
 * S-curve around the upper-left / upper playfield (kept at y >= 318, h <= 0.92,
 * cleanly below the orange CHILLBLAZER DMD) -> sweeps down the right ->
 * ends inside the mid-right Cosmic Cannon, which blasts the ball down-left
 * across the center Cosmic Leaf into active play.
 * Shared by physics and the 3D renderer (tube centered at h + BALL_R_3D).
 */
export const CHILL_COSMIC_TUNNEL_POINTS: RampPoint[] = [
  { x: 96, y: 648, h: 0.12 }, // mouth (mid-left)
  { x: 84, y: 584, h: 0.42 },
  { x: 100, y: 518, h: 0.68 },
  { x: 88, y: 452, h: 0.84 },
  { x: 92, y: 392, h: 0.92 },
  { x: 118, y: 342, h: 0.92 },
  { x: 168, y: 320, h: 0.90 }, // S-curve around the upper playfield
  { x: 230, y: 318, h: 0.90 },
  { x: 292, y: 324, h: 0.88 },
  { x: 346, y: 344, h: 0.84 },
  { x: 384, y: 384, h: 0.78 }, // sweep down the right side
  { x: 396, y: 436, h: 0.70 },
  { x: 380, y: 488, h: 0.58 },
  { x: 352, y: 518, h: 0.48 },
  { x: 336, y: 536, h: 0.42 } // into the Cosmic Cannon breech
];

export const CHILLBLAZER_RAMPS: QuantumRampDef[] = [
  {
    id: "chill_cosmic_tunnel",
    side: "left",
    label: "COSMIC TUNNEL",
    mouth: { x: 96, y: 648 },
    mouthRadius: 28,
    // Cannon muzzle, just in front of the cannon toward the center leaf
    exit: { x: 308, y: 525 },
    // Safe blast: across the Cosmic Leaf to the left, rebounding into active play toward the flippers
    exitVelocity: { x: -7.0, y: 4.0 },
    points: CHILL_COSMIC_TUNNEL_POINTS
  }
];
