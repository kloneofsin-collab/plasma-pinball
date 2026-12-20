import Phaser from "phaser";
import { PlasmaAudio } from "./audio";
import {
  BALL_RADIUS,
  CASCADE_NODES,
  CAT_BALL,
  CAT_BUMPER,
  CAT_FLIPPER,
  CAT_ONEWAY_GATE,
  CAT_TARGET,
  CAT_WALL,
  COLORS,
  FLIPPERS,
  GAME_HEIGHT,
  GAME_WIDTH,
  HYPER_LOOP_RINGS,
  ION_STRIKE_POS,
  MAX_BALL_SPEED,
  PLASMA_CORE_POS,
  PLASMA_TARGETS,
  PLAYFIELD,
  POP_BUMPERS,
  QUANTUM_BOOST_POS,
  WORMHOLE_POS
} from "./tableConfig";
import { createPlasmaTextures } from "./textures";
import { returnToHub } from "../../TableSelectScene";

type GamePhase = "title" | "playing" | "gameover";

interface PinballEntity {
  id: number;
  body: MatterJS.BodyType;
  sprite: Phaser.GameObjects.Image;
  inPlay: boolean;
  stuckTimer: number;
  anchorX: number;
  anchorY: number;
  wormholeTimer: number;
  wormholeCooldown: number;
  trailGfx: Phaser.GameObjects.Graphics;
  trail: { x: number; y: number }[];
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

interface BumperRuntime {
  def: (typeof POP_BUMPERS)[number];
  body: MatterJS.BodyType;
  flash: number;
}

interface TargetRuntime {
  def: (typeof PLASMA_TARGETS)[number];
  body: MatterJS.BodyType;
  lit: boolean;
  flash: number;
}

const HIGH_SCORE_KEY = "plasma_pinball_grand_champion_v1";

export class PlasmaPinballScene extends Phaser.Scene {
  private audio = new PlasmaAudio();
  private phase: GamePhase = "title";

  private score = 0;
  private highScore = 987_654_320;
  private ballNumber = 1;
  private maxBalls = 3;
  private multiplier = 1;
  private energyLevel = 3; // 0..10
  private coreCharge = 0; // 0..100
  private targetsHitCount = 0;
  private ballSaveRemaining = 0;

  private balls: PinballEntity[] = [];
  private nextBallId = 1;
  private leftFlipper!: FlipperState;
  private rightFlipper!: FlipperState;
  private bumpers: BumperRuntime[] = [];
  private targets: TargetRuntime[] = [];

  private plungerCharging = false;
  private plungerCharge = 0; // 0..1
  private nudgeCooldown = 0;
  private sensorCooldowns = new Map<string, number>();

  // Visual state
  private reactorAngle = 0;
  private reactorFlare = 0;
  private wormholeAngle = 0;
  private corePulse = 0;
  private leftSlingFlash = 0;
  private rightSlingFlash = 0;
  private hyperLoopFlash = [0, 0, 0, 0, 0];
  private cascadeFlash = [0, 0, 0];
  private quantumBoostFlash = 0;
  private ionStrikeFlash = 0;
  private tickerText = ">> QUANTUM REACTOR ONLINE <<";
  private tickerTimer = 0;

  // Dynamic Graphics & HUD Texts
  private dynamicGfx!: Phaser.GameObjects.Graphics;
  private flipperGfx!: Phaser.GameObjects.Graphics;
  private hudScoreText!: Phaser.GameObjects.Text;
  private hudBestText!: Phaser.GameObjects.Text;
  private hudBallText!: Phaser.GameObjects.Text;
  private hudMultText!: Phaser.GameObjects.Text;
  private hudTickerText!: Phaser.GameObjects.Text;
  private hudTargetsText!: Phaser.GameObjects.Text;
  private hudCoreStatusText!: Phaser.GameObjects.Text;
  private hudBallSaveText!: Phaser.GameObjects.Text;
  private hudLaunchBtnText!: Phaser.GameObjects.Text;
  private muteBtnText!: Phaser.GameObjects.Text;
  private sparkEmitter!: Phaser.GameObjects.Particles.ParticleEmitter;

  // Overlays
  private titleOverlay!: Phaser.GameObjects.Container;
  private gameOverOverlay!: Phaser.GameObjects.Container;
  private gameOverScoreText!: Phaser.GameObjects.Text;
  private gameOverBestText!: Phaser.GameObjects.Text;

  // Input tracking (multi-touch + keyboard)
  private leftPointerIds = new Set<number>();
  private rightPointerIds = new Set<number>();
  private launchPointerIds = new Set<number>();
  private keyLeft = false;
  private keyRight = false;
  private keyLaunch = false;
  private fullscreenBtnText!: Phaser.GameObjects.Text;
  private fullscreenRequestedOnce = false;
  private onCollisionStartBound: ((event: Phaser.Physics.Matter.Events.CollisionStartEvent) => void) | null = null;

  constructor() {
    super("PlasmaPinballScene");
  }

  private readonly onFullscreenChange = (): void => this.refreshFullscreenButton();
  private cleanedUp = false;

  private resetInternalState(): void {
    this.phase = "title";
    this.score = 0;
    this.ballNumber = 1;
    this.multiplier = 1;
    this.energyLevel = 3;
    this.coreCharge = 0;
    this.targetsHitCount = 0;
    this.ballSaveRemaining = 0;
    this.balls = [];
    this.nextBallId = 1;
    this.bumpers = [];
    this.targets = [];
    this.plungerCharging = false;
    this.plungerCharge = 0;
    this.nudgeCooldown = 0;
    this.sensorCooldowns.clear();
    this.reactorAngle = 0;
    this.reactorFlare = 0;
    this.wormholeAngle = 0;
    this.corePulse = 0;
    this.leftSlingFlash = 0;
    this.rightSlingFlash = 0;
    this.hyperLoopFlash = [0, 0, 0, 0, 0];
    this.cascadeFlash = [0, 0, 0];
    this.quantumBoostFlash = 0;
    this.ionStrikeFlash = 0;
    this.tickerText = ">> QUANTUM REACTOR ONLINE <<";
    this.tickerTimer = 0;
    this.leftPointerIds.clear();
    this.rightPointerIds.clear();
    this.launchPointerIds.clear();
    this.keyLeft = false;
    this.keyRight = false;
    this.keyLaunch = false;
    this.cleanedUp = false;
  }

  private handleShutdown(): void {
    if (this.cleanedUp) return;
    this.cleanedUp = true;
    this.scale.off("resize", this.layoutCamera, this);
    document.removeEventListener("fullscreenchange", this.onFullscreenChange);
    document.removeEventListener("webkitfullscreenchange", this.onFullscreenChange);
    if (this.onCollisionStartBound) this.matter.world?.off("collisionstart", this.onCollisionStartBound);
    this.input.keyboard?.removeAllListeners();
    this.input.removeAllListeners();
    this.tweens.killAll();
    this.time.removeAllEvents();
    this.balls = [];
  }

  public create(): void {
    this.resetInternalState();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.handleShutdown, this);
    this.events.once(Phaser.Scenes.Events.DESTROY, this.handleShutdown, this);
    createPlasmaTextures(this);
    this.loadHighScore();
    this.input.addPointer(3);

    this.layoutCamera();
    this.scale.on("resize", this.layoutCamera, this);

    this.drawCabinetBackground();
    this.buildTablePhysics();
    this.buildDynamicVisuals();
    this.buildBackglassHUD();
    this.buildApronHUD();
    this.buildOverlays();
    this.setupInputs();
    this.setupCollisions();

    // Spawn initial ball resting in shooter lane for visual appeal
    this.spawnBallInShooter();
    this.updateHUD();
    this.exposeDebugHook();
  }

  private loadHighScore(): void {
    try {
      const saved = window.localStorage.getItem(HIGH_SCORE_KEY);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed) && parsed > 0) {
          this.highScore = parsed;
        }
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

