import Phaser from "phaser";
import { QuantumAudio } from "./audio";
import {
  BALL_RADIUS,
  CAT_BALL,
  CAT_BUMPER,
  CAT_FLIPPER,
  CAT_ONEWAY_GATE,
  CAT_TARGET,
  CAT_WALL,
  COLLAPSE_WELL_POS,
  COLORS,
  ENTANGLED_GATE_POS,
  FLIPPERS,
  GAME_HEIGHT,
  GAME_WIDTH,
  LEFT_RAMP_RAIL,
  MAX_BALL_SPEED,
  PHASE_SHIFT_POS,
  PLAYFIELD,
  PopBumperDef,
  QUANTUM_ORBS,
  QUANTUM_RAMP_SENSORS,
  QUANTUM_TARGETS,
  RIGHT_LOOP_RAIL,
  SUPERPOSITION_LOOP_SENSORS,
  TargetDef
} from "./tableConfig";
import { createQuantumTextures } from "./textures";
import { returnToHub } from "../../TableSelectScene";

type GamePhase = "title" | "playing" | "gameover";
type QuantumStateMode = "SUPERPOSITION" | "ENTANGLED" | "COLLAPSED";

interface PinballEntity {
  id: number;
  body: MatterJS.BodyType;
  sprite: Phaser.GameObjects.Image;
  trailGfx: Phaser.GameObjects.Graphics;
  trail: Array<{ x: number; y: number }>;
  isGold: boolean;
  inPlay: boolean;
  stuckTimer: number;
  anchorX: number;
  anchorY: number;
  collapseHoldTimer: number;
  collapseCooldown: number;
}

interface BumperState {
  def: PopBumperDef;
  body: MatterJS.BodyType;
  flash: number;
}

interface TargetState {
  def: TargetDef;
  body: MatterJS.BodyType;
  lit: boolean;
  flash: number;
}

interface FlipperState {
  side: "left" | "right";
  body: MatterJS.BodyType;
  pivotX: number;
  pivotY: number;
  length: number;
  thickness: number;
  restRad: number;
  activeRad: number;
  currentRad: number;
  prevRad: number;
  pressed: boolean;
  isSwingingUp: boolean;
}

interface StarDot {
  x: number;
  y: number;
  r: number;
  gold: boolean;
  phase: number;
  speed: number;
}

const HIGH_SCORE_KEY = "quantum_pinball_best_v1";

export class QuantumPinballScene extends Phaser.Scene {
  private audio = new QuantumAudio();

  private phase: GamePhase = "title";
  private score = 0;
  private highScore = 0;
  private ballNumber = 1;
  private readonly maxBalls = 3;
  private multiplier = 1;

  // Quantum mechanics state
  private quantumState: QuantumStateMode = "SUPERPOSITION";
  private quantumRampLevel = 1;
  private superpositionLoopLevel = 1;
  private entanglementTimer = 0;
  private entanglementFlash = 0;
  private phaseShiftFlash = 0;
  private collapseCharge = 0; // 0..100
  private collapseFlash = 0;
  private collapseModeTimer = 0;
  private ballSaveRemaining = 0;
  private targetsHitCount = 0;

  // Entities & physics
  private nextBallId = 1;
  private balls: PinballEntity[] = [];
  private bumpers: BumperState[] = [];
  private targets: TargetState[] = [];
  private leftFlipper!: FlipperState;
  private rightFlipper!: FlipperState;
  private sensorCooldowns = new Map<string, number>();

  // Input state
  private keyLeft = false;
  private keyRight = false;
  private keyLaunch = false;
  private leftPointerIds = new Set<number>();
  private rightPointerIds = new Set<number>();
  private launchPointerIds = new Set<number>();
  private plungerCharging = false;
  private plungerCharge = 0;
  private nudgeCooldown = 0;

  // Visual layers
  private dynamicGfx!: Phaser.GameObjects.Graphics;
  private backglassGfx!: Phaser.GameObjects.Graphics;
  private apronWaveGfx!: Phaser.GameObjects.Graphics;
  private sparks!: Phaser.GameObjects.Particles.ParticleEmitter;
  private stars: StarDot[] = [];
  private animTime = 0;
  private leftSlingFlash = 0;
  private rightSlingFlash = 0;
  private leftRampFlash = [0, 0, 0, 0];
  private rightLoopFlash = [0, 0, 0, 0];

  // HUD text references
  private hudScoreText!: Phaser.GameObjects.Text;
  private hudBestText!: Phaser.GameObjects.Text;
  private hudBallText!: Phaser.GameObjects.Text;
  private hudMultText!: Phaser.GameObjects.Text;
  private hudSaveText!: Phaser.GameObjects.Text;
  private hudStateText!: Phaser.GameObjects.Text;
  private hudTickerText!: Phaser.GameObjects.Text;
  private hudLaunchBtnText!: Phaser.GameObjects.Text;
  private leftRampLevelText!: Phaser.GameObjects.Text;
  private rightLoopLevelText!: Phaser.GameObjects.Text;
  private collapsePctText!: Phaser.GameObjects.Text;
  private muteBtnText!: Phaser.GameObjects.Text;
  private fullscreenBtnText!: Phaser.GameObjects.Text;
  private tickerTimer = 0;

  // Overlays
  private titleContainer!: Phaser.GameObjects.Container;
  private gameOverContainer!: Phaser.GameObjects.Container;
  private gameOverScoreText!: Phaser.GameObjects.Text;
  private gameOverBestText!: Phaser.GameObjects.Text;

  // Bound listeners for clean hub shutdown
  private onFullscreenChangeBound = () => this.refreshFullscreenButton();
  private onCollisionStartBound = (event: Phaser.Physics.Matter.Events.CollisionStartEvent) => {
    for (const pair of event.pairs) {
      const bodyA = pair.bodyA as MatterJS.BodyType;
      const bodyB = pair.bodyB as MatterJS.BodyType;
      const ballA = this.balls.find((b) => b.body === bodyA);
      const ballB = this.balls.find((b) => b.body === bodyB);
      if (ballA && bodyB) this.handleBallCollision(ballA, bodyB);
      if (ballB && bodyA) this.handleBallCollision(ballB, bodyA);
    }
  };

  // Fixed-timestep Matter accumulator
  private physicsAccum = 0;

  constructor() {
    super("QuantumPinballScene");
  }

  public create(): void {
    this.resetInternalState();
    createQuantumTextures(this);
    this.loadHighScore();
    this.input.addPointer(3);

    this.layoutCamera();
    this.scale.on("resize", this.layoutCamera, this);
    document.addEventListener("fullscreenchange", this.onFullscreenChangeBound);
    document.addEventListener("webkitfullscreenchange", this.onFullscreenChangeBound);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.handleShutdown, this);

    this.initStarfield();
    this.drawCabinetBackground();
    this.buildTablePhysics();
    this.buildDynamicVisuals();
    this.buildBackglassHUD();
    this.buildApronHUD();
    this.buildOverlays();
    this.setupInputs();
    this.setupCollisions();

