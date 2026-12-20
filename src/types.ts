export type TableId = "plasma" | "neon-gravity" | "quantum" | "chillblazer";
export type CameraMode = "3d" | "high";

export interface BumperDef {
  id: string;
  x: number;
  y: number;
  radius: number;
  color: number;
  accent: number;
  score: number;
  shape: "round" | "hex" | "orb" | "cone";
  label?: string;
}

export interface TargetDef {
  id: number;
  x: number;
  y: number;
  angleDeg: number;
  width: number;
  height: number;
  color: number;
}

export interface RailDef {
  id: string;
  points: { x: number; y: number }[];
  thickness: number;
  color: number;
  elevated?: boolean;
  physics?: boolean;
}

export interface ZoneDef {
  id: string;
  kind: "boost" | "wormhole" | "core" | "zerog" | "gate" | "collapse" | "loop" | "ramp" | "bong";
  label: string;
  x: number;
  y: number;
  radius: number;
  color: number;
  score: number;
}

export interface TableAudioAdapter {
  unlock(): void;
  toggleMute(): boolean;
  isMuted(): boolean;
  flipperUp(): void;
  flipperDown(): void;
  bumperHit(idx: number): void;
  slingshotHit(): void;
  targetHit(count: number): void;
  zoneHit(kind: ZoneDef["kind"]): void;
  plungerLaunch(power: number): void;
  multiball(): void;
  ballSave(): void;
  drain(): void;
  nudge(): void;
  enemyHit?(idx: number): void;
  laserZapEnemies?(count: number): void;
  dispose?(): void;
}

export interface TableTheme {
  id: TableId;
  name: string;
  subtitle: string;
  tagline: string;
  storageKey: string;
  badgeText: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  primaryColor: number;
  secondaryColor: number;
  accentColor: number;
  cabinetColor: number;
  trimColor: number;
  trimMetalness: number;
  deckBg: string;
  scoreScale: number;
  ballSaveSeconds: number;
  bumpers: BumperDef[];
  targets: TargetDef[];
  rails: RailDef[];
  zones: ZoneDef[];
  createAudio: () => TableAudioAdapter;
}

export interface HudState {
  tableId: TableId;
  score: number;
  bestScore: number;
  ballNumber: number;
  totalBalls: number;
  multiplier: number;
  activeBalls: number;
  ballInShooter: boolean;
  ballSaveRemaining: number;
  targetsHit: number;
  targetsTotal: number;
  energyPct: number;
  zeroGActive: boolean;
  eventText: string;
  gameOver: boolean;
  cameraMode: CameraMode;
  muted: boolean;
}