  private drawCabinetBackground(): void {
    // Tiled dark carbon fiber base
    this.add.tileSprite(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, "carbon-tile").setDepth(0);
    // Extended carbon-fiber + neon framing that fills any extra viewport area around the cabinet
    this.add
      .tileSprite(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH + 4000, GAME_HEIGHT + 4000, "carbon-tile")
      .setDepth(-2);
    const frame = this.add.graphics().setDepth(-1);
    frame.lineStyle(3, COLORS.purple, 0.35);
    frame.strokeRoundedRect(-10, -10, GAME_WIDTH + 20, GAME_HEIGHT + 20, 14);
    frame.lineStyle(2, COLORS.cyan, 0.18);
    frame.strokeRoundedRect(-22, -22, GAME_WIDTH + 44, GAME_HEIGHT + 44, 18);

    const g = this.add.graphics().setDepth(1);

    // Outer metallic cabinet rails
    g.fillStyle(0x0c101d, 1);
    g.fillRect(0, 0, 14, GAME_HEIGHT);
    g.fillRect(GAME_WIDTH - 14, 0, 14, GAME_HEIGHT);
    g.lineStyle(2, 0x334155, 0.7);
    g.strokeRect(1, 1, GAME_WIDTH - 2, GAME_HEIGHT - 2);

    // Backglass container (0..172)
    g.fillStyle(0x060711, 0.96);
    g.fillRoundedRect(12, 8, GAME_WIDTH - 24, 162, 10);
    g.lineStyle(2, COLORS.purple, 0.9);
    g.strokeRoundedRect(12, 8, GAME_WIDTH - 24, 162, 10);
    g.lineStyle(1, COLORS.cyan, 0.55);
    g.strokeRoundedRect(16, 12, GAME_WIDTH - 32, 154, 8);

    // Backglass subtle vertical matrix plasma beams
    for (let i = 0; i < 18; i++) {
      const bx = 26 + i * 28;
      const alpha = i % 3 === 0 ? 0.14 : 0.06;
      g.fillStyle(i % 2 === 0 ? COLORS.purple : COLORS.cyan, alpha);
      g.fillRect(bx, 18, 2, 130);
    }

    // Backglass Left & Right HUD frames
    g.fillStyle(0x0c0f22, 0.9);
    g.fillRoundedRect(24, 72, 144, 74, 8);
    g.lineStyle(1.5, COLORS.purpleBright, 0.75);
    g.strokeRoundedRect(24, 72, 144, 74, 8);

    g.fillStyle(0x0c0f22, 0.9);
    g.fillRoundedRect(372, 72, 144, 74, 8);
    g.lineStyle(1.5, COLORS.cyan, 0.75);
    g.strokeRoundedRect(372, 72, 144, 74, 8);

    // Playfield base dark glass
    g.fillStyle(0x060813, 0.82);
    g.fillRect(18, 176, GAME_WIDTH - 36, 684);

    // Glowing decorative plasma conduit lanes on playfield floor
    g.lineStyle(10, COLORS.purpleDeep, 0.22);
    g.beginPath();
    g.moveTo(68, 300);
    g.lineTo(68, 468);
    g.lineTo(148, 550);
    g.lineTo(205, 735);
    g.strokePath();

    g.lineStyle(4, COLORS.cyan, 0.35);
    g.beginPath();
    g.moveTo(68, 300);
    g.lineTo(68, 468);
    g.lineTo(148, 550);
    g.lineTo(205, 735);
    g.strokePath();

    g.lineStyle(10, COLORS.purpleDeep, 0.22);
    g.beginPath();
    g.moveTo(416, 300);
    g.lineTo(416, 448);
    g.lineTo(344, 545);
    g.lineTo(286, 735);
    g.strokePath();

    g.lineStyle(4, COLORS.purpleBright, 0.35);
    g.beginPath();
    g.moveTo(416, 300);
    g.lineTo(416, 448);
    g.lineTo(344, 545);
    g.lineTo(286, 735);
    g.strokePath();

    // Top arch outline
    const archSteps = 32;
    g.lineStyle(6, COLORS.purpleDeep, 0.55);
    g.beginPath();
    for (let i = 0; i <= archSteps; i++) {
      const a = -Math.PI + (Math.PI * i) / archSteps;
      const x = PLAYFIELD.archCenterX + Math.cos(a) * PLAYFIELD.archRx;
      const y = PLAYFIELD.archCenterY + Math.sin(a) * PLAYFIELD.archRy;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();

    g.lineStyle(2, COLORS.cyanBright, 0.85);
    g.beginPath();
    for (let i = 0; i <= archSteps; i++) {
      const a = -Math.PI + (Math.PI * i) / archSteps;
      const x = PLAYFIELD.archCenterX + Math.cos(a) * PLAYFIELD.archRx;
      const y = PLAYFIELD.archCenterY + Math.sin(a) * PLAYFIELD.archRy;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();

    // Outer left & right playfield neon rails
    g.lineStyle(3, COLORS.purpleBright, 0.85);
    g.lineBetween(PLAYFIELD.leftWallX, 304, PLAYFIELD.leftWallX, 742);
    g.lineBetween(PLAYFIELD.leftWallX, 742, 182, 845);
    g.lineBetween(PLAYFIELD.dividerX - 5, 304, PLAYFIELD.dividerX - 5, 742);
    g.lineBetween(PLAYFIELD.dividerX - 5, 742, 310, 845);

    // Shooter lane rails
    g.lineStyle(2.5, COLORS.cyan, 0.8);
    g.lineBetween(PLAYFIELD.dividerX + 5, 304, PLAYFIELD.dividerX + 5, 854);
    g.lineBetween(PLAYFIELD.rightWallX, 304, PLAYFIELD.rightWallX, 854);

    // Hyper Loop inner divider rail
    g.lineStyle(5, COLORS.purple, 0.9);
    g.lineBetween(110, 305, 110, 466);
    g.lineStyle(2, COLORS.white, 0.7);
    g.lineBetween(110, 305, 110, 466);

    // Ion Strike inner divider rail
    g.lineStyle(5, COLORS.cyan, 0.9);
    g.lineBetween(382, 300, 382, 446);
    g.lineStyle(2, COLORS.white, 0.7);
    g.lineBetween(382, 300, 382, 446);

    // Energy Cascade diagonal chute rails
    g.lineStyle(5, COLORS.blue, 0.85);
    g.lineBetween(310, 392, 188, 474);
    g.lineBetween(332, 424, 210, 506);
    g.lineStyle(2, COLORS.cyanBright, 0.9);
    g.lineBetween(310, 392, 188, 474);
    g.lineBetween(332, 424, 210, 506);

    // Inlane guide rails feeding flippers
    g.lineStyle(5, COLORS.cyan, 0.85);
    g.lineBetween(66, 650, 66, 726);
    g.lineBetween(66, 726, 150, 778);
    g.lineBetween(426, 650, 426, 726);
    g.lineBetween(426, 726, 342, 778);

    // Playfield header text
    this.add
      .text(PLAYFIELD.centerX, 181, "PLASMA ENERGY LANES", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#e2e8f0",
        letterSpacing: 2
      })
      .setOrigin(0.5)
      .setDepth(3);

    this.add
      .text(PLAYFIELD.centerX, 192, "RIDE THE ENERGY. CONTROL THE CHAOS.", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "7.5px",
        color: "#94a3b8",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(3);

    // Feature badges matching the Plasma Pinball cabinet
    this.drawPlayfieldBadge(68, 480, "HYPER LOOP", "250M", "#c084fc");
    this.drawPlayfieldBadge(236, 396, "QUANTUM", "BOOST", "#38bdf8");
    this.drawPlayfieldBadge(258, 456, "ENERGY", "CASCADE", "#7dd3fc");
    this.drawPlayfieldBadge(418, 378, "ION STRIKE", "500M", "#e2e8f0");
    this.drawPlayfieldBadge(430, 548, "WORMHOLE", "x2", "#c084fc");
    this.drawPlayfieldBadge(246, 650, "PLASMA", "CORE", "#e9d5ff");
    this.drawPlayfieldBadge(104, 678, "VOLTAGE", "SURGE x3", "#38bdf8");
    this.drawPlayfieldBadge(388, 678, "PHASE", "SHIFT x2", "#c084fc");

    // Targets panel between flippers
    g.fillStyle(0x090d1b, 0.92);
    g.fillRoundedRect(198, 796, 96, 54, 8);
    g.lineStyle(1.5, COLORS.cyan, 0.85);
    g.strokeRoundedRect(198, 796, 96, 54, 8);

    // Bottom Apron background (y: 856..960)
    g.fillStyle(0x080b15, 0.98);
    g.fillRect(10, 856, GAME_WIDTH - 20, 98);
    g.lineStyle(2, COLORS.purple, 0.8);
    g.strokeRoundedRect(12, 858, GAME_WIDTH - 24, 94, 8);

    // Left / Center / Right Apron cards
    g.fillStyle(0x0e1326, 0.92);
    g.fillRoundedRect(20, 866, 162, 78, 8);
    g.lineStyle(1.5, COLORS.cyan, 0.7);
    g.strokeRoundedRect(20, 866, 162, 78, 8);

    g.fillStyle(0x0e1326, 0.92);
    g.fillRoundedRect(190, 866, 160, 78, 8);
    g.lineStyle(1.5, COLORS.purpleBright, 0.85);
    g.strokeRoundedRect(190, 866, 160, 78, 8);

    g.fillStyle(0x0e1326, 0.92);
    g.fillRoundedRect(358, 866, 162, 78, 8);
    g.lineStyle(1.5, COLORS.cyan, 0.7);
    g.strokeRoundedRect(358, 866, 162, 78, 8);
  }

  private drawPlayfieldBadge(x: number, y: number, line1: string, line2: string, color: string): void {
    const bg = this.add.graphics().setDepth(6);
    bg.fillStyle(0x060814, 0.92);
    bg.fillRoundedRect(x - 35, y - 12, 70, 24, 5);
    bg.lineStyle(1, COLORS.purple, 0.5);
    bg.strokeRoundedRect(x - 35, y - 12, 70, 24, 5);

    this.add
      .text(x, y - 5, line1, {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: "#e2e8f0"
      })
      .setOrigin(0.5)
      .setDepth(7);

    this.add
      .text(x, y + 5, line2, {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color
      })
      .setOrigin(0.5)
      .setDepth(7);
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
        collisionFilter: {
          category,
          mask: CAT_BALL
        }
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
      if (i > 0) {
        addSegment(prevX, prevY, x, y, 14, "wall", 0.45);
      }
      prevX = x;
      prevY = y;
    }

    // 2. Outer playfield walls & shooter lane walls
    addSegment(PLAYFIELD.leftWallX - 5, 295, PLAYFIELD.leftWallX - 5, 745, 12, "wall", 0.55);
    addSegment(PLAYFIELD.leftWallX - 2, 742, 182, 845, 12, "wall", 0.45);

    addSegment(PLAYFIELD.dividerX, 295, PLAYFIELD.dividerX, 858, 10, "wall", 0.5);
    addSegment(PLAYFIELD.dividerX - 5, 742, 310, 845, 12, "wall", 0.45);

    addSegment(PLAYFIELD.rightWallX + 5, 295, PLAYFIELD.rightWallX + 5, 860, 12, "wall", 0.45);
    // Shooter lane floor
    addSegment(PLAYFIELD.dividerX, 848, PLAYFIELD.rightWallX + 8, 848, 14, "shooter_floor", 0.25);

    // 3. One-way gate at top of shooter lane (blocks inPlay balls from re-entering)
    addSegment(PLAYFIELD.dividerX, 296, 460, 224, 10, "oneway_gate", 0.5, CAT_ONEWAY_GATE);

    // 4. Hyper Loop inner divider rail
    addSegment(110, 305, 110, 466, 10, "wall", 0.55);
    this.matter.add.circle(110, 305, 6, { isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post" });
    this.matter.add.circle(110, 466, 6, { isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post" });

    // 5. Ion Strike inner divider rail
    addSegment(382, 300, 382, 446, 10, "wall", 0.55);
    this.matter.add.circle(382, 300, 6, { isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post" });
    this.matter.add.circle(382, 446, 6, { isStatic: true, restitution: 0.7, friction: 0, frictionStatic: 0, label: "post" });

    // 6. Energy Cascade diagonal chute rails (open at both ends, 38px internal width)
    addSegment(310, 392, 188, 474, 8, "wall", 0.55);
    addSegment(332, 424, 210, 506, 8, "wall", 0.55);

    // 7. Inlane guide rails feeding flippers smoothly
    addSegment(66, 650, 66, 726, 8, "wall", 0.45);
    addSegment(66, 726, 150, 778, 8, "wall", 0.35);
    addSegment(426, 650, 426, 726, 8, "wall", 0.45);
    // Sloped caps (>= 20 deg) on the flat tops of the vertical inlane rails so a ball
    // can never balance on them; balls roll off outward into the side lanes.
    addSegment(60, 657, 74, 650, 6, "wall", 0.45);
    addSegment(418, 650, 432, 657, 6, "wall", 0.45);
    addSegment(426, 726, 342, 778, 8, "wall", 0.35);

    // NOTE: no posts in the side lanes. The former "outlane saver" posts at (48,656)/(444,656)
    // left only 13-18px gaps (< ball diameter 21px) to the side walls and inlane rails,
    // trapping every ball that rolled down behind the slingshots.

    // 8. Left & Right Slingshots (Voltage Surge x3 / Phase Shift x2)
    // Left slingshot triangle
    addSegment(106, 622, 106, 696, 8, "wall", 0.5);
    addSegment(106, 696, 158, 722, 8, "wall", 0.5);
    addSegment(106, 622, 158, 722, 10, "slingshot_left", 1.15);

    // Right slingshot triangle
    addSegment(386, 622, 386, 696, 8, "wall", 0.5);
    addSegment(386, 696, 334, 722, 8, "wall", 0.5);
    addSegment(386, 622, 334, 722, 10, "slingshot_right", 1.15);

    // 9. Pop Bumpers
    this.bumpers = POP_BUMPERS.map((def) => {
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

    // 10. 14 Plasma Targets
    this.targets = PLASMA_TARGETS.map((def) => {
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

    // 11. Kinematic Flippers
    this.leftFlipper = this.createFlipper("left", FLIPPERS.left);
    this.rightFlipper = this.createFlipper("right", FLIPPERS.right);
  }

  private createFlipper(
    side: "left" | "right",
    cfg: typeof FLIPPERS.left
  ): FlipperState {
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
    this.dynamicGfx = this.add.graphics().setDepth(5);
    this.flipperGfx = this.add.graphics().setDepth(8);

    this.sparkEmitter = this.add.particles(0, 0, "plasma-spark", {
      speed: { min: 60, max: 240 },
      scale: { start: 0.65, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: { min: 180, max: 380 },
      blendMode: "ADD",
      emitting: false
    });
    this.sparkEmitter.setDepth(12);
  }

  private buildBackglassHUD(): void {
    // PLASMA logo with glow shadow
    this.add
      .text(GAME_WIDTH / 2, 31, "PLASMA", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "30px",
        fontStyle: "bold",
        color: "#f8fafc",
        stroke: "#a855f7",
        strokeThickness: 6
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(GAME_WIDTH / 2, 54, "P  I  N  B  A  L  L", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#38bdf8",
        stroke: "#0284c7",
        strokeThickness: 2
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(GAME_WIDTH / 2, 68, "ENERGY. CONTROL. DOMINATE.", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8px",
        color: "#cbd5e1",
        letterSpacing: 2
      })
      .setOrigin(0.5)
      .setDepth(6);

    // Left HUD readout
    this.hudBallText = this.add
      .text(36, 86, "BALL   1 / 3", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f8fafc"
      })
      .setDepth(6);

    this.hudMultText = this.add
      .text(36, 103, "MULT   x1", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setDepth(6);

    this.add
      .text(96, 122, "ENERGY LEVEL", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: "#c084fc",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(6);

    // Right HUD readout
    this.add
      .text(444, 83, "GRAND CHAMPION", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#94a3b8",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.hudScoreText = this.add
      .text(444, 104, "0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#ffffff"
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.hudBestText = this.add
      .text(444, 125, "BEST: 987,654,320", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(444, 137, "PLASMA MASTER", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "7.5px",
        color: "#c084fc",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(6);

    // Ticker bar
    this.hudTickerText = this.add
      .text(GAME_WIDTH / 2, 159, ">> QUANTUM REACTOR ONLINE <<", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#38bdf8",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(6);

    // Mute button top-right of backglass
    const muteZone = this.add
      .rectangle(502, 26, 36, 24, 0x1e1b4b, 0.85)
      .setStrokeStyle(1, COLORS.cyan, 0.7)
      .setDepth(15)
      .setInteractive({ useHandCursor: true });

    this.muteBtnText = this.add
      .text(502, 26, "SFX", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(0.5)
      .setDepth(16);

    // Fullscreen toggle beside the SFX button
    const fsZone = this.add
      .rectangle(458, 26, 40, 24, 0x1e1b4b, 0.85)
      .setStrokeStyle(1, COLORS.purpleBright, 0.8)
      .setDepth(15)
      .setInteractive({ useHandCursor: true });
    this.fullscreenBtnText = this.add
      .text(458, 26, "\u26F6", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#c084fc"
      })
      .setOrigin(0.5)
      .setDepth(16);
    fsZone.on("pointerdown", () => {
      this.audio.unlock();
      this.toggleFullscreen();
    });
    document.addEventListener("fullscreenchange", this.onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", this.onFullscreenChange);

    // TABLES: return to the arcade hub
    const tablesZone = this.add
      .rectangle(62, 26, 76, 24, 0x1e1b4b, 0.9)
      .setStrokeStyle(1, COLORS.purpleBright, 0.9)
      .setDepth(40)
      .setInteractive({ useHandCursor: true });
    this.add
      .text(62, 26, "◀ TABLES", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#e9d5ff"
      })
      .setOrigin(0.5)
      .setDepth(41);
    tablesZone.on("pointerdown", () => returnToHub(this));

    muteZone.on("pointerdown", () => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.muteBtnText.setText(muted ? "MUTE" : "SFX");
      this.muteBtnText.setColor(muted ? "#f43f5e" : "#38bdf8");
    });

    // Targets counter text between flippers
    this.add
      .text(246, 805, "TARGETS", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#94a3b8",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.hudTargetsText = this.add
      .text(246, 819, "0 / 14", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffffff"
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(246, 843, "HIT ALL TARGETS", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "7.5px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(0.5)
      .setDepth(6);
  }

  private buildApronHUD(): void {
    // Left Apron — Left Flipper touch zone
    this.add
      .text(101, 882, "◀ LEFT FLIPPER", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(101, 900, "PLASMA FLIPPERS", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: "#cbd5e1"
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(101, 913, "DUAL STAGE · MAGNETIC", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "7px",
        color: "#94a3b8"
      })
      .setOrigin(0.5)
      .setDepth(6);

    // Center Apron — Launch / Nudge + Core Systems status
    this.hudLaunchBtnText = this.add
      .text(270, 884, "HOLD TO LAUNCH", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f8fafc"
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(270, 904, "CORE SYSTEMS", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8px",
        color: "#94a3b8",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.hudCoreStatusText = this.add
      .text(270, 922, "STABLE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(0.5)
      .setDepth(6);

    // Right Apron — Right Flipper touch zone + Ball Save countdown
    this.add
      .text(439, 882, "RIGHT FLIPPER ▶", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#c084fc"
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.add
      .text(439, 903, "BALL SAVE", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "8px",
        color: "#94a3b8",
        letterSpacing: 1
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.hudBallSaveText = this.add
      .text(439, 922, "18s", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(0.5)
      .setDepth(6);
  }

  private buildOverlays(): void {
    // Title Overlay
    this.titleOverlay = this.add.container(0, 0).setDepth(30);
    const dim = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH + 4000, GAME_HEIGHT + 4000, 0x03040a, 0.72);
    const card = this.add
      .rectangle(GAME_WIDTH / 2, 505, 390, 290, 0x0b0f22, 0.96)
      .setStrokeStyle(2, COLORS.purpleBright, 0.95);

    const t1 = this.add
      .text(GAME_WIDTH / 2, 412, "PLASMA PINBALL", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#a855f7",
        strokeThickness: 5
      })
      .setOrigin(0.5);

    const t2 = this.add
      .text(GAME_WIDTH / 2, 444, "ENERGY. CONTROL. DOMINATE.", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#38bdf8",
        letterSpacing: 2
      })
      .setOrigin(0.5);

    const hints = this.add
      .text(
        GAME_WIDTH / 2,
        496,
        "PHONE: Tap Left / Right side for Flippers\nHold center LAUNCH to fire · Tap NUDGE in play\nDESKTOP: ←/→ or A/D Flippers · SPACE Launch · N Nudge",
        {
          fontFamily: "system-ui, sans-serif",
          fontSize: "11px",
          color: "#cbd5e1",
          align: "center",
          lineSpacing: 6
        }
      )
      .setOrigin(0.5);

    const playBtnBg = this.add
      .rectangle(GAME_WIDTH / 2, 578, 224, 52, COLORS.purpleDeep, 1)
      .setStrokeStyle(2, COLORS.cyanBright, 1)
      .setInteractive({ useHandCursor: true });

    const playBtnLabel = this.add
      .text(GAME_WIDTH / 2, 578, "TAP TO PLAY", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#ffffff"
      })
      .setOrigin(0.5);

    playBtnBg.on("pointerdown", () => {
      this.startNewGame();
    });

    this.titleOverlay.add([dim, card, t1, t2, hints, playBtnBg, playBtnLabel]);

    // Game Over Overlay
    this.gameOverOverlay = this.add.container(0, 0).setDepth(30).setVisible(false);
    const goDim = this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH + 4000, GAME_HEIGHT + 4000, 0x03040a, 0.78);
    const goCard = this.add
      .rectangle(GAME_WIDTH / 2, 505, 380, 270, 0x0b0f22, 0.96)
      .setStrokeStyle(2, COLORS.cyanBright, 0.95);

    const goTitle = this.add
      .text(GAME_WIDTH / 2, 415, "GAME OVER", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#a855f7",
        strokeThickness: 5
      })
      .setOrigin(0.5);

    this.gameOverScoreText = this.add
      .text(GAME_WIDTH / 2, 470, "SCORE: 0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(0.5);

    this.gameOverBestText = this.add
      .text(GAME_WIDTH / 2, 505, "GRAND CHAMPION: 0", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#c084fc"
      })
      .setOrigin(0.5);

    const againBg = this.add
      .rectangle(GAME_WIDTH / 2, 575, 224, 52, COLORS.purpleDeep, 1)
      .setStrokeStyle(2, COLORS.cyanBright, 1)
      .setInteractive({ useHandCursor: true });

    const againLabel = this.add
      .text(GAME_WIDTH / 2, 575, "PLAY AGAIN", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#ffffff"
      })
      .setOrigin(0.5);

    againBg.on("pointerdown", () => {
      this.startNewGame();
    });

    this.gameOverOverlay.add([goDim, goCard, goTitle, this.gameOverScoreText, this.gameOverBestText, againBg, againLabel]);
  }

  private setupInputs(): void {
    // Keyboard controls
    const kb = this.input.keyboard;
    if (kb) {
      kb.on("keydown", (ev: KeyboardEvent) => {
        this.audio.unlock();
        if (this.phase !== "playing") {
          if (ev.code === "Space" || ev.code === "Enter") {
            this.startNewGame();
          }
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
          this.muteBtnText.setColor(muted ? "#f43f5e" : "#38bdf8");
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

    // Multi-touch pointer controls
    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      this.audio.unlock();
      if (this.phase !== "playing") return;
      // Convert canvas pixels to 540x960 cabinet (world) coordinates
      const wp = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const px = wp.x;
      const py = wp.y;
      // Ignore SFX mute + fullscreen button area
      if (px > 432 && px < 528 && py > 8 && py < 52) return;
      // Ignore TABLES button area (top-left of backglass)
      if (px > 18 && px < 106 && py > 8 && py < 52) return;

      // Center apron LAUNCH / NUDGE button (x: 188..352, from y 852 to the bottom screen edge)
      const onCenterBtn = px >= 188 && px <= 352 && py >= 852;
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

      // Left half = Left Flipper, Right half = Right Flipper
      // Left/right flipper halves extend to the very bottom edge of the screen
      if (py >= 172) {
        if (px < GAME_WIDTH / 2) {
          this.leftPointerIds.add(pointer.id);
        } else {
          this.rightPointerIds.add(pointer.id);
        }
        this.syncFlipperInput();
      }
    });

    const releasePointer = (pointer: Phaser.Input.Pointer) => {
      let changedFlippers = false;
      if (this.leftPointerIds.delete(pointer.id)) changedFlippers = true;
      if (this.rightPointerIds.delete(pointer.id)) changedFlippers = true;
      if (changedFlippers) this.syncFlipperInput();

      if (this.launchPointerIds.delete(pointer.id)) {
        this.syncPlungerInput();
      }
    };

    this.input.on("pointerup", releasePointer);
    this.input.on("pointerupoutside", releasePointer);
    this.input.on("pointercancel", releasePointer);
  }

  private syncFlipperInput(): void {
    const nextLeft = this.keyLeft || this.leftPointerIds.size > 0;
    const nextRight = this.keyRight || this.rightPointerIds.size > 0;

    if (nextLeft !== this.leftFlipper.pressed) {
      this.leftFlipper.pressed = nextLeft;
      if (nextLeft) this.audio.flipperUp();
      else this.audio.flipperDown();
    }
    if (nextRight !== this.rightFlipper.pressed) {
      this.rightFlipper.pressed = nextRight;
      if (nextRight) this.audio.flipperUp();
      else this.audio.flipperDown();
    }
  }

  private syncPlungerInput(): void {
    const wantCharge = this.keyLaunch || this.launchPointerIds.size > 0;
    if (wantCharge && this.hasBallInShooter()) {
      this.plungerCharging = true;
    } else if (!wantCharge && this.plungerCharging) {
      this.plungerCharging = false;
      this.releasePlunger();
    }
  }

  private hasBallInShooter(): boolean {
    return this.balls.some((b) => !b.inPlay && b.body.position.x > PLAYFIELD.dividerX - 2 && b.body.position.y > 760);
  }

  private releasePlunger(): void {
    const power = Math.max(0.32, this.plungerCharge);
    const shooterBalls = this.balls.filter(
      (b) => !b.inPlay && b.body.position.x > PLAYFIELD.dividerX - 2 && b.body.position.y > 750
    );
    if (shooterBalls.length > 0) {
      const launchSpeed = 23.0 + power * 3.8;
      shooterBalls.forEach((b) => {
        this.matter.body.setVelocity(b.body, {
          x: -0.45,
          y: -launchSpeed
        });
      });
      this.audio.plungerLaunch(power);
      this.emitSparks(PLAYFIELD.shooterCenterX, PLAYFIELD.shooterRestY + 8, COLORS.cyanBright, 14);
      this.setTicker(">> PLASMA LAUNCH ENGAGED <<", 1.8);
    }
    this.plungerCharge = 0;
  }

  private triggerNudge(): void {
    if (this.nudgeCooldown > 0 || this.phase !== "playing") return;
    this.nudgeCooldown = 0.75;
    this.audio.nudge();
    this.cameras.main.shake(90, 0.0045);
    this.balls.forEach((b) => {
      if (b.inPlay && b.wormholeTimer <= 0) {
        const vx = b.body.velocity.x + (Math.random() - 0.5) * 3.8;
        const vy = b.body.velocity.y - 2.6;
        this.matter.body.setVelocity(b.body, { x: vx, y: vy });
      }
    });
    this.setTicker(">> MAGNETIC NUDGE <<", 1.0);
  }

  private startNewGame(): void {
    this.audio.unlock();
    if (!this.fullscreenRequestedOnce) {
      this.fullscreenRequestedOnce = true;
      this.enterFullscreen();
    }
    this.phase = "playing";
    this.score = 0;
    this.ballNumber = 1;
    this.multiplier = 1;
    this.energyLevel = 2;
    this.coreCharge = 0;
    this.targetsHitCount = 0;
    this.ballSaveRemaining = 0;
    this.plungerCharge = 0;
    this.plungerCharging = false;
    this.targets.forEach((t) => {
      t.lit = false;
      t.flash = 0;
    });

    this.clearAllBalls();
    this.spawnBallInShooter();

    this.titleOverlay.setVisible(false);
    this.gameOverOverlay.setVisible(false);
    this.setTicker(">> HOLD LAUNCH TO FIRE <<", 3.0);
    this.updateHUD();
  }

  private clearAllBalls(): void {
    this.balls.forEach((b) => {
      this.matter.world.remove(b.body);
      b.sprite.destroy();
      b.trailGfx.destroy();
    });
    this.balls = [];
  }

  private spawnBallInShooter(): PinballEntity {
    return this.spawnBall(PLAYFIELD.shooterCenterX, PLAYFIELD.shooterRestY, false);
  }

  private spawnBall(x: number, y: number, inPlay: boolean): PinballEntity {
    const id = this.nextBallId++;
    const mask = inPlay
      ? CAT_WALL | CAT_ONEWAY_GATE | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET | CAT_BALL
      : CAT_WALL | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET | CAT_BALL;

    const body = this.matter.add.circle(x, y, BALL_RADIUS, {
      restitution: 0.58,
      friction: 0,
      frictionStatic: 0,
      frictionAir: 0.0012,
      density: 0.0045,
      label: `ball_${id}`,
      collisionFilter: {
        category: CAT_BALL,
        mask
      }
    });

    const sprite = this.add.image(x, y, "plasma-ball").setDepth(10);
    sprite.setDisplaySize(BALL_RADIUS * 3.1, BALL_RADIUS * 3.1);

    const trailGfx = this.add.graphics().setDepth(9);

    const entity: PinballEntity = {
      id,
      body,
      sprite,
      inPlay,
      stuckTimer: 0,
      anchorX: x,
      anchorY: y,
      wormholeTimer: 0,
      wormholeCooldown: 0,
      trailGfx,
      trail: []
    };
    this.balls.push(entity);
    return entity;
  }

  private setupCollisions(): void {
    this.onCollisionStartBound = (event: Phaser.Physics.Matter.Events.CollisionStartEvent) => this.onCollisionStart(event);
    this.matter.world.on("collisionstart", this.onCollisionStartBound);
  }

  private onCollisionStart(event: Phaser.Physics.Matter.Events.CollisionStartEvent): void {
      if (this.phase !== "playing") return;

      for (const pair of event.pairs) {
        const a = pair.bodyA as MatterJS.BodyType;
        const b = pair.bodyB as MatterJS.BodyType;

        let ballEntity: PinballEntity | undefined;
        let other: MatterJS.BodyType | undefined;

        if (a.label?.startsWith("ball_")) {
          ballEntity = this.balls.find((ent) => ent.body === a);
          other = b;
        } else if (b.label?.startsWith("ball_")) {
          ballEntity = this.balls.find((ent) => ent.body === b);
          other = a;
        }

        if (!ballEntity || !other || !other.label) continue;
        this.handleBallCollision(ballEntity, other);
      }
  }

  private handleBallCollision(ball: PinballEntity, other: MatterJS.BodyType): void {
    const label = other.label;

    // 1. Pop Bumpers
    if (label.startsWith("bumper_")) {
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
          // Hit on the top/back of the bumper: never pop the ball straight back up
          // into the space behind the bumper. Deflect it sideways and downward so it
          // rolls off around the bumper and falls into the playfield.
          const side = Math.abs(nx) > 0.08 ? Math.sign(nx) : ball.body.velocity.x >= 0 ? 1 : -1;
          nx = nx * 0.35 + side * 0.8 * 0.65;
          ny = ny * 0.35 + 0.6 * 0.65;
          const n = Math.max(0.001, Math.hypot(nx, ny));
          nx /= n;
          ny /= n;
        }
        this.matter.body.setVelocity(ball.body, { x: nx * kick, y: ny * kick });
        this.addScore(bumper.def.score);
        this.bumpEnergy(1);
        this.reactorFlare = 1;
        this.audio.bumperHit(this.bumpers.indexOf(bumper));
        this.emitSparks(bumper.def.x, bumper.def.y, bumper.def.color, 12);
      }
      return;
    }

    // 2. Slingshots
    if (label === "slingshot_left") {
      this.leftSlingFlash = 1;
      this.matter.body.setVelocity(ball.body, { x: 11.5, y: -11.5 });
      this.addScore(30_000_000 * 3);
      this.bumpEnergy(1);
      this.audio.slingshotHit();
      this.emitSparks(118, 678, COLORS.cyanBright, 14);
      this.setTicker(">> VOLTAGE SURGE x3 <<", 1.4);
      return;
    }

    if (label === "slingshot_right") {
      this.rightSlingFlash = 1;
      this.matter.body.setVelocity(ball.body, { x: -11.5, y: -11.5 });
      this.addScore(30_000_000 * 2);
      this.bumpEnergy(1);
      this.audio.slingshotHit();
      this.emitSparks(374, 678, COLORS.purpleBright, 14);
      this.setTicker(">> PHASE SHIFT x2 <<", 1.4);
      return;
    }

    // 3. 14 Plasma Targets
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
        this.addScore(wasLit ? 15_000_000 : 50_000_000);
        this.bumpEnergy(1);
        this.audio.targetHit(this.targetsHitCount);
        this.emitSparks(target.def.x, target.def.y, target.def.color, 10);

        if (this.targetsHitCount >= PLASMA_TARGETS.length) {
          this.triggerQuantumOverload();
        } else if (!wasLit) {
          this.setTicker(`>> TARGETS ${this.targetsHitCount} / 14 <<`, 1.4);
        }
        this.updateHUD();
      }
      return;
    }

    // 4. Active Flipper kick boost (crisp upward transfer)
    if (label === "flipper_left" || label === "flipper_right") {
      const fl = label === "flipper_left" ? this.leftFlipper : this.rightFlipper;
      if (fl.isSwingingUp) {
        const dx = ball.body.position.x - fl.pivotX;
        const dy = ball.body.position.y - fl.pivotY;
        const lever = Phaser.Math.Clamp(Math.hypot(dx, dy) / fl.length, 0.35, 1.05);
        const dirX = fl.side === "left" ? 0.32 + (lever - 0.5) * 0.45 : -(0.32 + (lever - 0.5) * 0.45);
        const power = 14.5 + lever * 7.8;
        this.matter.body.setVelocity(ball.body, {
          x: ball.body.velocity.x * 0.35 + dirX * power,
          y: -power
        });
        this.emitSparks(ball.body.position.x, ball.body.position.y, COLORS.cyanBright, 8);
      }
    }
  }

  private triggerQuantumOverload(): void {
    this.addScore(1_000_000_000);
    this.energyLevel = 10;
    this.reactorFlare = 1.5;
    this.targetsHitCount = 0;
    this.targets.forEach((t) => {
      t.lit = false;
      t.flash = 1;
    });
    this.audio.overload();
    this.cameras.main.shake(220, 0.01);
    this.setTicker(">> QUANTUM OVERLOAD! +1,000M <<", 3.0);
    this.triggerMultiball();
  }

  private triggerMultiball(): void {
    if (this.balls.length >= 3) {
      this.addScore(250_000_000);
      return;
    }
    this.audio.multiball();
    this.ballSaveRemaining = Math.max(this.ballSaveRemaining, 12);
    this.setTicker(">> PLASMA MULTIBALL ENGAGED! <<", 2.8);
    this.emitSparks(PLASMA_CORE_POS.x, PLASMA_CORE_POS.y, COLORS.purpleBright, 26);

    const toSpawn = Math.min(2, 3 - this.balls.length);
    for (let i = 0; i < toSpawn; i++) {
      const b = this.spawnBall(PLASMA_CORE_POS.x + (i === 0 ? -16 : 16), PLASMA_CORE_POS.y - 12, true);
      this.matter.body.setVelocity(b.body, {
        x: i === 0 ? -7.5 : 7.5,
        y: -11.5
      });
    }
    this.updateHUD();
  }

  private addScore(basePoints: number): void {
    this.score += Math.round(basePoints * this.multiplier);
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this.saveHighScore();
    }
    this.updateHUD();
  }

  private bumpEnergy(amount: number): void {
    this.energyLevel = Math.min(10, this.energyLevel + amount);
  }

  private setTicker(msg: string, duration = 2.0): void {
    this.tickerText = msg;
    this.tickerTimer = duration;
    this.hudTickerText.setText(msg);
  }

  private emitSparks(x: number, y: number, tint: number, count = 10): void {
    this.sparkEmitter.setParticleTint(tint);
    this.sparkEmitter.explode(count, x, y);
  }

  public update(_time: number, delta: number): void {
    const dtMs = Math.min(delta, 33.33);
    const dtSec = dtMs / 1000;

    // Cooldowns & animations
    this.reactorAngle += dtSec * (this.balls.length > 1 ? 3.2 : 1.2);
    this.wormholeAngle -= dtSec * 3.4;
    this.reactorFlare = Math.max(0, this.reactorFlare - dtSec * 2.4);
    this.corePulse = Math.max(0, this.corePulse - dtSec * 2.0);
    this.leftSlingFlash = Math.max(0, this.leftSlingFlash - dtSec * 4.0);
    this.rightSlingFlash = Math.max(0, this.rightSlingFlash - dtSec * 4.0);
    this.quantumBoostFlash = Math.max(0, this.quantumBoostFlash - dtSec * 3.0);
    this.ionStrikeFlash = Math.max(0, this.ionStrikeFlash - dtSec * 3.0);
    this.nudgeCooldown = Math.max(0, this.nudgeCooldown - dtSec);

    for (let i = 0; i < this.hyperLoopFlash.length; i++) {
      this.hyperLoopFlash[i] = Math.max(0, this.hyperLoopFlash[i] - dtSec * 2.8);
    }
    for (let i = 0; i < this.cascadeFlash.length; i++) {
      this.cascadeFlash[i] = Math.max(0, this.cascadeFlash[i] - dtSec * 2.8);
    }
    this.bumpers.forEach((b) => {
      b.flash = Math.max(0, b.flash - dtSec * 4.2);
    });
    this.targets.forEach((t) => {
      t.flash = Math.max(0, t.flash - dtSec * 3.5);
    });

    if (this.tickerTimer > 0) {
      this.tickerTimer -= dtSec;
      if (this.tickerTimer <= 0) {
        this.hudTickerText.setText(
          this.balls.length > 1 ? ">> PLASMA MULTIBALL ACTIVE <<" : ">> QUANTUM REACTOR ONLINE <<"
        );
      }
    }

    // Decrement sensor cooldowns
    for (const [key, val] of this.sensorCooldowns.entries()) {
      const next = val - dtSec;
      if (next <= 0) this.sensorCooldowns.delete(key);
      else this.sensorCooldowns.set(key, next);
    }

    if (this.phase === "playing") {
      // Plunger charging
      if (this.plungerCharging) {
        this.plungerCharge = Math.min(1, this.plungerCharge + dtSec * 1.15);
      }

      // Ball Save countdown (only while at least one ball is in play)
      if (this.ballSaveRemaining > 0 && this.balls.some((b) => b.inPlay)) {
        const prevSec = Math.ceil(this.ballSaveRemaining);
        this.ballSaveRemaining = Math.max(0, this.ballSaveRemaining - dtSec);
        if (Math.ceil(this.ballSaveRemaining) !== prevSec) {
          this.updateHUD();
        }
      }

      // 2x Fixed Sub-stepped Matter Physics
      const subSteps = 2;
      const subDt = dtMs / subSteps;
      for (let s = 0; s < subSteps; s++) {
        this.stepFlipper(this.leftFlipper);
        this.stepFlipper(this.rightFlipper);
        this.matter.world.step(subDt);
        this.clampBallSpeeds();
      }

      this.updateBallsAndSensors(dtSec);
    }

    this.renderDynamicElements();
  }

  private stepFlipper(fl: FlipperState): void {
    fl.prevRad = fl.currentRad;
    const target = fl.pressed ? fl.activeRad : fl.restRad;
    const diff = target - fl.currentRad;
    const maxStep = fl.pressed ? 0.24 : 0.14;

    if (Math.abs(diff) <= maxStep) {
      fl.currentRad = target;
    } else {
      fl.currentRad += Math.sign(diff) * maxStep;
    }

    const deltaRad = fl.currentRad - fl.prevRad;
    fl.isSwingingUp =
      (fl.side === "left" && deltaRad < -0.01) || (fl.side === "right" && deltaRad > 0.01);

    const half = fl.length / 2;
    const prevCx = fl.pivotX + Math.cos(fl.prevRad) * half;
    const prevCy = fl.pivotY + Math.sin(fl.prevRad) * half;
    const newCx = fl.pivotX + Math.cos(fl.currentRad) * half;
    const newCy = fl.pivotY + Math.sin(fl.currentRad) * half;

    this.matter.body.setPosition(fl.body, { x: newCx, y: newCy });
    this.matter.body.setAngle(fl.body, fl.currentRad);
    this.matter.body.setVelocity(fl.body, { x: newCx - prevCx, y: newCy - prevCy });
    this.matter.body.setAngularVelocity(fl.body, deltaRad);
  }

  private clampBallSpeeds(): void {
    for (const b of this.balls) {
      if (b.wormholeTimer > 0) continue;
      const vx = b.body.velocity.x;
      const vy = b.body.velocity.y;
      const speed = Math.hypot(vx, vy);
      if (speed > MAX_BALL_SPEED) {
        const scale = MAX_BALL_SPEED / speed;
        this.matter.body.setVelocity(b.body, { x: vx * scale, y: vy * scale });
      }
    }
  }

  private updateBallsAndSensors(dtSec: number): void {
    const drainedIds: number[] = [];

    for (const b of this.balls) {
      const pos = b.body.position;

      // 1. Check transition from shooter lane into playfield (activate one-way gate + 18s Ball Save)
      if (!b.inPlay && pos.x < 454 && pos.y < 330) {
        b.inPlay = true;
        b.body.collisionFilter.mask =
          CAT_WALL | CAT_ONEWAY_GATE | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET | CAT_BALL;
        if (this.ballSaveRemaining <= 0 && this.balls.length === 1) {
          this.ballSaveRemaining = 18;
          this.updateHUD();
        }
        this.hudLaunchBtnText.setText("NUDGE TABLE");
      }

      // 2. Wormhole capture & ejection
      if (b.wormholeCooldown > 0) b.wormholeCooldown = Math.max(0, b.wormholeCooldown - dtSec);

      if (b.wormholeTimer > 0) {
        b.wormholeTimer -= dtSec;
        const spin = this.wormholeAngle * 2.5;
        this.matter.body.setPosition(b.body, {
          x: WORMHOLE_POS.x + Math.cos(spin) * 4,
          y: WORMHOLE_POS.y + Math.sin(spin) * 4
        });
        this.matter.body.setVelocity(b.body, { x: 0, y: 0 });

        if (b.wormholeTimer <= 0) {
          b.wormholeCooldown = 1.6;
          this.matter.body.setVelocity(b.body, { x: -11.5, y: 4.5 });
          this.audio.wormholeEject();
          this.emitSparks(WORMHOLE_POS.x, WORMHOLE_POS.y, COLORS.purpleBright, 18);
        }
      } else if (b.inPlay) {
        // Check Wormhole entry
        if (
          b.wormholeCooldown <= 0 &&
          Phaser.Math.Distance.Between(pos.x, pos.y, WORMHOLE_POS.x, WORMHOLE_POS.y) < WORMHOLE_POS.radius
        ) {
          b.wormholeTimer = 0.58;
          this.multiplier = Math.min(8, this.multiplier + 1);
          this.addScore(200_000_000);
          this.bumpEnergy(2);
          this.audio.wormholeEnter();
          this.emitSparks(WORMHOLE_POS.x, WORMHOLE_POS.y, COLORS.cyanBright, 14);
          this.setTicker(`>> WORMHOLE WARP! MULT x${this.multiplier} <<`, 2.0);
          this.updateHUD();
        }

        // Check Hyper Loop rings (left lane)
        for (let i = 0; i < HYPER_LOOP_RINGS.length; i++) {
          const ring = HYPER_LOOP_RINGS[i];
          if (Phaser.Math.Distance.Between(pos.x, pos.y, ring.x, ring.y) < 24) {
            const key = `hl_${b.id}_${i}`;
            if (!this.sensorCooldowns.has(key)) {
              this.sensorCooldowns.set(key, 0.45);
              this.hyperLoopFlash[i] = 1;
              if (i === 0 || i === 4) {
                this.addScore(250_000_000);
                this.bumpEnergy(2);
                this.audio.laneBoost(true);
                this.emitSparks(ring.x, ring.y, COLORS.purpleBright, 12);
                this.setTicker(">> HYPER LOOP 250M! <<", 1.8);
              } else {
                this.addScore(25_000_000);
              }
            }
          }
        }

        // Check Quantum Boost pad
        if (Phaser.Math.Distance.Between(pos.x, pos.y, QUANTUM_BOOST_POS.x, QUANTUM_BOOST_POS.y) < QUANTUM_BOOST_POS.radius) {
          const key = `qb_${b.id}`;
          if (!this.sensorCooldowns.has(key)) {
            this.sensorCooldowns.set(key, 0.8);
            this.quantumBoostFlash = 1;
            const vx = b.body.velocity.x * 1.35;
            const vy = b.body.velocity.y * 1.35 - 2.5;
            this.matter.body.setVelocity(b.body, { x: vx, y: vy });
            this.addScore(75_000_000);
            this.audio.laneBoost(false);
            this.emitSparks(QUANTUM_BOOST_POS.x, QUANTUM_BOOST_POS.y, COLORS.cyanBright, 12);
            this.setTicker(">> QUANTUM BOOST! <<", 1.4);
          }
        }

        // Check Energy Cascade nodes
        for (let i = 0; i < CASCADE_NODES.length; i++) {
          const node = CASCADE_NODES[i];
          if (Phaser.Math.Distance.Between(pos.x, pos.y, node.x, node.y) < 22) {
            const key = `cas_${b.id}_${i}`;
            if (!this.sensorCooldowns.has(key)) {
              this.sensorCooldowns.set(key, 0.6);
              this.cascadeFlash[i] = 1;
              this.addScore(100_000_000);
              this.audio.laneBoost(false);
              this.emitSparks(node.x, node.y, COLORS.blue, 8);
              if (i === 2) {
                this.setTicker(">> ENERGY CASCADE! <<", 1.5);
              }
            }
          }
        }

        // Check Ion Strike lane (upper right)
        if (
          Math.abs(pos.x - ION_STRIKE_POS.x) < ION_STRIKE_POS.width / 2 &&
          Math.abs(pos.y - ION_STRIKE_POS.y) < ION_STRIKE_POS.height / 2
        ) {
          const key = `ion_${b.id}`;
          if (!this.sensorCooldowns.has(key)) {
            this.sensorCooldowns.set(key, 1.0);
            this.ionStrikeFlash = 1;
            this.addScore(500_000_000);
            this.bumpEnergy(2);
            this.reactorFlare = 1.2;
            this.audio.laneBoost(true);
            this.emitSparks(pos.x, pos.y, COLORS.cyanBright, 16);
            this.setTicker(">> ION STRIKE 500M! <<", 2.0);
          }
        }

        // Check Plasma Core rollover charge
        if (Phaser.Math.Distance.Between(pos.x, pos.y, PLASMA_CORE_POS.x, PLASMA_CORE_POS.y) < PLASMA_CORE_POS.radius) {
          const key = `core_${b.id}`;
          if (!this.sensorCooldowns.has(key)) {
            this.sensorCooldowns.set(key, 0.9);
            this.corePulse = 1;
            this.coreCharge = Math.min(100, this.coreCharge + 25);
            this.addScore(60_000_000);
            this.audio.bumperHit(2);
            this.emitSparks(PLASMA_CORE_POS.x, PLASMA_CORE_POS.y, COLORS.purpleBright, 14);
            if (this.coreCharge >= 100) {
              this.coreCharge = 0;
              this.triggerMultiball();
            } else {
              this.setTicker(`>> PLASMA CORE ${this.coreCharge}% <<`, 1.4);
            }
          }
        }

        // Anti-stuck safeguard: if an in-play ball barely moves (< 8px) for > 0.75s,
        // or is nearly motionless for > 0.6s, kick it toward the playfield center and
        // slightly downward. Balls resting on a flipper (cradled) are left alone.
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
          this.matter.body.setVelocity(b.body, { x: towardCenter * 4.2, y: 3.2 });
        }
      }

      // Sync sprite & plasma trail
      b.sprite.setPosition(pos.x, pos.y);
      b.trail.push({ x: pos.x, y: pos.y });
      if (b.trail.length > 10) b.trail.shift();

      b.trailGfx.clear();
      for (let i = 1; i < b.trail.length; i++) {
        const p0 = b.trail[i - 1];
        const p1 = b.trail[i];
        const frac = i / b.trail.length;
        b.trailGfx.lineStyle(frac * 7, COLORS.cyanBright, frac * 0.42);
        b.trailGfx.lineBetween(p0.x, p0.y, p1.x, p1.y);
      }

      // Drain check
      if (pos.y > PLAYFIELD.drainY && pos.x < PLAYFIELD.dividerX) {
        drainedIds.push(b.id);
      }
    }

    if (drainedIds.length > 0) {
      for (const id of drainedIds) {
        this.handleBallDrained(id);
      }
    }
  }

  private handleBallDrained(ballId: number): void {
    const idx = this.balls.findIndex((b) => b.id === ballId);
    if (idx === -1) return;
    const [removed] = this.balls.splice(idx, 1);
    this.matter.world.remove(removed.body);
    removed.sprite.destroy();
    removed.trailGfx.destroy();

    // If multiball still has balls active, keep playing!
    if (this.balls.length > 0) {
      this.updateHUD();
      return;
    }

    // Ball Save rescue!
    if (this.ballSaveRemaining > 0) {
      this.audio.ballSave();
      this.setTicker(">> BALL SAVED! AUTO-RELAUNCH <<", 2.2);
      const savedBall = this.spawnBallInShooter();
      this.matter.body.setVelocity(savedBall.body, { x: 0, y: -23.5 });
      this.emitSparks(PLAYFIELD.shooterCenterX, PLAYFIELD.shooterRestY, COLORS.cyanBright, 16);
      this.updateHUD();
      return;
    }

    // Regular ball loss
    this.audio.drain();
    if (this.ballNumber < this.maxBalls) {
      this.ballNumber++;
      this.multiplier = 1;
      this.coreCharge = Math.max(0, this.coreCharge - 25);
      this.spawnBallInShooter();
      this.hudLaunchBtnText.setText("HOLD TO LAUNCH");
      this.setTicker(`>> BALL ${this.ballNumber} READY · LAUNCH <<`, 2.5);
      this.updateHUD();
    } else {
      this.phase = "gameover";
      this.gameOverScoreText.setText(`SCORE: ${this.score.toLocaleString()}`);
      this.gameOverBestText.setText(`GRAND CHAMPION: ${this.highScore.toLocaleString()}`);
      this.gameOverOverlay.setVisible(true);
      this.setTicker(">> GAME OVER · PLAY AGAIN <<", 10);
      this.updateHUD();
    }
  }

  private renderDynamicElements(): void {
    const g = this.dynamicGfx;
    g.clear();

    // 1. Backglass Quantum Reactor (cx: 270, cy: 112)
    const rx = GAME_WIDTH / 2;
    const ry = 112;
    const rScale = 1 + this.reactorFlare * 0.14;
    g.lineStyle(2, COLORS.purpleBright, 0.55 + this.reactorFlare * 0.35);
    g.strokeCircle(rx, ry, 34 * rScale);
    g.lineStyle(2, COLORS.cyanBright, 0.8);
    g.strokeCircle(rx, ry, 23 * rScale);
    g.fillStyle(COLORS.purple, 0.35 + this.reactorFlare * 0.4);
    g.fillCircle(rx, ry, 18 * rScale);
    g.fillStyle(COLORS.white, 0.95);
    g.fillCircle(rx, ry, 7 * rScale);

    // Spinning reactor arcs
    for (let i = 0; i < 4; i++) {
      const a = this.reactorAngle + (i * Math.PI) / 2;
      g.lineStyle(3, i % 2 === 0 ? COLORS.cyanBright : COLORS.purpleBright, 0.9);
      g.beginPath();
      g.arc(rx, ry, 28, a, a + 0.75);
      g.strokePath();
    }

    // 2. Backglass Energy Level 10 segments
    for (let i = 0; i < 10; i++) {
      const sx = 35 + i * 12.4;
      const lit = i < this.energyLevel;
      g.fillStyle(lit ? (i >= 7 ? COLORS.cyanBright : COLORS.purpleBright) : 0x1e293b, lit ? 1 : 0.7);
      g.fillRoundedRect(sx, 130, 9.5, 9, 2);
    }

    // 3. Hyper Loop 5 glowing rings
    HYPER_LOOP_RINGS.forEach((ring, i) => {
      const f = this.hyperLoopFlash[i];
      g.lineStyle(3.5 + f * 3, f > 0.2 ? COLORS.white : COLORS.purpleBright, 0.75 + f * 0.25);
      g.strokeEllipse(ring.x, ring.y, 44, 18);
      g.lineStyle(1.5, COLORS.cyanBright, 0.5 + f * 0.5);
      g.strokeEllipse(ring.x, ring.y, 34, 12);
    });

    // 4. Quantum Boost pad
    const qbf = this.quantumBoostFlash;
    g.fillStyle(COLORS.cyan, 0.22 + qbf * 0.55);
    g.fillCircle(QUANTUM_BOOST_POS.x, QUANTUM_BOOST_POS.y, 22 + qbf * 6);
    g.lineStyle(2.5, qbf > 0.2 ? COLORS.white : COLORS.cyanBright, 0.95);
    g.strokeCircle(QUANTUM_BOOST_POS.x, QUANTUM_BOOST_POS.y, 20);
    g.fillStyle(COLORS.white, 0.9);
    g.fillCircle(QUANTUM_BOOST_POS.x, QUANTUM_BOOST_POS.y, 6 + qbf * 4);

    // 5. Pop Bumpers
    this.bumpers.forEach((b) => {
      const r = b.def.radius + b.flash * 4;
      g.fillStyle(b.def.color, 0.25 + b.flash * 0.65);
      g.fillCircle(b.def.x, b.def.y, r + 5);
      g.fillStyle(0x0f172a, 0.95);
      g.fillCircle(b.def.x, b.def.y, r);
      g.lineStyle(3.5, b.flash > 0.2 ? COLORS.white : b.def.color, 1);
      g.strokeCircle(b.def.x, b.def.y, r);
      g.lineStyle(2, COLORS.white, 0.75);
      g.strokeCircle(b.def.x, b.def.y, r * 0.55);
    });

    // 6. Energy Cascade nodes
    CASCADE_NODES.forEach((node, i) => {
      const f = this.cascadeFlash[i];
      g.fillStyle(f > 0.2 ? COLORS.white : COLORS.cyanBright, 0.45 + f * 0.55);
      g.fillCircle(node.x, node.y, 7 + f * 4);
      g.lineStyle(2, COLORS.blue, 0.9);
      g.strokeCircle(node.x, node.y, 12);
    });

    // 7. Ion Strike glow lane
    const ionF = this.ionStrikeFlash;
    g.fillStyle(COLORS.cyanBright, 0.08 + ionF * 0.4);
    g.fillRoundedRect(ION_STRIKE_POS.x - 20, ION_STRIKE_POS.y - 46, 40, 92, 10);

    // 8. Wormhole vortex
    g.fillStyle(COLORS.purpleDeep, 0.35);
    g.fillCircle(WORMHOLE_POS.x, WORMHOLE_POS.y, 24);
    for (let i = 0; i < 3; i++) {
      const a = this.wormholeAngle + (i * Math.PI * 2) / 3;
      g.lineStyle(2.5, i === 0 ? COLORS.cyanBright : COLORS.purpleBright, 0.9);
      g.beginPath();
      g.arc(WORMHOLE_POS.x, WORMHOLE_POS.y, 19 - i * 4, a, a + 1.4);
      g.strokePath();
    }

    // 9. Center Plasma Core reactor
    const cx = PLASMA_CORE_POS.x;
    const cy = PLASMA_CORE_POS.y;
    const cp = this.corePulse;
    g.fillStyle(COLORS.purpleDeep, 0.22 + cp * 0.35);
    g.fillCircle(cx, cy, 44 + cp * 6);
    g.lineStyle(2.5, COLORS.purpleBright, 0.8);
    g.strokeCircle(cx, cy, 40);
    g.lineStyle(2, COLORS.cyanBright, 0.75);
    g.strokeCircle(cx, cy, 26);

    // Core charge arc (0..100%)
    if (this.coreCharge > 0) {
      g.lineStyle(5, COLORS.cyanBright, 0.95);
      g.beginPath();
      g.arc(cx, cy, 33, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * this.coreCharge) / 100);
      g.strokePath();
    }
    g.fillStyle(COLORS.white, 0.9);
    g.fillCircle(cx, cy, 8 + cp * 5);

    // 10. Slingshots (Voltage Surge x3 & Phase Shift x2)
    g.fillStyle(COLORS.cyan, 0.16 + this.leftSlingFlash * 0.55);
    g.fillTriangle(106, 622, 106, 696, 158, 722);
    g.lineStyle(3, this.leftSlingFlash > 0.2 ? COLORS.white : COLORS.cyanBright, 0.95);
    g.strokeTriangle(106, 622, 106, 696, 158, 722);

    g.fillStyle(COLORS.purple, 0.16 + this.rightSlingFlash * 0.55);
    g.fillTriangle(386, 622, 386, 696, 334, 722);
    g.lineStyle(3, this.rightSlingFlash > 0.2 ? COLORS.white : COLORS.purpleBright, 0.95);
    g.strokeTriangle(386, 622, 386, 696, 334, 722);

    // 11. 14 Plasma Targets
    this.targets.forEach((t) => {
      const rad = Phaser.Math.DegToRad(t.def.angle);
      const hw = t.def.width / 2;
      const dx = Math.cos(rad) * hw;
      const dy = Math.sin(rad) * hw;
      const col = t.flash > 0.2 ? COLORS.white : t.lit ? COLORS.cyanBright : t.def.color;
      g.lineStyle(t.lit ? 7 : 5, col, t.lit ? 1 : 0.72);
      g.lineBetween(t.def.x - dx, t.def.y - dy, t.def.x + dx, t.def.y + dy);
      if (t.lit) {
        g.lineStyle(2, COLORS.white, 0.95);
        g.lineBetween(t.def.x - dx * 0.7, t.def.y - dy * 0.7, t.def.x + dx * 0.7, t.def.y + dy * 0.7);
      }
    });

    // 12. Targets 14-segment meter between flippers
    for (let i = 0; i < 14; i++) {
      const bx = 206 + i * 5.8;
      const lit = i < this.targetsHitCount;
      g.fillStyle(lit ? COLORS.cyanBright : 0x1e293b, 1);
      g.fillRect(bx, 829, 4.2, 7);
    }

    // 13. Plasma Plunger spring & charge gauge in shooter lane
    const comp = this.plungerCharge * 28;
    const plungerTopY = PLAYFIELD.shooterRestY + BALL_RADIUS + 2 + comp;
    const plungerBaseY = 846;
    g.lineStyle(3, this.plungerCharging ? COLORS.cyanBright : COLORS.purpleBright, 0.95);
    const coils = 5;
    for (let i = 0; i < coils; i++) {
      const y0 = plungerTopY + ((plungerBaseY - plungerTopY) * i) / coils;
      const y1 = plungerTopY + ((plungerBaseY - plungerTopY) * (i + 1)) / coils;
      g.lineBetween(PLAYFIELD.shooterCenterX - 9, y0, PLAYFIELD.shooterCenterX + 9, (y0 + y1) / 2);
      g.lineBetween(PLAYFIELD.shooterCenterX + 9, (y0 + y1) / 2, PLAYFIELD.shooterCenterX - 9, y1);
    }
    g.fillStyle(this.plungerCharging ? COLORS.cyanBright : COLORS.purpleBright, 1);
    g.fillRoundedRect(PLAYFIELD.shooterCenterX - 11, plungerTopY - 4, 22, 6, 3);

    // 14. Render sleek glowing Plasma Flippers
    this.flipperGfx.clear();
    this.drawFlipper(this.leftFlipper);
    this.drawFlipper(this.rightFlipper);
  }

  private drawFlipper(fl: FlipperState): void {
    const fg = this.flipperGfx;
    const tipX = fl.pivotX + Math.cos(fl.currentRad) * fl.length;
    const tipY = fl.pivotY + Math.sin(fl.currentRad) * fl.length;

    // Outer purple glow
    fg.lineStyle(fl.thickness + 6, COLORS.purple, 0.35);
    fg.lineBetween(fl.pivotX, fl.pivotY, tipX, tipY);

    // Dark metallic core
    fg.lineStyle(fl.thickness, 0x1e1b4b, 1);
    fg.lineBetween(fl.pivotX, fl.pivotY, tipX, tipY);

    // Inner bright neon stripe
    fg.lineStyle(5, fl.pressed ? COLORS.cyanBright : COLORS.purpleBright, 0.95);
    fg.lineBetween(fl.pivotX, fl.pivotY, tipX, tipY);

    // Pivot cap & tip cap
    fg.fillStyle(COLORS.white, 0.95);
    fg.fillCircle(fl.pivotX, fl.pivotY, 6);
    fg.lineStyle(2.5, COLORS.cyanBright, 1);
    fg.strokeCircle(fl.pivotX, fl.pivotY, 9);
    fg.fillStyle(fl.pressed ? COLORS.cyanBright : COLORS.purpleBright, 1);
    fg.fillCircle(tipX, tipY, 5);
  }

  private updateHUD(): void {
    this.hudScoreText.setText(this.score.toLocaleString());
    this.hudBestText.setText(`BEST: ${this.highScore.toLocaleString()}`);
    this.hudBallText.setText(`BALL   ${this.ballNumber} / ${this.maxBalls}`);
    this.hudMultText.setText(`MULT   x${this.multiplier}`);
    this.hudTargetsText.setText(`${this.targetsHitCount} / 14`);

    const saveSec = Math.ceil(this.ballSaveRemaining);
    this.hudBallSaveText.setText(saveSec > 0 ? `${saveSec}s` : "OFF");
    this.hudBallSaveText.setColor(saveSec > 0 ? "#38bdf8" : "#64748b");

    if (this.balls.length > 1) {
      this.hudCoreStatusText.setText("MULTIBALL");
      this.hudCoreStatusText.setColor("#c084fc");
    } else {
      this.hudCoreStatusText.setText("STABLE");
      this.hudCoreStatusText.setColor("#38bdf8");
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
      const req = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
      if (req) {
        const result = req.call(el) as Promise<void> | void;
        if (result && typeof (result as Promise<void>).catch === "function") {
          (result as Promise<void>).catch(() => undefined);
        }
      }
    } catch {
      // Fullscreen not permitted (e.g. some WebViews) — the edge-to-edge layout still fills the screen.
    }
  }

  private exitFullscreen(): void {
    try {
      const d = document as Document & {
        webkitExitFullscreen?: () => Promise<void> | void;
        mozCancelFullScreen?: () => Promise<void> | void;
        msExitFullscreen?: () => Promise<void> | void;
      };
      const exit = document.exitFullscreen || d.webkitExitFullscreen || d.mozCancelFullScreen || d.msExitFullscreen;
      if (exit && this.isFullscreen()) {
        const result = exit.call(document) as Promise<void> | void;
        if (result && typeof (result as Promise<void>).catch === "function") {
          (result as Promise<void>).catch(() => undefined);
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
    const on = this.isFullscreen();
    this.fullscreenBtnText.setColor(on ? "#38bdf8" : "#c084fc");
    this.time.delayedCall(120, () => this.layoutCamera());
  }

  private exposeDebugHook(): void {
    (window as unknown as { __PLASMA_DEBUG__: () => unknown }).__PLASMA_DEBUG__ = () => ({
      phase: this.phase,
      score: this.score,
      highScore: this.highScore,
      ballNumber: this.ballNumber,
      multiplier: this.multiplier,
      targetsHitCount: this.targetsHitCount,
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