    this.spawnBallInShooter();
    this.updateHUD();
    this.exposeDebugHook();
  }

  private resetInternalState(): void {
    this.phase = "title";
    this.score = 0;
    this.ballNumber = 1;
    this.multiplier = 1;
    this.quantumState = "SUPERPOSITION";
    this.quantumRampLevel = 1;
    this.superpositionLoopLevel = 1;
    this.entanglementTimer = 0;
    this.entanglementFlash = 0;
    this.phaseShiftFlash = 0;
    this.collapseCharge = 0;
    this.collapseFlash = 0;
    this.collapseModeTimer = 0;
    this.ballSaveRemaining = 0;
    this.targetsHitCount = 0;
    this.nextBallId = 1;
    this.balls = [];
    this.bumpers = [];
    this.targets = [];
    this.sensorCooldowns.clear();
    this.keyLeft = false;
    this.keyRight = false;
    this.keyLaunch = false;
    this.leftPointerIds.clear();
    this.rightPointerIds.clear();
    this.launchPointerIds.clear();
    this.plungerCharging = false;
    this.plungerCharge = 0;
    this.nudgeCooldown = 0;
    this.animTime = 0;
    this.physicsAccum = 0;
    this.leftSlingFlash = 0;
    this.rightSlingFlash = 0;
    this.leftRampFlash = [0, 0, 0, 0];
    this.rightLoopFlash = [0, 0, 0, 0];
  }

  private handleShutdown(): void {
    this.scale.off("resize", this.layoutCamera, this);
    document.removeEventListener("fullscreenchange", this.onFullscreenChangeBound);
    document.removeEventListener("webkitfullscreenchange", this.onFullscreenChangeBound);
    this.matter.world?.off("collisionstart", this.onCollisionStartBound);
    this.input.keyboard?.removeAllListeners();
    this.input.removeAllListeners();
    this.clearAllBalls();
  }

  private loadHighScore(): void {
    try {
      const saved = window.localStorage.getItem(HIGH_SCORE_KEY);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed) && parsed > 0) this.highScore = parsed;
      }
    } catch {
      // ignore storage errors
    }
  }

  private saveHighScore(): void {
    try {
      window.localStorage.setItem(HIGH_SCORE_KEY, String(this.highScore));
    } catch {
      // ignore storage errors
    }
  }

  private initStarfield(): void {
    this.stars = [];
    // Deterministic cosmic starfield & quantum dust nodes
    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 110; i++) {
      this.stars.push({
        x: 30 + rand() * 438,
        y: 204 + rand() * 635,
        r: 0.8 + rand() * 1.9,
        gold: rand() > 0.45,
        phase: rand() * Math.PI * 2,
        speed: 1.4 + rand() * 2.6
      });
    }
  }

  private drawCabinetBackground(): void {
    const g = this.add.graphics().setDepth(0);

    // Full obsidian backdrop
    g.fillStyle(COLORS.bgDeep, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Outer luxury brushed-gold cabinet frame
    g.lineStyle(4, COLORS.goldDeep, 0.9);
    g.strokeRoundedRect(3, 3, GAME_WIDTH - 6, GAME_HEIGHT - 6, 16);
    g.lineStyle(1.5, COLORS.goldBright, 0.75);
    g.strokeRoundedRect(7, 7, GAME_WIDTH - 14, GAME_HEIGHT - 14, 13);

    // Playfield obsidian floor
    g.fillStyle(0x060a14, 1);
    g.fillRoundedRect(12, 174, GAME_WIDTH - 24, 684, 12);

    // Subtle cosmic golden & cyan nebula ambient glows on playfield
    this.add.image(246, 330, "qp-glow-gold").setScale(3.6, 2.4).setAlpha(0.22).setDepth(1);
    this.add.image(246, 596, "qp-glow-cyan").setScale(3.4, 2.8).setAlpha(0.28).setDepth(1);
    this.add.image(76, 408, "qp-glow-cyan").setScale(1.8, 3.2).setAlpha(0.22).setDepth(1);
    this.add.image(422, 408, "qp-glow-cyan").setScale(1.8, 3.2).setAlpha(0.22).setDepth(1);

    // Cosmic constellation lines on the playfield floor (matching the starry quantum mesh)
    const meshG = this.add.graphics().setDepth(1);
    const nodes = [
      { x: 145, y: 318 }, { x: 246, y: 242 }, { x: 348, y: 318 },
      { x: 168, y: 430 }, { x: 246, y: 446 }, { x: 324, y: 430 },
      { x: 138, y: 552 }, { x: 246, y: 596 }, { x: 354, y: 552 },
      { x: 184, y: 698 }, { x: 308, y: 698 }
    ];
    meshG.lineStyle(1, COLORS.gold, 0.14);
    const edges = [
      [0, 1], [1, 2], [0, 3], [2, 5], [3, 4], [4, 5],
      [3, 6], [4, 7], [5, 8], [6, 7], [7, 8], [6, 9], [8, 10], [7, 9], [7, 10]
    ];
    for (const [a, b] of edges) {
      meshG.lineBetween(nodes[a].x, nodes[a].y, nodes[b].x, nodes[b].y);
    }

    // Playfield arch & outer gold/cyan walls
    const wallG = this.add.graphics().setDepth(2);
    wallG.lineStyle(6, COLORS.goldDark, 0.9);
    this.strokeArch(wallG);
    wallG.lineStyle(2.5, COLORS.goldBright, 0.95);
    this.strokeArch(wallG);

    // Left wall & right shooter wall with cyan inner strip
    wallG.lineStyle(5, COLORS.goldDeep, 0.9);
    wallG.lineBetween(PLAYFIELD.leftWallX - 4, 298, PLAYFIELD.leftWallX - 4, 745);
    wallG.lineBetween(PLAYFIELD.leftWallX - 4, 745, 182, 845);
    wallG.lineBetween(PLAYFIELD.dividerX, 298, PLAYFIELD.dividerX, 855);
    wallG.lineBetween(PLAYFIELD.dividerX - 4, 745, 310, 845);
    wallG.lineBetween(PLAYFIELD.rightWallX + 4, 298, PLAYFIELD.rightWallX + 4, 855);

    wallG.lineStyle(2, COLORS.cyanBright, 0.72);
    wallG.lineBetween(PLAYFIELD.leftWallX, 300, PLAYFIELD.leftWallX, 742);
    wallG.lineBetween(PLAYFIELD.dividerX - 3, 300, PLAYFIELD.dividerX - 3, 742);
    wallG.lineBetween(PLAYFIELD.rightWallX + 1, 300, PLAYFIELD.rightWallX + 1, 850);

    // Shooter lane subtle gold track ticks
    wallG.lineStyle(1, COLORS.gold, 0.28);
    for (let y = 340; y <= 820; y += 32) {
      wallG.lineBetween(PLAYFIELD.dividerX + 8, y, PLAYFIELD.rightWallX - 4, y);
    }

    // S-Curved Glowing Cyan Ramp Tubes (visual guide channels)
    this.drawSCurveTube(wallG, LEFT_RAMP_RAIL, -42);
    this.drawSCurveTube(wallG, RIGHT_LOOP_RAIL, 42);

    // Inlane guide rails (gold core + cyan glow)
    const drawRail = (x1: number, y1: number, x2: number, y2: number) => {
      wallG.lineStyle(7, COLORS.cyanDeep, 0.35);
      wallG.lineBetween(x1, y1, x2, y2);
      wallG.lineStyle(4, COLORS.gold, 0.95);
      wallG.lineBetween(x1, y1, x2, y2);
      wallG.lineStyle(1.5, COLORS.cyanBright, 0.9);
      wallG.lineBetween(x1, y1, x2, y2);
    };
    drawRail(64, 650, 64, 726);
    drawRail(64, 726, 150, 778);
    drawRail(428, 650, 428, 726);
    drawRail(428, 726, 342, 778);

    // Playfield feature badges (matching attached cabinet labels)
    this.leftRampLevelText = this.drawFeatureBadge(76, 408, "QUANTUM RAMP", "LEVEL 1", "#00f0ff");
    this.rightLoopLevelText = this.drawFeatureBadge(418, 408, "SUPERPOSITION LOOP", "LEVEL 1", "#00f0ff");
    this.drawFeatureBadge(246, 492, "ENTANGLED GATE", "2x–4x COMBO", "#7dd3fc");
    this.drawFeatureBadge(78, 594, "PHASE SHIFT", "RAMP", "#fde68a");
    this.collapsePctText = this.drawFeatureBadge(246, 650, "COLLAPSE WELL", "CHARGE 0%", "#00f0ff");
  }

  private strokeArch(g: Phaser.GameObjects.Graphics): void {
    const steps = 36;
    g.beginPath();
    for (let i = 0; i <= steps; i++) {
      const a = -Math.PI + (Math.PI * i) / steps;
      const x = PLAYFIELD.archCenterX + Math.cos(a) * PLAYFIELD.archRx;
      const y = PLAYFIELD.archCenterY + Math.sin(a) * PLAYFIELD.archRy;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();
  }

  private drawSCurveTube(
    g: Phaser.GameObjects.Graphics,
    railPts: Array<{ x: number; y: number }>,
    laneOffsetX: number
  ): void {
    // Glowing cyan glass lane track
    g.lineStyle(22, COLORS.cyanDeep, 0.14);
    g.beginPath();
    railPts.forEach((p, idx) => {
      const px = p.x + laneOffsetX;
      if (idx === 0) g.moveTo(px, p.y);
      else g.lineTo(px, p.y);
    });
    g.strokePath();

    // Brushed gold & glowing cyan inner guide rail
    g.lineStyle(9, COLORS.cyanBright, 0.25);
    g.beginPath();
    railPts.forEach((p, idx) => {
      if (idx === 0) g.moveTo(p.x, p.y);
      else g.lineTo(p.x, p.y);
    });
    g.strokePath();

    g.lineStyle(4.5, COLORS.gold, 0.95);
    g.beginPath();
    railPts.forEach((p, idx) => {
      if (idx === 0) g.moveTo(p.x, p.y);
      else g.lineTo(p.x, p.y);
    });
    g.strokePath();

    g.lineStyle(1.6, COLORS.cyanBright, 0.92);
    g.beginPath();
    railPts.forEach((p, idx) => {
      if (idx === 0) g.moveTo(p.x, p.y);
      else g.lineTo(p.x, p.y);
    });
    g.strokePath();
  }

  private drawFeatureBadge(
    x: number,
    y: number,
    line1: string,
    line2: string,
    accentHex: string
  ): Phaser.GameObjects.Text {
    const w = Math.max(line1.length, line2.length) * 5.6 + 18;
    const h = 28;
    const bg = this.add.graphics().setDepth(3);
    bg.fillStyle(0x060b16, 0.88);
    bg.fillRoundedRect(x - w / 2, y - h / 2, w, h, 5);
    bg.lineStyle(1.2, COLORS.goldDeep, 0.85);
    bg.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 5);

    this.add
      .text(x, y - 6, line1, {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "7.5px",
        fontStyle: "bold",
        color: "#fde68a",
        align: "center"
      })
      .setOrigin(0.5)
      .setDepth(4);

    return this.add
      .text(x, y + 6, line2, {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: accentHex,
        align: "center"
      })
      .setOrigin(0.5)
      .setDepth(4);
  }

  private buildTablePhysics(): void {
    const addSegment = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      thickness = 10,
      label = "wall",
      restitution = 0.55,
      category = CAT_WALL
    ) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      const cx = (x1 + x2) / 2;
      const cy = (y1 + y2) / 2;
      const angle = Math.atan2(dy, dx);
      return this.matter.add.rectangle(cx, cy, len, thickness, {
        isStatic: true,
        angle,
        restitution,
        friction: 0,
        frictionStatic: 0,
        label,
        collisionFilter: { category, mask: CAT_BALL }
      });
    };

    // 1. Curved top arch (26 smooth segments)
    const archSteps = 26;
    let prevX = 0;
    let prevY = 0;
    for (let i = 0; i <= archSteps; i++) {
      const a = -Math.PI + (Math.PI * i) / archSteps;
      const x = PLAYFIELD.archCenterX + Math.cos(a) * PLAYFIELD.archRx;
      const y = PLAYFIELD.archCenterY + Math.sin(a) * PLAYFIELD.archRy;
      if (i > 0) addSegment(prevX, prevY, x, y, 14, "wall", 0.45);
      prevX = x;
      prevY = y;
    }

    // 2. Outer playfield & shooter lane walls
    addSegment(PLAYFIELD.leftWallX - 5, 295, PLAYFIELD.leftWallX - 5, 745, 12, "wall", 0.55);
    addSegment(PLAYFIELD.leftWallX - 2, 742, 182, 845, 12, "wall", 0.45);

    addSegment(PLAYFIELD.dividerX, 295, PLAYFIELD.dividerX, 858, 10, "wall", 0.5);
    addSegment(PLAYFIELD.dividerX - 5, 742, 310, 845, 12, "wall", 0.45);

    addSegment(PLAYFIELD.rightWallX + 5, 295, PLAYFIELD.rightWallX + 5, 860, 12, "wall", 0.45);
    addSegment(PLAYFIELD.dividerX, 848, PLAYFIELD.rightWallX + 8, 848, 14, "shooter_floor", 0.25);

    // 3. One-way gate at top of shooter lane
    addSegment(PLAYFIELD.dividerX, 296, 460, 224, 10, "oneway_gate", 0.5, CAT_ONEWAY_GATE);

    // 4. Left & Right S-Curved Ramp inner guide rails (wide >= 74px outer lane)
    for (let i = 0; i < LEFT_RAMP_RAIL.length - 1; i++) {
      const a = LEFT_RAMP_RAIL[i];
      const b = LEFT_RAMP_RAIL[i + 1];
      addSegment(a.x, a.y, b.x, b.y, 9, "wall", 0.55);
    }
    this.matter.add.circle(LEFT_RAMP_RAIL[0].x, LEFT_RAMP_RAIL[0].y, 6, {
      isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post"
    });
    this.matter.add.circle(
      LEFT_RAMP_RAIL[LEFT_RAMP_RAIL.length - 1].x,
      LEFT_RAMP_RAIL[LEFT_RAMP_RAIL.length - 1].y,
      6,
      { isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post" }
    );

    for (let i = 0; i < RIGHT_LOOP_RAIL.length - 1; i++) {
      const a = RIGHT_LOOP_RAIL[i];
      const b = RIGHT_LOOP_RAIL[i + 1];
      addSegment(a.x, a.y, b.x, b.y, 9, "wall", 0.55);
    }
    this.matter.add.circle(RIGHT_LOOP_RAIL[0].x, RIGHT_LOOP_RAIL[0].y, 6, {
      isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post"
    });
    this.matter.add.circle(
      RIGHT_LOOP_RAIL[RIGHT_LOOP_RAIL.length - 1].x,
      RIGHT_LOOP_RAIL[RIGHT_LOOP_RAIL.length - 1].y,
      6,
      { isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post" }
    );

    // 5. Wide Inlane Guide Rails (>= 35px outlane & >= 38px inlane, sloped top caps, zero posts)
    addSegment(64, 650, 64, 726, 8, "wall", 0.45);
    addSegment(64, 726, 150, 778, 8, "wall", 0.35);
    addSegment(58, 657, 72, 650, 6, "wall", 0.45); // sloped cap

    addSegment(428, 650, 428, 726, 8, "wall", 0.45);
    addSegment(428, 726, 342, 778, 8, "wall", 0.35);
    addSegment(420, 650, 434, 657, 6, "wall", 0.45); // sloped cap

    // 6. Gold & Cyan Slingshots (generous 38px clearance to inlane rails)
    addSegment(110, 622, 110, 696, 8, "wall", 0.5);
    addSegment(110, 696, 158, 722, 8, "wall", 0.5);
    addSegment(110, 622, 158, 722, 10, "slingshot_left", 1.15);

    addSegment(382, 622, 382, 696, 8, "wall", 0.5);
    addSegment(382, 696, 334, 722, 8, "wall", 0.5);
    addSegment(382, 622, 334, 722, 10, "slingshot_right", 1.15);

    // 7. 3 Golden Quantum Orbs (Pop Bumpers, >= 50px clearances everywhere)
    this.bumpers = QUANTUM_ORBS.map((def) => {
      const body = this.matter.add.circle(def.x, def.y, def.radius, {
        isStatic: true,
        restitution: 1.15,
        friction: 0,
        frictionStatic: 0,
        label: def.id,
        collisionFilter: { category: CAT_BUMPER, mask: CAT_BALL }
      });
      return { def, body, flash: 0 };
    });

    // 8. 10 Quantum Targets
    this.targets = QUANTUM_TARGETS.map((def) => {
      const body = this.matter.add.rectangle(def.x, def.y, def.width, def.height, {
        isStatic: true,
        angle: Phaser.Math.DegToRad(def.angle),
        restitution: 0.85,
        friction: 0,
        frictionStatic: 0,
        label: `target_${def.id}`,
        collisionFilter: { category: CAT_TARGET, mask: CAT_BALL }
      });
      return { def, body, lit: false, flash: 0 };
    });

    // 9. Kinematic Flippers
    this.leftFlipper = this.createFlipper("left", FLIPPERS.left);
    this.rightFlipper = this.createFlipper("right", FLIPPERS.right);
  }

  private createFlipper(side: "left" | "right", cfg: typeof FLIPPERS.left): FlipperState {
    const restRad = Phaser.Math.DegToRad(cfg.restDeg);
    const activeRad = Phaser.Math.DegToRad(cfg.activeDeg);
    const half = cfg.length / 2;
    const cx = cfg.pivotX + Math.cos(restRad) * half;
    const cy = cfg.pivotY + Math.sin(restRad) * half;

    const body = this.matter.add.rectangle(cx, cy, cfg.length, cfg.thickness, {
      isStatic: true,
      angle: restRad,
      chamfer: { radius: cfg.thickness / 2 },
      restitution: 0.45,
      friction: 0,
      frictionStatic: 0,
      label: side === "left" ? "flipper_left" : "flipper_right",
      collisionFilter: { category: CAT_FLIPPER, mask: CAT_BALL }
    });

    return {
      side,
      body,
      pivotX: cfg.pivotX,
      pivotY: cfg.pivotY,
      length: cfg.length,
      thickness: cfg.thickness,
      restRad,
      activeRad,
      currentRad: restRad,
      prevRad: restRad,
      pressed: false,
      isSwingingUp: false
    };
  }

  private buildDynamicVisuals(): void {
    this.dynamicGfx = this.add.graphics().setDepth(6);
    this.sparks = this.add.particles(0, 0, "qp-spark", {
      speed: { min: 45, max: 210 },
      scale: { start: 0.8, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: { min: 200, max: 420 },
      blendMode: "ADD",
      emitting: false
    });
    this.sparks.setDepth(14);
  }

  private buildBackglassHUD(): void {
    const bg = this.add.graphics().setDepth(15);

    // Top Backglass Obsidian Panel
    bg.fillStyle(0x060912, 0.96);
    bg.fillRoundedRect(10, 10, GAME_WIDTH - 20, 162, 10);
    bg.lineStyle(2, COLORS.goldDeep, 0.92);
    bg.strokeRoundedRect(10, 10, GAME_WIDTH - 20, 162, 10);

    // Left AR Display Module box
    bg.fillStyle(0x090f1d, 0.95);
    bg.fillRoundedRect(16, 22, 82, 100, 7);
    bg.lineStyle(1.4, COLORS.gold, 0.8);
    bg.strokeRoundedRect(16, 22, 82, 100, 7);
    bg.lineStyle(1, COLORS.cyanBright, 0.35);
    bg.strokeRoundedRect(19, 25, 76, 94, 5);

    // Center Main Header box
    bg.fillStyle(0x080d19, 0.94);
    bg.fillRoundedRect(104, 22, 304, 100, 7);
    bg.lineStyle(1.4, COLORS.goldDeep, 0.85);
    bg.strokeRoundedRect(104, 22, 304, 100, 7);

    // Right Quantum Sphere Module box
    bg.fillStyle(0x090f1d, 0.95);
    bg.fillRoundedRect(414, 22, 110, 100, 7);
    bg.lineStyle(1.4, COLORS.gold, 0.8);
    bg.strokeRoundedRect(414, 22, 110, 100, 7);

    // Sub-panel 1: QUANTUM STATE + Waveform
    bg.fillStyle(0x070d1a, 0.95);
    bg.fillRoundedRect(16, 128, 314, 38, 6);
    bg.lineStyle(1.2, COLORS.cyan, 0.65);
    bg.strokeRoundedRect(16, 128, 314, 38, 6);

    // Sub-panel 2: ENTANGLEMENT ACTIVE + Node Graph
    bg.fillStyle(0x070d1a, 0.95);
    bg.fillRoundedRect(336, 128, 188, 38, 6);
    bg.lineStyle(1.2, COLORS.cyan, 0.65);
    bg.strokeRoundedRect(336, 128, 188, 38, 6);

    // Animated graphics layer for orbital atom, 3D wireframe sphere, waveform & node graph
    this.backglassGfx = this.add.graphics().setDepth(16);

    // Top cabinet trim label
    this.add
      .text(GAME_WIDTH / 2, 16, "QUANTUM REALM  ·  PINBALL", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: "#fde68a",
        letterSpacing: 2
      })
      .setOrigin(0.5)
      .setDepth(17);

    // Left AR Display label
    this.add
      .text(57, 107, "AR DISPLAY\nENABLED", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "7.5px",
        fontStyle: "bold",
        color: "#7dd3fc",
        align: "center",
        lineSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(17);

    // Center Title
    this.add
      .text(256, 39, "QUANTUM", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#fde68a",
        stroke: "#8a5a08",
        strokeThickness: 3
      })
      .setOrigin(0.5)
      .setDepth(17);

    this.add
      .text(256, 58, "—  PINBALL  —", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f5c542"
      })
      .setOrigin(0.5)
      .setDepth(17);

    this.add
      .text(256, 71, "OBSERVE · COLLAPSE · CONTROL   |   THE REALM IS YOURS.", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "6.8px",
        fontStyle: "bold",
        color: "#7dd3fc"
      })
      .setOrigin(0.5)
      .setDepth(17);

    // Live Score & Stats inside Center Header
    this.hudScoreText = this.add
      .text(256, 91, "000,000,000", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#d4a017",
        strokeThickness: 2
      })
      .setOrigin(0.5)
      .setDepth(17);

    this.hudBallText = this.add
      .text(114, 111, "BALL 1/3", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#fde68a"
      })
      .setOrigin(0, 0.5)
      .setDepth(17);

    this.hudBestText = this.add
      .text(256, 111, "BEST 0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#94a3b8"
      })
      .setOrigin(0.5)
      .setDepth(17);

    this.hudMultText = this.add
      .text(398, 111, "MULT x1", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#00f0ff"
      })
      .setOrigin(1, 0.5)
      .setDepth(17);

    this.hudSaveText = this.add
      .text(398, 91, "", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: "#fde68a"
      })
      .setOrigin(1, 0.5)
      .setDepth(17);

    // Sub-panel 1 labels
    this.add
      .text(24, 138, "QUANTUM STATE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "7.5px",
        fontStyle: "bold",
        color: "#7dd3fc"
      })
      .setOrigin(0, 0.5)
      .setDepth(17);

    this.hudStateText = this.add
      .text(24, 154, "SUPERPOSITION", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10.5px",
        fontStyle: "bold",
        color: "#00f0ff"
      })
      .setOrigin(0, 0.5)
      .setDepth(17);

    // Sub-panel 2 labels
    this.add
      .text(344, 141, "ENTANGLEMENT\nACTIVE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "7.5px",
        fontStyle: "bold",
        color: "#00f0ff",
        lineSpacing: 2
      })
      .setOrigin(0, 0.5)
      .setDepth(17);

    // Top-right SFX & Fullscreen buttons (placed inside top of right module)
    this.muteBtnText = this.add
      .text(446, 33, "SFX", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "9.5px",
        fontStyle: "bold",
        color: "#00f0ff",
        backgroundColor: "#0e172a",
        padding: { x: 6, y: 3 }
      })
      .setOrigin(0.5)
      .setDepth(19)
      .setInteractive({ useHandCursor: true });

    this.muteBtnText.on("pointerdown", () => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.muteBtnText.setText(muted ? "MUTE" : "SFX");
      this.muteBtnText.setColor(muted ? "#f43f5e" : "#00f0ff");
    });

    this.fullscreenBtnText = this.add
      .text(496, 33, "⛶", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fde68a",
        backgroundColor: "#0e172a",
        padding: { x: 6, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(19)
      .setInteractive({ useHandCursor: true });

    this.fullscreenBtnText.on("pointerdown", () => {
      this.toggleFullscreen();
    });

    // TABLES: return to the arcade hub (left AR display module, under the atom)
    const tablesBtn = this.add
      .text(57, 33, "◀ TABLES", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#fde68a",
        backgroundColor: "#0e172a",
        padding: { x: 5, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(40)
      .setInteractive({ useHandCursor: true });
    tablesBtn.on("pointerdown", () => returnToHub(this));

    // Floating event ticker right under backglass
    this.hudTickerText = this.add
      .text(246, 184, "QUANTUM FIELD READY · HOLD CENTER TO LAUNCH", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#fde68a",
        backgroundColor: "rgba(6, 10, 20, 0.72)",
        padding: { x: 8, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(17);
  }

  private buildApronHUD(): void {
    const g = this.add.graphics().setDepth(15);
    g.fillStyle(0x050811, 0.98);
    g.fillRect(6, 856, GAME_WIDTH - 12, GAME_HEIGHT - 862);
    g.lineStyle(2, COLORS.goldDeep, 0.9);
    g.lineBetween(10, 857, GAME_WIDTH - 10, 857);
    g.lineStyle(1, COLORS.cyanBright, 0.55);
    g.lineBetween(10, 860, GAME_WIDTH - 10, 860);

    // Apron micro-branding
    this.add
      .text(GAME_WIDTH / 2, 868, "QUANTUM PINBALL  ·  NEXT GENERATION", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "7.5px",
        fontStyle: "bold",
        color: "#f5c542",
        letterSpacing: 1.5
      })
      .setOrigin(0.5)
      .setDepth(16);

    // Live cyan quantum waveform behind bottom controls
    this.apronWaveGfx = this.add.graphics().setDepth(16);

    // Left Flipper touch bar
    g.fillStyle(0x0b1324, 0.88);
    g.fillRoundedRect(14, 880, 168, 66, 9);
    g.lineStyle(1.5, COLORS.gold, 0.78);
    g.strokeRoundedRect(14, 880, 168, 66, 9);

    this.add
      .text(98, 913, "◀  LEFT FLIPPER", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fde68a"
      })
      .setOrigin(0.5)
      .setDepth(17);

    // Center Launch / Nudge button
    g.fillStyle(0x0c1b2e, 0.92);
    g.fillRoundedRect(190, 880, 160, 66, 9);
    g.lineStyle(1.8, COLORS.cyanBright, 0.9);
    g.strokeRoundedRect(190, 880, 160, 66, 9);

    this.hudLaunchBtnText = this.add
      .text(270, 913, "HOLD TO LAUNCH", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#00f0ff"
      })
      .setOrigin(0.5)
      .setDepth(17);

    // Right Flipper touch bar
    g.fillStyle(0x0b1324, 0.88);
    g.fillRoundedRect(358, 880, 168, 66, 9);
    g.lineStyle(1.5, COLORS.gold, 0.78);
    g.strokeRoundedRect(358, 880, 168, 66, 9);

    this.add
      .text(442, 913, "RIGHT FLIPPER  ▶", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fde68a"
      })
      .setOrigin(0.5)
      .setDepth(17);
  }

  private buildOverlays(): void {
    // 1. Title Overlay
    this.titleContainer = this.add.container(0, 0).setDepth(30);
    const dim = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x02040a, 0.76);
    const card = this.add.graphics();
    card.fillStyle(0x070c18, 0.96);
    card.fillRoundedRect(54, 286, 432, 344, 16);
    card.lineStyle(2.5, COLORS.gold, 0.95);
    card.strokeRoundedRect(54, 286, 432, 344, 16);
    card.lineStyle(1, COLORS.cyanBright, 0.5);
    card.strokeRoundedRect(60, 292, 420, 332, 13);

    const t1 = this.add
      .text(GAME_WIDTH / 2, 336, "QUANTUM PINBALL", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "28px",
        fontStyle: "bold",
        color: "#fde68a",
        stroke: "#8a5a08",
        strokeThickness: 3
      })
      .setOrigin(0.5);

    const t2 = this.add
      .text(GAME_WIDTH / 2, 368, "OBSERVE · COLLAPSE · CONTROL", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#00f0ff"
      })
      .setOrigin(0.5);

    const rules = this.add
      .text(
        GAME_WIDTH / 2,
        444,
        "• Level up QUANTUM RAMP & SUPERPOSITION LOOP\n• Hit ENTANGLED GATE for 2x–4x ramp combos\n• Charge COLLAPSE WELL for Wavefunction Multiball\n\nPHONE: Tap left/right halves to flip · Hold center to launch\nDESKTOP: ←/→ or A/D Flippers · Space Launch · Shift Nudge",
        {
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontSize: "12px",
          color: "#cbd5e1",
          align: "center",
          lineSpacing: 6
        }
      )
      .setOrigin(0.5);

    const btnBg = this.add.graphics();
    btnBg.fillStyle(COLORS.gold, 1);
    btnBg.fillRoundedRect(138, 536, 264, 58, 12);
    btnBg.lineStyle(2, COLORS.cyanBright, 0.95);
    btnBg.strokeRoundedRect(138, 536, 264, 58, 12);

    const btnText = this.add
      .text(GAME_WIDTH / 2, 565, "TAP TO PLAY", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "19px",
        fontStyle: "bold",
        color: "#050811"
      })
      .setOrigin(0.5);

    const btnZone = this.add
      .zone(GAME_WIDTH / 2, 565, 264, 58)
      .setInteractive({ useHandCursor: true });

    btnZone.on("pointerdown", () => {
      this.audio.unlock();
      this.enterFullscreen();
      this.startNewGame();
    });

    this.titleContainer.add([dim, card, t1, t2, rules, btnBg, btnText, btnZone]);

    // 2. Game Over Overlay
    this.gameOverContainer = this.add.container(0, 0).setDepth(30).setVisible(false);
    const goDim = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x02040a, 0.78);
    const goCard = this.add.graphics();
    goCard.fillStyle(0x070c18, 0.96);
    goCard.fillRoundedRect(64, 310, 412, 300, 16);
    goCard.lineStyle(2.5, COLORS.gold, 0.95);
    goCard.strokeRoundedRect(64, 310, 412, 300, 16);

    const goTitle = this.add
      .text(GAME_WIDTH / 2, 358, "WAVEFUNCTION COLLAPSED", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#fde68a"
      })
      .setOrigin(0.5);

    this.gameOverScoreText = this.add
      .text(GAME_WIDTH / 2, 422, "SCORE: 0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "22px",
        fontStyle: "bold",
        color: "#00f0ff"
      })
      .setOrigin(0.5);

    this.gameOverBestText = this.add
      .text(GAME_WIDTH / 2, 462, "BEST: 0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f5c542"
      })
      .setOrigin(0.5);

    const retryBg = this.add.graphics();
    retryBg.fillStyle(COLORS.cyanBright, 1);
    retryBg.fillRoundedRect(145, 514, 250, 56, 12);
    retryBg.lineStyle(2, COLORS.goldBright, 0.95);
    retryBg.strokeRoundedRect(145, 514, 250, 56, 12);

    const retryText = this.add
      .text(GAME_WIDTH / 2, 542, "PLAY AGAIN", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#04060b"
      })
      .setOrigin(0.5);

    const retryZone = this.add
      .zone(GAME_WIDTH / 2, 542, 250, 56)
      .setInteractive({ useHandCursor: true });

    retryZone.on("pointerdown", () => {
      this.audio.unlock();
      this.enterFullscreen();
      this.startNewGame();
    });

    this.gameOverContainer.add([
      goDim,
      goCard,
      goTitle,
      this.gameOverScoreText,
      this.gameOverBestText,
      retryBg,
      retryText,
      retryZone
    ]);
  }

  private setupInputs(): void {
    const kb = this.input.keyboard;
    if (kb) {
      kb.on("keydown", (ev: KeyboardEvent) => {
        this.audio.unlock();
        if (this.phase !== "playing") {
          if (ev.code === "Space" || ev.code === "Enter") this.startNewGame();
          return;
        }
        if (ev.code === "ArrowLeft" || ev.code === "KeyA" || ev.code === "KeyZ") {
          this.keyLeft = true;
          this.syncFlipperInput();
        } else if (ev.code === "ArrowRight" || ev.code === "KeyD" || ev.code === "Slash") {
          this.keyRight = true;
          this.syncFlipperInput();
        } else if (ev.code === "Space" || ev.code === "ArrowDown") {
          this.keyLaunch = true;
          this.syncPlungerInput();
        } else if (ev.code === "KeyN" || ev.code === "ShiftLeft" || ev.code === "ShiftRight") {
          this.triggerNudge();
        } else if (ev.code === "KeyM") {
          const muted = this.audio.toggleMute();
          this.muteBtnText.setText(muted ? "MUTE" : "SFX");
          this.muteBtnText.setColor(muted ? "#f43f5e" : "#00f0ff");
        }
      });

      kb.on("keyup", (ev: KeyboardEvent) => {
        if (ev.code === "ArrowLeft" || ev.code === "KeyA" || ev.code === "KeyZ") {
          this.keyLeft = false;
          this.syncFlipperInput();
        } else if (ev.code === "ArrowRight" || ev.code === "KeyD" || ev.code === "Slash") {
          this.keyRight = false;
          this.syncFlipperInput();
        } else if (ev.code === "Space" || ev.code === "ArrowDown") {
          this.keyLaunch = false;
          this.syncPlungerInput();
        }
      });
    }

    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      this.audio.unlock();
      if (this.phase !== "playing") return;
      const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const px = wp.x;
      const py = wp.y;

      // Ignore SFX + fullscreen buttons
      if (px > 420 && px < 524 && py > 18 && py < 50) return;

      const onCenterBtn = px >= 188 && px <= 352 && py >= 856;
      const onShooterLane = px >= 472 && py >= 650 && py <= 860 && this.hasBallInShooter();

      if (onCenterBtn || onShooterLane) {
        if (this.hasBallInShooter()) {
          this.launchPointerIds.add(pointer.id);
          this.syncPlungerInput();
        } else if (onCenterBtn) {
          this.triggerNudge();
        }
        return;
      }

      if (py >= 172) {
        if (px < GAME_WIDTH / 2) this.leftPointerIds.add(pointer.id);
        else this.rightPointerIds.add(pointer.id);
        this.syncFlipperInput();
      }
    });

    const releasePointer = (pointer: Phaser.Input.Pointer) => {
      this.leftPointerIds.delete(pointer.id);
      this.rightPointerIds.delete(pointer.id);
      this.launchPointerIds.delete(pointer.id);
      this.syncFlipperInput();
      this.syncPlungerInput();
    };

    this.input.on("pointerup", releasePointer);
    this.input.on("pointerupoutside", releasePointer);
    this.input.on("pointercancel", releasePointer);
  }

  private syncFlipperInput(): void {
    const wantLeft = this.keyLeft || this.leftPointerIds.size > 0;
    const wantRight = this.keyRight || this.rightPointerIds.size > 0;

    if (wantLeft && !this.leftFlipper.pressed) this.audio.flipper();
    if (wantRight && !this.rightFlipper.pressed) this.audio.flipper();

    this.leftFlipper.pressed = wantLeft;
    this.rightFlipper.pressed = wantRight;
  }

  private syncPlungerInput(): void {
    const wantLaunch = this.keyLaunch || this.launchPointerIds.size > 0;
    if (wantLaunch && this.hasBallInShooter()) {
      this.plungerCharging = true;
    } else if (!wantLaunch && this.plungerCharging) {
      this.releasePlunger();
    }
  }

  private hasBallInShooter(): boolean {
    return this.balls.some((b) => !b.inPlay && b.body.position.x > PLAYFIELD.dividerX + 2);
  }

  private releasePlunger(): void {
    this.plungerCharging = false;
    const power = Math.max(0.45, this.plungerCharge);
    this.plungerCharge = 0;

    const shooterBall = this.balls.find((b) => !b.inPlay && b.body.position.x > PLAYFIELD.dividerX + 2);
    if (!shooterBall) return;

    const launchSpeed = 20.5 + power * 6.0;
    this.matter.body.setVelocity(shooterBall.body, { x: -0.25, y: -launchSpeed });
    this.audio.plungerLaunch(power);
    this.emitSparks(PLAYFIELD.shooterCenterX, PLAYFIELD.shooterRestY, COLORS.cyanBright, 16);

    if (this.ballSaveRemaining <= 0) {
      this.ballSaveRemaining = 15;
    }
    this.setTicker(">> QUANTUM LAUNCH ENGAGED · BALL SAVE 15s <<", 2.0);
    this.updateHUD();
  }

  private triggerNudge(): void {
    if (this.nudgeCooldown > 0 || this.phase !== "playing") return;
    this.nudgeCooldown = 0.75;
    this.audio.nudge();
    this.cameras.main.shake(90, 0.0045);

    for (const b of this.balls) {
      if (!b.inPlay) continue;
      const vx = b.body.velocity.x + (Math.random() - 0.5) * 4.5;
      const vy = b.body.velocity.y - 3.6;
      this.matter.body.setVelocity(b.body, { x: vx, y: vy });
    }
    this.setTicker(">> QUANTUM NUDGE <<", 1.1);
  }

  private startNewGame(): void {
    this.phase = "playing";
    this.score = 0;
    this.ballNumber = 1;
    this.multiplier = 1;
    this.quantumState = "SUPERPOSITION";
    this.quantumRampLevel = 1;
    this.superpositionLoopLevel = 1;
    this.entanglementTimer = 0;
    this.collapseCharge = 0;
    this.collapseModeTimer = 0;
    this.ballSaveRemaining = 15;
    this.targetsHitCount = 0;
    this.sensorCooldowns.clear();

    for (const t of this.targets) {
      t.lit = false;
      t.flash = 0;
    }

    this.leftRampLevelText.setText("LEVEL 1");
    this.rightLoopLevelText.setText("LEVEL 1");
    this.collapsePctText.setText("CHARGE 0%");

    this.titleContainer.setVisible(false);
    this.gameOverContainer.setVisible(false);

    this.clearAllBalls();
    this.spawnBallInShooter();
    this.setTicker(">> HOLD CENTER TO LAUNCH · OBSERVE & COLLAPSE <<", 2.4);
    this.updateHUD();
  }

  private clearAllBalls(): void {
    for (const b of this.balls) {
      this.matter.world?.remove(b.body);
      b.sprite.destroy();
      b.trailGfx.destroy();
    }
    this.balls = [];
  }

  private spawnBallInShooter(): PinballEntity {
    return this.spawnBall(PLAYFIELD.shooterCenterX, PLAYFIELD.shooterRestY, false, false);
  }

  private spawnBall(x: number, y: number, inPlay: boolean, isGold = false): PinballEntity {
    const mask = inPlay
      ? CAT_WALL | CAT_ONEWAY_GATE | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET | CAT_BALL
      : CAT_WALL | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET | CAT_BALL;

    const body = this.matter.add.circle(x, y, BALL_RADIUS, {
      restitution: 0.42,
      friction: 0,
      frictionStatic: 0,
      frictionAir: 0.0005,
      density: 0.004,
      label: "ball",
      collisionFilter: { category: CAT_BALL, mask }
    });

    const sprite = this.add
      .image(x, y, isGold ? "qp-ball-gold" : "qp-ball")
      .setDisplaySize(BALL_RADIUS * 2.2, BALL_RADIUS * 2.2)
      .setDepth(11);

    const trailGfx = this.add.graphics().setDepth(9);

    const entity: PinballEntity = {
      id: this.nextBallId++,
      body,
      sprite,
      trailGfx,
      trail: [],
      isGold,
      inPlay,
      stuckTimer: 0,
      anchorX: x,
      anchorY: y,
      collapseHoldTimer: 0,
      collapseCooldown: 0
    };
    this.balls.push(entity);
    return entity;
  }

  private setupCollisions(): void {
    this.matter.world.on("collisionstart", this.onCollisionStartBound);
  }

  private handleBallCollision(ball: PinballEntity, other: MatterJS.BodyType): void {
    const label = other.label;

    // 1. Golden Quantum Orbs (Pop Bumpers) with top-hit sideways/downward deflection
    if (label.startsWith("orb_")) {
      const bumper = this.bumpers.find((b) => b.def.id === label);
      if (bumper) {
        bumper.flash = 1;
        const dx = ball.body.position.x - bumper.def.x;
        const dy = ball.body.position.y - bumper.def.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        let nx = dx / dist;
        let ny = dy / dist;
        const kick = 13.5;

        if (ny < -0.15) {
          const side = Math.abs(nx) > 0.08 ? Math.sign(nx) : ball.body.velocity.x >= 0 ? 1 : -1;
          nx = nx * 0.35 + side * 0.8 * 0.65;
          ny = ny * 0.35 + 0.6 * 0.65;
          const n = Math.max(0.001, Math.hypot(nx, ny));
          nx /= n;
          ny /= n;
        }

        this.matter.body.setVelocity(ball.body, { x: nx * kick, y: ny * kick });
        this.addScore(bumper.def.score);
        this.audio.orbHit(this.bumpers.indexOf(bumper));
        this.emitSparks(bumper.def.x, bumper.def.y, bumper.def.color, 14);
      }
      return;
    }

    // 2. Gold/Cyan Slingshots
    if (label === "slingshot_left") {
      this.leftSlingFlash = 1;
      this.matter.body.setVelocity(ball.body, { x: 11.5, y: -11.5 });
      this.addScore(45_000_000);
      this.audio.slingshot();
      this.emitSparks(126, 672, COLORS.cyanBright, 14);
      this.setTicker(">> QUANTUM SLINGSHOT <<", 1.2);
      return;
    }

    if (label === "slingshot_right") {
      this.rightSlingFlash = 1;
      this.matter.body.setVelocity(ball.body, { x: -11.5, y: -11.5 });
      this.addScore(45_000_000);
      this.audio.slingshot();
      this.emitSparks(366, 672, COLORS.goldBright, 14);
      this.setTicker(">> QUANTUM SLINGSHOT <<", 1.2);
      return;
    }

    // 3. 10 Quantum Targets
    if (label.startsWith("target_")) {
      const idx = parseInt(label.replace("target_", ""), 10);
      const target = this.targets[idx];
      if (target) {
        target.flash = 1;
        const wasLit = target.lit;
        if (!wasLit) {
          target.lit = true;
          this.targetsHitCount++;
        }
        this.addScore(wasLit ? 20_000_000 : 60_000_000);
        this.audio.targetHit();
        this.emitSparks(target.def.x, target.def.y, target.def.color, 10);

        if (this.targetsHitCount >= this.targets.length) {
          this.targetsHitCount = 0;
          for (const t of this.targets) t.lit = false;
          this.multiplier = Math.min(8, this.multiplier + 1);
          this.chargeCollapseWell(25);
          this.addScore(300_000_000);
          this.audio.rampLevelUp(3);
          this.setTicker(`>> ALL TARGETS CLEARED! MULT x${this.multiplier} <<`, 2.2);
          this.updateHUD();
        }
      }
      return;
    }

    // 4. Flipper swing boost
    if (label === "flipper_left" || label === "flipper_right") {
      const fl = label === "flipper_left" ? this.leftFlipper : this.rightFlipper;
      if (fl.isSwingingUp) {
        const dist = Phaser.Math.Distance.Between(
          fl.pivotX,
          fl.pivotY,
          ball.body.position.x,
          ball.body.position.y
        );
        const leverage = Phaser.Math.Clamp(dist / fl.length, 0.35, 1.0);
        const tipBonus = 14.5 + leverage * 9.0;
        const aimX =
          fl.side === "left"
            ? (leverage - 0.45) * 12.0 + 1.5
            : (0.45 - leverage) * 12.0 - 1.5;
        this.matter.body.setVelocity(ball.body, { x: aimX, y: -tipBonus });
        this.emitSparks(ball.body.position.x, ball.body.position.y, COLORS.goldBright, 8);
      }
    }
  }

  private activateEntanglement(): void {
    this.entanglementTimer = 14;
    this.entanglementFlash = 1;
    if (this.collapseModeTimer <= 0) {
      this.quantumState = "ENTANGLED";
    }
    this.multiplier = Math.min(8, Math.max(2, this.multiplier + 1));
    this.addScore(150_000_000);
    this.chargeCollapseWell(20);
    this.audio.entangledGate();
    this.emitSparks(ENTANGLED_GATE_POS.x, ENTANGLED_GATE_POS.y, COLORS.cyanBright, 18);
    this.setTicker(`>> ENTANGLED GATE! RAMPS LINKED x${this.multiplier} <<`, 2.2);
    this.updateHUD();
  }

  private chargeCollapseWell(amount: number): void {
    if (this.collapseModeTimer > 0) return;
    this.collapseCharge = Math.min(100, this.collapseCharge + amount);
    this.collapseFlash = 1;
    this.collapsePctText.setText(`CHARGE ${this.collapseCharge}%`);

    if (this.collapseCharge >= 100) {
      this.triggerWavefunctionCollapseMultiball();
    } else {
      this.audio.collapseCharge(this.collapseCharge);
    }
  }

  private triggerWavefunctionCollapseMultiball(): void {
    this.collapseCharge = 0;
    this.collapseModeTimer = 18;
    this.quantumState = "COLLAPSED";
    this.ballSaveRemaining = Math.max(this.ballSaveRemaining, 15);
    this.collapsePctText.setText("MULTIBALL!");
    this.addScore(500_000_000);
    this.audio.collapseMultiball();
    this.cameras.main.shake(180, 0.008);
    this.emitSparks(COLLAPSE_WELL_POS.x, COLLAPSE_WELL_POS.y, COLORS.goldBright, 32);
    this.emitSparks(COLLAPSE_WELL_POS.x, COLLAPSE_WELL_POS.y, COLORS.cyanBright, 26);

    const toSpawn = Math.max(0, 3 - this.balls.length);
    for (let i = 0; i < toSpawn; i++) {
      const b = this.spawnBall(
        COLLAPSE_WELL_POS.x + (i === 0 ? -18 : 18),
        COLLAPSE_WELL_POS.y - 14,
        true,
        true
      );
      this.matter.body.setVelocity(b.body, {
        x: i === 0 ? -7.5 : 7.5,
        y: -13.5 - i * 1.5
      });
    }
    this.setTicker(">> WAVEFUNCTION COLLAPSE! 3-BALL MULTIBALL + 15s SAVE <<", 3.2);
    this.updateHUD();
  }

  private addScore(basePoints: number): void {
    const modeBonus = this.quantumState === "COLLAPSED" ? 3 : this.quantumState === "ENTANGLED" ? 2 : 1;
    this.score += basePoints * this.multiplier * modeBonus;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this.saveHighScore();
    }
    this.updateHUD();
  }

  private setTicker(msg: string, duration = 2.0): void {
    this.hudTickerText.setText(msg);
    this.tickerTimer = duration;
  }

  private emitSparks(x: number, y: number, tint: number, count = 10): void {
    this.sparks.setParticleTint(tint);
    this.sparks.explode(count, x, y);
  }

  public update(_time: number, delta: number): void {
    const dtSec = Math.min(delta / 1000, 0.05);
    this.animTime += dtSec;

    if (this.nudgeCooldown > 0) this.nudgeCooldown = Math.max(0, this.nudgeCooldown - dtSec);
    if (this.ballSaveRemaining > 0 && this.phase === "playing") {
      this.ballSaveRemaining = Math.max(0, this.ballSaveRemaining - dtSec);
    }
    if (this.entanglementTimer > 0) {
      this.entanglementTimer = Math.max(0, this.entanglementTimer - dtSec);
      if (this.entanglementTimer <= 0 && this.collapseModeTimer <= 0) {
        this.quantumState = "SUPERPOSITION";
        this.updateHUD();
      }
    }
    if (this.collapseModeTimer > 0) {
      this.collapseModeTimer = Math.max(0, this.collapseModeTimer - dtSec);
      if (this.collapseModeTimer <= 0) {
        this.quantumState = this.entanglementTimer > 0 ? "ENTANGLED" : "SUPERPOSITION";
        this.collapsePctText.setText(`CHARGE ${this.collapseCharge}%`);
        this.updateHUD();
      }
    }

    if (this.tickerTimer > 0) {
      this.tickerTimer -= dtSec;
      if (this.tickerTimer <= 0 && this.phase === "playing") {
        this.hudTickerText.setText(
          this.hasBallInShooter()
            ? "HOLD CENTER TO LAUNCH · OBSERVE & COLLAPSE"
            : `STATE: ${this.quantumState} · RAMP LV${this.quantumRampLevel} · LOOP LV${this.superpositionLoopLevel}`
        );
      }
    }

    // Decay flashes
    this.leftSlingFlash = Math.max(0, this.leftSlingFlash - dtSec * 4.5);
    this.rightSlingFlash = Math.max(0, this.rightSlingFlash - dtSec * 4.5);
    this.entanglementFlash = Math.max(0, this.entanglementFlash - dtSec * 3.0);
    this.phaseShiftFlash = Math.max(0, this.phaseShiftFlash - dtSec * 3.5);
    this.collapseFlash = Math.max(0, this.collapseFlash - dtSec * 2.8);
    for (let i = 0; i < this.leftRampFlash.length; i++) {
      this.leftRampFlash[i] = Math.max(0, this.leftRampFlash[i] - dtSec * 3.0);
      this.rightLoopFlash[i] = Math.max(0, this.rightLoopFlash[i] - dtSec * 3.0);
    }
    for (const b of this.bumpers) b.flash = Math.max(0, b.flash - dtSec * 4.0);
    for (const t of this.targets) t.flash = Math.max(0, t.flash - dtSec * 3.5);

    // Cooldowns
    for (const [k, v] of this.sensorCooldowns.entries()) {
      if (v - dtSec <= 0) this.sensorCooldowns.delete(k);
      else this.sensorCooldowns.set(k, v - dtSec);
    }

    // Plunger charge
    if (this.plungerCharging && this.hasBallInShooter()) {
      this.plungerCharge = Math.min(1, this.plungerCharge + dtSec * 1.15);
    }

    // Fixed-timestep sub-stepped Matter physics (prevents tunneling)
    const fixedStep = 1000 / 120;
    this.physicsAccum = Math.min(this.physicsAccum + delta, 50);
    while (this.physicsAccum >= fixedStep) {
      this.stepFlipper(this.leftFlipper);
      this.stepFlipper(this.rightFlipper);
      this.matter.world.step(fixedStep);
      this.clampBallSpeeds();
      this.physicsAccum -= fixedStep;
    }

    this.updateBallsAndSensors(dtSec);
    this.renderBackglassAnimations();
    this.renderDynamicElements();
    this.renderApronWaveform();

    if (this.ballSaveRemaining > 0) {
      this.hudSaveText.setText(`SAVE ${Math.ceil(this.ballSaveRemaining)}s`);
    } else {
      this.hudSaveText.setText("");
    }
  }

  private stepFlipper(fl: FlipperState): void {
    fl.prevRad = fl.currentRad;
    const target = fl.pressed ? fl.activeRad : fl.restRad;
    const diff = target - fl.currentRad;
    const maxStep = fl.pressed ? 0.28 : 0.17;
    if (Math.abs(diff) <= maxStep) fl.currentRad = target;
    else fl.currentRad += Math.sign(diff) * maxStep;

    const deltaRad = fl.currentRad - fl.prevRad;
    fl.isSwingingUp =
      (fl.side === "left" && deltaRad < -0.01) || (fl.side === "right" && deltaRad > 0.01);

    const half = fl.length / 2;
    const cx = fl.pivotX + Math.cos(fl.currentRad) * half;
    const cy = fl.pivotY + Math.sin(fl.currentRad) * half;
    this.matter.body.setPosition(fl.body, { x: cx, y: cy });
    this.matter.body.setAngle(fl.body, fl.currentRad);
  }

  private clampBallSpeeds(): void {
    for (const b of this.balls) {
      const vx = b.body.velocity.x;
      const vy = b.body.velocity.y;
      const spd = Math.hypot(vx, vy);
      if (spd > MAX_BALL_SPEED) {
        const s = MAX_BALL_SPEED / spd;
        this.matter.body.setVelocity(b.body, { x: vx * s, y: vy * s });
      }
    }
  }

  private updateBallsAndSensors(dtSec: number): void {
    const drainedIds: number[] = [];

    for (const b of this.balls) {
      const pos = b.body.position;

      // 1. Transition shooter ball to inPlay once it exits shooter lane
      if (!b.inPlay && pos.x < PLAYFIELD.dividerX - 18) {
        b.inPlay = true;
        b.body.collisionFilter.mask =
          CAT_WALL | CAT_ONEWAY_GATE | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET | CAT_BALL;
        this.hudLaunchBtnText.setText("TAP TO NUDGE");
      }

      if (b.collapseCooldown > 0) b.collapseCooldown = Math.max(0, b.collapseCooldown - dtSec);

      // 2. Brief magnetic hold & eject inside Collapse Well
      if (b.collapseHoldTimer > 0) {
        b.collapseHoldTimer -= dtSec;
        const spin = this.animTime * 9;
        this.matter.body.setPosition(b.body, {
          x: COLLAPSE_WELL_POS.x + Math.cos(spin) * 5,
          y: COLLAPSE_WELL_POS.y + Math.sin(spin) * 5
        });
        this.matter.body.setVelocity(b.body, { x: 0, y: 0 });
        if (b.collapseHoldTimer <= 0) {
          b.collapseCooldown = 1.6;
          const dirX = Math.random() > 0.5 ? 7.5 : -7.5;
          this.matter.body.setVelocity(b.body, { x: dirX, y: -13.0 });
          this.emitSparks(COLLAPSE_WELL_POS.x, COLLAPSE_WELL_POS.y, COLORS.cyanBright, 16);
        }
      } else if (b.inPlay) {
        // Left S-Curved QUANTUM RAMP sensors
        for (let i = 0; i < QUANTUM_RAMP_SENSORS.length; i++) {
          const s = QUANTUM_RAMP_SENSORS[i];
          if (Phaser.Math.Distance.Between(pos.x, pos.y, s.x, s.y) < 30) {
            const key = `qr_${b.id}_${i}`;
            if (!this.sensorCooldowns.has(key)) {
              this.sensorCooldowns.set(key, 0.55);
              this.leftRampFlash[i] = 1;
              if (i === 0) {
                this.quantumRampLevel = Math.min(5, this.quantumRampLevel + 1);
                const lbl = this.quantumRampLevel >= 5 ? "MAX LV" : `LEVEL ${this.quantumRampLevel}`;
                this.leftRampLevelText.setText(lbl);
                this.addScore(120_000_000 * this.quantumRampLevel);
                this.chargeCollapseWell(20);
                this.audio.rampLevelUp(this.quantumRampLevel);
                this.emitSparks(s.x, s.y, COLORS.cyanBright, 14);
                this.setTicker(`>> QUANTUM RAMP ${lbl}! <<`, 1.8);
              } else {
                this.addScore(25_000_000);
              }
            }
          }
        }

        // Right S-Curved SUPERPOSITION LOOP sensors
        for (let i = 0; i < SUPERPOSITION_LOOP_SENSORS.length; i++) {
          const s = SUPERPOSITION_LOOP_SENSORS[i];
          if (Phaser.Math.Distance.Between(pos.x, pos.y, s.x, s.y) < 30) {
            const key = `sl_${b.id}_${i}`;
            if (!this.sensorCooldowns.has(key)) {
              this.sensorCooldowns.set(key, 0.55);
              this.rightLoopFlash[i] = 1;
              if (i === 0) {
                this.superpositionLoopLevel = Math.min(5, this.superpositionLoopLevel + 1);
                const lbl =
                  this.superpositionLoopLevel >= 5 ? "MAX LV" : `LEVEL ${this.superpositionLoopLevel}`;
                this.rightLoopLevelText.setText(lbl);
                this.addScore(120_000_000 * this.superpositionLoopLevel);
                this.chargeCollapseWell(20);
                this.audio.rampLevelUp(this.superpositionLoopLevel);
                this.emitSparks(s.x, s.y, COLORS.goldBright, 14);
                this.setTicker(`>> SUPERPOSITION LOOP ${lbl}! <<`, 1.8);
              } else {
                this.addScore(25_000_000);
              }
            }
          }
        }

        // Center ENTANGLED GATE sensor
        if (
          Phaser.Math.Distance.Between(pos.x, pos.y, ENTANGLED_GATE_POS.x, ENTANGLED_GATE_POS.y) <
          ENTANGLED_GATE_POS.radius
        ) {
          const key = `eg_${b.id}`;
          if (!this.sensorCooldowns.has(key)) {
            this.sensorCooldowns.set(key, 1.4);
            this.activateEntanglement();
          }
        }

        // Lower-left PHASE SHIFT RAMP sensor
        if (
          Phaser.Math.Distance.Between(pos.x, pos.y, PHASE_SHIFT_POS.x, PHASE_SHIFT_POS.y) <
          PHASE_SHIFT_POS.radius
        ) {
          const key = `ps_${b.id}`;
          if (!this.sensorCooldowns.has(key)) {
            this.sensorCooldowns.set(key, 1.2);
            this.phaseShiftFlash = 1;
            this.addScore(90_000_000);
            this.audio.phaseShift();
            this.emitSparks(PHASE_SHIFT_POS.x, PHASE_SHIFT_POS.y, COLORS.goldBright, 12);
            this.setTicker(">> PHASE SHIFT BOOST! +90M <<", 1.5);
          }
        }

        // Lower-center COLLAPSE WELL sensor
        if (
          b.collapseCooldown <= 0 &&
          Phaser.Math.Distance.Between(pos.x, pos.y, COLLAPSE_WELL_POS.x, COLLAPSE_WELL_POS.y) <
            COLLAPSE_WELL_POS.radius * 0.72
        ) {
          b.collapseHoldTimer = 0.36;
          this.addScore(100_000_000);
          this.chargeCollapseWell(25);
        }

        // Smart anti-stuck safeguard (skips flipper cradle & magnetic hold)
        const speed = Math.hypot(b.body.velocity.x, b.body.velocity.y);
        const anchorDisp = Math.hypot(pos.x - b.anchorX, pos.y - b.anchorY);
        if (anchorDisp > 8) {
          b.anchorX = pos.x;
          b.anchorY = pos.y;
          b.stuckTimer = 0;
        } else {
          b.stuckTimer += dtSec;
        }
        const slow = speed < 0.35;
        const cradleZone = pos.y > 735 && pos.y < 830 && pos.x > 120 && pos.x < 372;
        if (!cradleZone && (b.stuckTimer > 0.75 || (slow && b.stuckTimer > 0.6))) {
          b.stuckTimer = 0;
          b.anchorX = pos.x;
          b.anchorY = pos.y;
          const towardCenter = pos.x < PLAYFIELD.centerX ? 1 : -1;
          this.matter.body.setVelocity(b.body, { x: towardCenter * 4.2, y: 3.4 });
        }
      }

      // Sync sprite & glowing trail
      b.sprite.setPosition(pos.x, pos.y);
      b.trail.push({ x: pos.x, y: pos.y });
      if (b.trail.length > 10) b.trail.shift();

      b.trailGfx.clear();
      const trailColor = b.isGold ? COLORS.goldBright : COLORS.cyanBright;
      for (let i = 1; i < b.trail.length; i++) {
        const p0 = b.trail[i - 1];
        const p1 = b.trail[i];
        const frac = i / b.trail.length;
        b.trailGfx.lineStyle(frac * 6.5, trailColor, frac * 0.45);
        b.trailGfx.lineBetween(p0.x, p0.y, p1.x, p1.y);
      }

      // Drain check
      if (pos.y > PLAYFIELD.drainY && pos.x < PLAYFIELD.dividerX) {
        drainedIds.push(b.id);
      }
    }

    for (const id of drainedIds) {
      this.handleBallDrained(id);
    }
  }

  private handleBallDrained(ballId: number): void {
    const idx = this.balls.findIndex((b) => b.id === ballId);
    if (idx === -1) return;
    const [removed] = this.balls.splice(idx, 1);
    this.matter.world.remove(removed.body);
    removed.sprite.destroy();
    removed.trailGfx.destroy();

    if (this.phase !== "playing") return;

    // Multiball still has balls in play
    if (this.balls.length > 0) return;

    // Ball Save active
    if (this.ballSaveRemaining > 0) {
      this.audio.ballSave();
      const saved = this.spawnBall(PLAYFIELD.shooterCenterX, PLAYFIELD.shooterRestY, false, false);
      this.matter.body.setVelocity(saved.body, { x: -0.25, y: -23.5 });
      this.setTicker(">> QUANTUM BALL SAVED! <<", 2.0);
      return;
    }

    this.audio.drain();
    if (this.ballNumber < this.maxBalls) {
      this.ballNumber++;
      this.multiplier = 1;
      this.entanglementTimer = 0;
      this.collapseModeTimer = 0;
      this.quantumState = "SUPERPOSITION";
      this.ballSaveRemaining = 15;
      this.spawnBallInShooter();
      this.setTicker(`>> BALL ${this.ballNumber} READY · HOLD CENTER TO LAUNCH <<`, 2.2);
      this.updateHUD();
    } else {
      this.phase = "gameover";
      this.gameOverScoreText.setText(`SCORE: ${this.score.toLocaleString()}`);
      this.gameOverBestText.setText(`BEST: ${this.highScore.toLocaleString()}`);
      this.gameOverContainer.setVisible(true);
      this.updateHUD();
    }
  }

  private renderBackglassAnimations(): void {
    const g = this.backglassGfx;
    g.clear();
    const t = this.animTime;

    // 1. Left AR Display Animated Orbital Atom at (57, 62)
    const ax = 57;
    const ay = 73;
    const orbits = [0, Math.PI / 3, -Math.PI / 3];
    for (let o = 0; o < orbits.length; o++) {
      const tilt = orbits[o];
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const rx = 24;
      const ry = 9.5;
      g.lineStyle(1.4, COLORS.cyanBright, 0.72);
      g.beginPath();
      for (let s = 0; s <= 28; s++) {
        const a = (s / 28) * Math.PI * 2;
        const lx = Math.cos(a) * rx;
        const ly = Math.sin(a) * ry;
        const px = ax + lx * cosT - ly * sinT;
        const py = ay + lx * sinT + ly * cosT;
        if (s === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      }
      g.strokePath();

      // Orbiting electron
      const ea = t * (2.4 + o * 0.5) + o * 2.1;
      const ex = ax + Math.cos(ea) * rx * cosT - Math.sin(ea) * ry * sinT;
      const ey = ay + Math.cos(ea) * rx * sinT + Math.sin(ea) * ry * cosT;
      g.fillStyle(COLORS.white, 0.95);
      g.fillCircle(ex, ey, 2.3);
    }
    g.fillStyle(COLORS.cyanBright, 0.95);
    g.fillCircle(ax, ay, 4.2 + Math.sin(t * 4) * 0.6);

    // 2. Right Rotating Golden Wireframe Quantum Sphere at (469, 82, r=30)
    const sx = 469;
    const sy = 82;
    const sr = 29;
    const sphereColor = this.quantumState === "COLLAPSED" ? COLORS.goldBright : COLORS.gold;
    g.lineStyle(1.2, sphereColor, 0.85);
    g.strokeCircle(sx, sy, sr);

    // Rotating meridian ellipses
    for (let m = 0; m < 4; m++) {
      const ang = t * 0.75 + (m * Math.PI) / 4;
      const rx = Math.abs(Math.cos(ang)) * sr;
      g.lineStyle(1, sphereColor, 0.45 + 0.35 * Math.abs(Math.sin(ang)));
      g.strokeEllipse(sx, sy, rx * 2, sr * 2);
    }
    // Latitude rings
    for (const lat of [-0.55, 0, 0.55]) {
      const ry = lat * sr;
      const rw = Math.sqrt(1 - lat * lat) * sr * 2;
      g.lineStyle(1, COLORS.goldBright, lat === 0 ? 0.65 : 0.38);
      g.strokeEllipse(sx, sy + ry, rw, rw * 0.24);
    }
    // Glowing quantum nodes on sphere
    for (let k = 0; k < 6; k++) {
      const ka = t * 1.1 + k * 1.05;
      const nx = sx + Math.cos(ka) * sr * 0.76;
      const ny = sy + Math.sin(ka * 1.3) * sr * 0.68;
      g.fillStyle(k % 2 === 0 ? COLORS.goldBright : COLORS.cyanBright, 0.9);
      g.fillCircle(nx, ny, 2);
    }

    // 3. Sub-panel 1: Live Quantum Waveform Oscilloscope (x: 152..320, y: 147)
    const waveColor =
      this.quantumState === "COLLAPSED" ? COLORS.goldBright : COLORS.cyanBright;
    const amp =
      this.quantumState === "COLLAPSED" ? 13 : this.quantumState === "ENTANGLED" ? 11 : 8;
    g.lineStyle(1.6, waveColor, 0.92);
    g.beginPath();
    for (let i = 0; i <= 42; i++) {
      const frac = i / 42;
      const x = 152 + frac * 168;
      const env = Math.sin(frac * Math.PI);
      const y =
        147 +
        Math.sin(frac * 22 - t * 8.5) * Math.cos(frac * 7 + t * 2.2) * amp * env;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();

    // 4. Sub-panel 2: Entanglement Active Node Graph (x: 422..516, y: 134..160)
    const graphNodes = [
      { x: 424, y: 156 },
      { x: 446, y: 144 },
      { x: 468, y: 154 },
      { x: 490, y: 138 },
      { x: 512, y: 149 }
    ];
    const entActive = this.entanglementTimer > 0 || this.collapseModeTimer > 0;
    g.lineStyle(1.4, entActive ? COLORS.goldBright : COLORS.cyanBright, entActive ? 0.95 : 0.65);
    for (let i = 0; i < graphNodes.length - 1; i++) {
      g.lineBetween(graphNodes[i].x, graphNodes[i].y, graphNodes[i + 1].x, graphNodes[i + 1].y);
    }
    for (let i = 0; i < graphNodes.length; i++) {
      const pulse = 2.6 + Math.sin(t * 5 + i * 1.1) * 0.9;
      g.fillStyle(entActive ? COLORS.goldBright : COLORS.cyanBright, 0.95);
      g.fillCircle(graphNodes[i].x, graphNodes[i].y, pulse);
    }
  }

  private renderDynamicElements(): void {
    const g = this.dynamicGfx;
    g.clear();
    const t = this.animTime;

    // 1. Twinkling cosmic starfield
    for (const s of this.stars) {
      const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      g.fillStyle(s.gold ? COLORS.goldBright : COLORS.cyanSoft, alpha);
      g.fillCircle(s.x, s.y, s.r);
    }

    // 2. Animated cyan energy rings along Left Quantum Ramp & Right Superposition Loop
    for (let i = 0; i < QUANTUM_RAMP_SENSORS.length; i++) {
      const s = QUANTUM_RAMP_SENSORS[i];
      const pulse = 0.35 + 0.35 * Math.sin(t * 5 - i * 1.1) + this.leftRampFlash[i] * 0.6;
      g.lineStyle(2.2, COLORS.cyanBright, Math.min(1, pulse));
      g.strokeCircle(s.x, s.y, 13 + this.leftRampFlash[i] * 5);
    }
    for (let i = 0; i < SUPERPOSITION_LOOP_SENSORS.length; i++) {
      const s = SUPERPOSITION_LOOP_SENSORS[i];
      const pulse = 0.35 + 0.35 * Math.sin(t * 5 - i * 1.1) + this.rightLoopFlash[i] * 0.6;
      g.lineStyle(2.2, COLORS.cyanBright, Math.min(1, pulse));
      g.strokeCircle(s.x, s.y, 13 + this.rightLoopFlash[i] * 5);
    }

    // 3. Entangled Gate (Center) + live quantum link beams when entangled
    const eg = ENTANGLED_GATE_POS;
    const egGlow = this.entanglementTimer > 0 ? 1 : 0.65;
    g.lineStyle(3, COLORS.cyanBright, 0.35 + this.entanglementFlash * 0.6);
    g.strokeCircle(eg.x, eg.y, eg.radius + 3 + Math.sin(t * 4) * 2);
    g.lineStyle(2.2, COLORS.gold, 0.85 * egGlow);
    g.strokeCircle(eg.x, eg.y, eg.radius * 0.68);
    g.fillStyle(COLORS.cyanBright, 0.28 + this.entanglementFlash * 0.5);
    g.fillCircle(eg.x, eg.y, eg.radius * 0.42);
    g.fillStyle(COLORS.white, 0.9);
    g.fillCircle(eg.x, eg.y, 5);

    if (this.entanglementTimer > 0) {
      g.lineStyle(2, COLORS.cyanBright, 0.5 + 0.3 * Math.sin(t * 10));
      g.lineBetween(eg.x, eg.y, QUANTUM_RAMP_SENSORS[1].x, QUANTUM_RAMP_SENSORS[1].y);
      g.lineBetween(eg.x, eg.y, SUPERPOSITION_LOOP_SENSORS[1].x, SUPERPOSITION_LOOP_SENSORS[1].y);
    }

    // 4. Phase Shift Ramp Glow (Lower Left)
    const ps = PHASE_SHIFT_POS;
    g.lineStyle(2, COLORS.goldBright, 0.45 + this.phaseShiftFlash * 0.55);
    g.strokeCircle(ps.x, ps.y - 16, 14 + this.phaseShiftFlash * 5);
    g.fillStyle(COLORS.cyanBright, 0.3 + this.phaseShiftFlash * 0.5);
    g.fillCircle(ps.x, ps.y - 16, 6);

    // 5. Collapse Well (Lower Center Concentric Quantum Ring)
    const cw = COLLAPSE_WELL_POS;
    const isMultiball = this.collapseModeTimer > 0;
    const ringCol = isMultiball ? COLORS.goldBright : COLORS.cyanBright;

    g.fillStyle(0x061020, 0.72);
    g.fillCircle(cw.x, cw.y, cw.radius);
    g.lineStyle(2.5, COLORS.goldDeep, 0.9);
    g.strokeCircle(cw.x, cw.y, cw.radius);
    g.lineStyle(2, ringCol, 0.55 + this.collapseFlash * 0.45);
    g.strokeCircle(cw.x, cw.y, cw.radius - 7);
    g.lineStyle(2, COLORS.goldBright, 0.75);
    g.strokeCircle(cw.x, cw.y, cw.radius - 15);
    g.fillStyle(ringCol, 0.4 + 0.25 * Math.sin(t * 5));
    g.fillCircle(cw.x, cw.y, 12 + Math.sin(t * 4) * 1.5);
    g.fillStyle(COLORS.white, 0.95);
    g.fillCircle(cw.x, cw.y, 5);

    // Charge arc around Collapse Well
    const chargeFrac = isMultiball ? 1 : this.collapseCharge / 100;
    if (chargeFrac > 0) {
      g.lineStyle(4.5, isMultiball ? COLORS.goldBright : COLORS.cyanBright, 0.95);
      g.beginPath();
      g.arc(cw.x, cw.y, cw.radius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * chargeFrac, false);
      g.strokePath();
    }

    // 6. 3 Golden Quantum Orbs (Pop Bumpers)
    for (const b of this.bumpers) {
      const r = b.def.radius + b.flash * 4;
      g.fillStyle(b.def.color, 0.22 + b.flash * 0.45);
      g.fillCircle(b.def.x, b.def.y, r + 9);
      g.fillStyle(0x1b1507, 0.95);
      g.fillCircle(b.def.x, b.def.y, r);
      g.lineStyle(3.2, b.flash > 0.2 ? COLORS.white : b.def.color, 0.98);
      g.strokeCircle(b.def.x, b.def.y, r);
      g.fillStyle(b.def.color, 0.85);
      g.fillCircle(b.def.x, b.def.y, r * 0.56);
      g.fillStyle(COLORS.white, 0.92);
      g.fillCircle(b.def.x - 4, b.def.y - 4, 3.8);
    }

    // 7. 10 Quantum Targets
    for (const tg of this.targets) {
      const rad = Phaser.Math.DegToRad(tg.def.angle);
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const hw = tg.def.width / 2;
      const x1 = tg.def.x - cos * hw;
      const y1 = tg.def.y - sin * hw;
      const x2 = tg.def.x + cos * hw;
      const y2 = tg.def.y + sin * hw;
      const col = tg.flash > 0.15 ? COLORS.white : tg.lit ? COLORS.goldBright : tg.def.color;
      g.lineStyle(tg.lit ? 6.5 : 4.5, col, tg.lit ? 0.98 : 0.72);
      g.lineBetween(x1, y1, x2, y2);
    }

    // 8. Gold & Cyan Slingshots
    const drawSling = (
      x1: number, y1: number,
      x2: number, y2: number,
      x3: number, y3: number,
      flash: number
    ) => {
      g.fillStyle(0x0c1324, 0.92);
      g.fillTriangle(x1, y1, x2, y2, x3, y3);
      g.lineStyle(2.5, COLORS.gold, 0.92);
      g.strokeTriangle(x1, y1, x2, y2, x3, y3);
      // Active glowing cyan face
      g.lineStyle(4.5, flash > 0.15 ? COLORS.white : COLORS.cyanBright, 0.95);
      g.lineBetween(x1, y1, x3, y3);
    };
    drawSling(110, 622, 110, 696, 158, 722, this.leftSlingFlash);
    drawSling(382, 622, 382, 696, 334, 722, this.rightSlingFlash);

    // 9. Plunger Spring in Shooter Lane
    const plungerTopY = 824 + this.plungerCharge * 22;
    g.lineStyle(3, COLORS.gold, 0.92);
    for (let i = 0; i < 5; i++) {
      const sy = plungerTopY + i * ((846 - plungerTopY) / 5);
      g.lineBetween(PLAYFIELD.shooterCenterX - 9, sy, PLAYFIELD.shooterCenterX + 9, sy + 2);
    }
    g.fillStyle(this.plungerCharging ? COLORS.cyanBright : COLORS.goldBright, 0.98);
    g.fillRoundedRect(PLAYFIELD.shooterCenterX - 11, plungerTopY - 5, 22, 7, 3);

    // 10. Metallic Gold & Cyan Flippers
    this.drawFlipper(this.leftFlipper);
    this.drawFlipper(this.rightFlipper);
  }

  private drawFlipper(fl: FlipperState): void {
    const g = this.dynamicGfx;
    const tipX = fl.pivotX + Math.cos(fl.currentRad) * fl.length;
    const tipY = fl.pivotY + Math.sin(fl.currentRad) * fl.length;

    // Outer cyan energy aura when pressed
    if (fl.pressed) {
      g.lineStyle(fl.thickness + 6, COLORS.cyanBright, 0.35);
      g.lineBetween(fl.pivotX, fl.pivotY, tipX, tipY);
    }
    // Metallic gold body
    g.lineStyle(fl.thickness, COLORS.goldDeep, 1);
    g.lineBetween(fl.pivotX, fl.pivotY, tipX, tipY);
    g.lineStyle(fl.thickness - 4, COLORS.goldBright, 1);
    g.lineBetween(fl.pivotX, fl.pivotY, tipX, tipY);
    // Cyan glowing center strip
    g.lineStyle(2.5, COLORS.cyanBright, 0.95);
    g.lineBetween(fl.pivotX, fl.pivotY, tipX, tipY);

    // Pivot bolt
    g.fillStyle(COLORS.goldBright, 1);
    g.fillCircle(fl.pivotX, fl.pivotY, fl.thickness * 0.56);
    g.fillStyle(0x050811, 1);
    g.fillCircle(fl.pivotX, fl.pivotY, 3.2);
  }

  private renderApronWaveform(): void {
    const g = this.apronWaveGfx;
    g.clear();
    const t = this.animTime;
    g.lineStyle(1.4, COLORS.cyanBright, 0.25);
    g.beginPath();
    for (let i = 0; i <= 54; i++) {
      const frac = i / 54;
      const x = 18 + frac * (GAME_WIDTH - 36);
      const env = Math.sin(frac * Math.PI);
      const y = 913 + Math.sin(frac * 28 - t * 6) * 14 * env;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();
  }

  private updateHUD(): void {
    this.hudScoreText.setText(String(this.score).padStart(9, "0").replace(/\B(?=(\d{3})+(?!\d))/g, ","));
    this.hudBestText.setText(`BEST ${this.highScore.toLocaleString()}`);
    this.hudBallText.setText(`BALL ${this.ballNumber}/${this.maxBalls}`);
    this.hudMultText.setText(`MULT x${this.multiplier}`);

    this.hudStateText.setText(this.quantumState);
    if (this.quantumState === "COLLAPSED") {
      this.hudStateText.setColor("#fde68a");
    } else if (this.quantumState === "ENTANGLED") {
      this.hudStateText.setColor("#00f0ff");
    } else {
      this.hudStateText.setColor("#7dd3fc");
    }

    if (this.hasBallInShooter()) {
      this.hudLaunchBtnText.setText("HOLD TO LAUNCH");
    } else {
      this.hudLaunchBtnText.setText("TAP TO NUDGE");
    }
  }

  private layoutCamera(): void {
    const cam = this.cameras.main;
    const zoom = Math.min(this.scale.width / GAME_WIDTH, this.scale.height / GAME_HEIGHT);
    cam.setZoom(zoom);
    cam.centerOn(GAME_WIDTH / 2, GAME_HEIGHT / 2);
  }

  private isFullscreen(): boolean {
    const d = document as Document & { webkitFullscreenElement?: Element | null };
    return Boolean(document.fullscreenElement || d.webkitFullscreenElement);
  }

  private enterFullscreen(): void {
    if (this.isFullscreen()) return;
    try {
      const el = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
        mozRequestFullScreen?: () => Promise<void> | void;
        msRequestFullscreen?: () => Promise<void> | void;
      };
      const req =
        el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
      if (req) {
        const res = req.call(el) as Promise<void> | void;
        if (res && typeof (res as Promise<void>).catch === "function") {
          (res as Promise<void>).catch(() => undefined);
        }
      }
    } catch {
      // Fullscreen optional in restricted WebViews
    }
  }

  private exitFullscreen(): void {
    try {
      const d = document as Document & {
        webkitExitFullscreen?: () => Promise<void> | void;
        mozCancelFullScreen?: () => Promise<void> | void;
        msExitFullscreen?: () => Promise<void> | void;
      };
      const exit =
        document.exitFullscreen || d.webkitExitFullscreen || d.mozCancelFullScreen || d.msExitFullscreen;
      if (exit && this.isFullscreen()) {
        const res = exit.call(document) as Promise<void> | void;
        if (res && typeof (res as Promise<void>).catch === "function") {
          (res as Promise<void>).catch(() => undefined);
        }
      }
    } catch {
      // ignore
    }
  }

  private toggleFullscreen(): void {
    if (this.isFullscreen()) this.exitFullscreen();
    else this.enterFullscreen();
  }

  private refreshFullscreenButton(): void {
    if (!this.fullscreenBtnText) return;
    this.fullscreenBtnText.setColor(this.isFullscreen() ? "#00f0ff" : "#fde68a");
    this.time.delayedCall(120, () => this.layoutCamera());
  }

  private exposeDebugHook(): void {
    const win = window as unknown as {
      __QUANTUM_DEBUG__: () => unknown;
      __QUANTUM_DROP_BALL__: (x: number, y: number, vx?: number, vy?: number) => void;
      __QUANTUM_START__: () => void;
    };

    win.__QUANTUM_START__ = () => {
      this.startNewGame();
    };

    win.__QUANTUM_DROP_BALL__ = (x: number, y: number, vx = 0, vy = 0.5) => {
      this.clearAllBalls();
      const b = this.spawnBall(x, y, true, false);
      this.matter.body.setVelocity(b.body, { x: vx, y: vy });
    };

    win.__QUANTUM_DEBUG__ = () => ({
      phase: this.phase,
      score: this.score,
      highScore: this.highScore,
      ballNumber: this.ballNumber,
      multiplier: this.multiplier,
      quantumState: this.quantumState,
      quantumRampLevel: this.quantumRampLevel,
      superpositionLoopLevel: this.superpositionLoopLevel,
      collapseCharge: this.collapseCharge,
      ballSaveRemaining: Number(this.ballSaveRemaining.toFixed(1)),
      plungerCharge: Number(this.plungerCharge.toFixed(2)),
      leftFlipperPressed: this.leftFlipper.pressed,
      rightFlipperPressed: this.rightFlipper.pressed,
      balls: this.balls.map((b) => ({
        id: b.id,
        x: Math.round(b.body.position.x),
        y: Math.round(b.body.position.y),
        vx: Number(b.body.velocity.x.toFixed(2)),
        vy: Number(b.body.velocity.y.toFixed(2)),
        inPlay: b.inPlay
      }))
    });
  }
}
