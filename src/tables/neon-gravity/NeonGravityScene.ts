import Phaser from "phaser";
import {
  CORE_REACTOR_POS,
  CYAN_LASER_PATH,
  HEX_BUMPERS,
  HOLO_NODES,
  MAGENTA_LASER_PATH,
  NG_BALL_RADIUS,
  NG_CAT_BALL,
  NG_CAT_BUMPER,
  NG_CAT_FLIPPER,
  NG_CAT_ONEWAY_GATE,
  NG_CAT_TARGET,
  NG_CAT_WALL,
  NG_COLORS,
  NG_FLIPPERS,
  NG_GAME_HEIGHT,
  NG_GAME_WIDTH,
  NG_MAX_BALL_SPEED,
  NG_PLAYFIELD,
  NG_TARGETS,
  type HexBumperDef,
  type HoloNodeDef,
  type NgTargetDef
} from "./ngTableConfig";
import { createNeonGravityTextures } from "./ngTextures";
import { NeonGravityAudio } from "./ngAudio";
import { returnToHub } from "../../TableSelectScene";

type GamePhase = "title" | "playing" | "gameover";

interface PinballEntity {
  id: number;
  body: MatterJS.BodyType;
  sprite: Phaser.GameObjects.Image;
  trailGfx: Phaser.GameObjects.Graphics;
  trail: Array<{ x: number; y: number }>;
  inPlay: boolean;
  lockTimer: number;
  lockCooldown: number;
  stuckTimer: number;
  anchorX: number;
  anchorY: number;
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

interface HoloNodeState {
  def: HoloNodeDef;
  body: MatterJS.BodyType;
  lit: boolean;
  flash: number;
}

interface HexBumperState {
  def: HexBumperDef;
  body: MatterJS.BodyType;
  flash: number;
}

interface TargetState {
  def: NgTargetDef;
  body: MatterJS.BodyType;
  lit: boolean;
  flash: number;
}

const HIGH_SCORE_KEY = "neon_gravity_pinball_best_v1";

export class NeonGravityScene extends Phaser.Scene {
  private audio = new NeonGravityAudio();
  private phase: GamePhase = "title";

  // Game state
  private score = 0;
  private highScore = 0;
  private ballNumber = 1;
  private readonly maxBalls = 3;
  private credits = 3;
  private multiplier = 1.0;
  private energyLevel = 0;
  private overdriveRemaining = 0;
  private gravityLockArmed = false;
  private ballSaveRemaining = 0;
  private targetsHitCount = 0;
  private laserCombo = 0;
  private tiltCount = 0;
  private tiltCooldown = 0;
  private tiltWarnTimer = 0;

  // Physics & entities
  private balls: PinballEntity[] = [];
  private nextBallId = 1;
  private leftFlipper!: FlipperState;
  private rightFlipper!: FlipperState;
  private holoNodes: HoloNodeState[] = [];
  private hexBumpers: HexBumperState[] = [];
  private targets: TargetState[] = [];

  // Input state
  private leftKeyPressed = false;
  private rightKeyPressed = false;
  private leftPointers = new Set<number>();
  private rightPointers = new Set<number>();
  private launchPointers = new Set<number>();
  private launchKeyPressed = false;
  private plungerCharge = 0;
  private isChargingPlunger = false;

  // Visual / animation timers
  private animTime = 0;
  private leftSlingFlash = 0;
  private rightSlingFlash = 0;
  private cyanTrackFlash = 0;
  private magentaTrackFlash = 0;
  private reactorPulse = 0;
  private sensorCooldowns = new Map<string, number>();

  // Graphics & particles
  private dynamicGfx!: Phaser.GameObjects.Graphics;
  private flipperGfx!: Phaser.GameObjects.Graphics;
  private hudDynGfx!: Phaser.GameObjects.Graphics;
  private sparkEmitter!: Phaser.GameObjects.Particles.ParticleEmitter;

  // HUD text elements
  private hudScoreText!: Phaser.GameObjects.Text;
  private hudBestText!: Phaser.GameObjects.Text;
  private hudMultText!: Phaser.GameObjects.Text;
  private hudBallText!: Phaser.GameObjects.Text;
  private hudCreditsText!: Phaser.GameObjects.Text;
  private hudTickerText!: Phaser.GameObjects.Text;
  private hudStatusText!: Phaser.GameObjects.Text;
  private hudEnergyText!: Phaser.GameObjects.Text;
  private hudLaunchSubText!: Phaser.GameObjects.Text;
  private hudLaserBadgeText!: Phaser.GameObjects.Text;
  private hudTargetBadgeText!: Phaser.GameObjects.Text;
  private muteBtnText!: Phaser.GameObjects.Text;
  private fullscreenBtnText!: Phaser.GameObjects.Text;
  private fullscreenRequestedOnce = false;
  private tickerTimer = 0;

  // Overlays
  private titleOverlay!: Phaser.GameObjects.Container;
  private gameOverOverlay!: Phaser.GameObjects.Container;
  private gameOverScoreText!: Phaser.GameObjects.Text;
  private gameOverBestText!: Phaser.GameObjects.Text;

  // Bound listeners for clean multi-table scene shutdown
  private boundOnFullscreenChange = () => this.refreshFullscreenButton();
  private boundOnResize = () => this.layoutCamera();

  constructor() {
    super("NeonGravityScene");
  }

  public create(): void {
    this.resetInternalFields();
    createNeonGravityTextures(this);
    this.loadHighScore();
    this.drawCabinetBackground();
    this.buildTablePhysics();
    this.buildDynamicVisuals();
    this.buildBackglassHUD();
    this.buildApronHUD();
    this.buildOverlays();
    this.setupInputs();
    this.setupCollisions();
    this.exposeDebugHook();

    this.layoutCamera();
    this.scale.on("resize", this.boundOnResize);
    document.addEventListener("fullscreenchange", this.boundOnFullscreenChange);
    document.addEventListener("webkitfullscreenchange", this.boundOnFullscreenChange);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.cleanup());
    this.events.once(Phaser.Scenes.Events.DESTROY, () => this.cleanup());

    this.updateHUD();
  }

  private resetInternalFields(): void {
    this.phase = "title";
    this.score = 0;
    this.ballNumber = 1;
    this.credits = 3;
    this.multiplier = 1.0;
    this.energyLevel = 0;
    this.overdriveRemaining = 0;
    this.gravityLockArmed = false;
    this.ballSaveRemaining = 0;
    this.targetsHitCount = 0;
    this.laserCombo = 0;
    this.tiltCount = 0;
    this.tiltCooldown = 0;
    this.tiltWarnTimer = 0;
    this.balls = [];
    this.nextBallId = 1;
    this.leftKeyPressed = false;
    this.rightKeyPressed = false;
    this.leftPointers.clear();
    this.rightPointers.clear();
    this.launchPointers.clear();
    this.launchKeyPressed = false;
    this.plungerCharge = 0;
    this.isChargingPlunger = false;
    this.animTime = 0;
    this.leftSlingFlash = 0;
    this.rightSlingFlash = 0;
    this.cyanTrackFlash = 0;
    this.magentaTrackFlash = 0;
    this.reactorPulse = 0;
    this.sensorCooldowns.clear();
    this.tickerTimer = 0;
  }

  private cleanup(): void {
    this.scale.off("resize", this.boundOnResize);
    document.removeEventListener("fullscreenchange", this.boundOnFullscreenChange);
    document.removeEventListener("webkitfullscreenchange", this.boundOnFullscreenChange);
    this.input.removeAllListeners();
    this.input.keyboard?.removeAllListeners();
    this.audio.dispose();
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
    // Extended obsidian circuit-board base filling any viewport aspect ratio (zero black bars)
    this.add
      .tileSprite(NG_GAME_WIDTH / 2, NG_GAME_HEIGHT / 2, NG_GAME_WIDTH + 4000, NG_GAME_HEIGHT + 4000, "ng-circuit-tile")
      .setDepth(-2);

    const frame = this.add.graphics().setDepth(-1);
    frame.lineStyle(3, NG_COLORS.magenta, 0.35);
    frame.strokeRoundedRect(-10, -10, NG_GAME_WIDTH + 20, NG_GAME_HEIGHT + 20, 14);
    frame.lineStyle(2, NG_COLORS.cyan, 0.22);
    frame.strokeRoundedRect(-22, -22, NG_GAME_WIDTH + 44, NG_GAME_HEIGHT + 44, 18);

    // Main cabinet circuit floor
    this.add.tileSprite(NG_GAME_WIDTH / 2, NG_GAME_HEIGHT / 2, NG_GAME_WIDTH, NG_GAME_HEIGHT, "ng-circuit-tile").setDepth(0);

    const g = this.add.graphics().setDepth(1);

    // Outer sleek dark metallic rails
    g.fillStyle(0x090b16, 1);
    g.fillRect(0, 0, 14, NG_GAME_HEIGHT);
    g.fillRect(NG_GAME_WIDTH - 14, 0, 14, NG_GAME_HEIGHT);
    g.lineStyle(2, 0x312e81, 0.7);
    g.strokeRect(1, 1, NG_GAME_WIDTH - 2, NG_GAME_HEIGHT - 2);

    // Backglass container (y: 8..168)
    g.fillStyle(0x050610, 0.96);
    g.fillRoundedRect(12, 8, NG_GAME_WIDTH - 24, 158, 10);
    g.lineStyle(2, NG_COLORS.magenta, 0.75);
    g.strokeRoundedRect(12, 8, NG_GAME_WIDTH - 24, 158, 10);
    g.lineStyle(1, NG_COLORS.cyan, 0.45);
    g.strokeRoundedRect(16, 12, NG_GAME_WIDTH - 32, 150, 8);

    // Left title chamfered cybernetic frame (NEON GRAVITY)
    this.drawChamferedBox(g, 22, 18, 286, 86, 12, 0x090a1a, NG_COLORS.magenta, NG_COLORS.cyan);

    // Right score HUD chamfered frame (SCORE / MULTIPLIER / BALL / CREDITS)
    this.drawChamferedBox(g, 320, 18, 198, 118, 12, 0x090a1a, NG_COLORS.cyan, NG_COLORS.violet);

    // Playfield base dark translucent glass
    g.fillStyle(0x040610, 0.72);
    g.fillRect(18, 174, NG_GAME_WIDTH - 36, 682);

    // Decorative cybernetic PCB traces on playfield floor
    g.lineStyle(1.5, NG_COLORS.cyan, 0.16);
    for (let i = 0; i < 6; i++) {
      const lx = 58 + i * 76;
      g.lineBetween(lx, 220, lx, 820);
    }
    g.lineStyle(1.5, NG_COLORS.magenta, 0.14);
    for (let j = 0; j < 6; j++) {
      const ly = 260 + j * 96;
      g.lineBetween(34, ly, 464, ly);
    }

    // Subtle hexagonal floor motifs
    const hexFloorSpots = [
      { x: 162, y: 368, r: 22 },
      { x: 332, y: 368, r: 22 },
      { x: 146, y: 654, r: 18 },
      { x: 346, y: 654, r: 18 },
      { x: 246, y: 682, r: 24 }
    ];
    for (const h of hexFloorSpots) {
      this.strokeHexagon(g, h.x, h.y, h.r, NG_COLORS.violet, 0.24, 1.5);
      this.strokeHexagon(g, h.x, h.y, h.r * 0.58, NG_COLORS.cyan, 0.18, 1);
    }

    // Playfield outer curved arch & walls
    g.lineStyle(4, NG_COLORS.cyan, 0.75);
    g.beginPath();
    for (let i = 0; i <= 36; i++) {
      const a = -Math.PI + (Math.PI * i) / 36;
      const x = NG_PLAYFIELD.archCenterX + Math.cos(a) * NG_PLAYFIELD.archRx;
      const y = NG_PLAYFIELD.archCenterY + Math.sin(a) * NG_PLAYFIELD.archRy;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();

    // Outer left wall, divider wall, shooter lane wall
    g.lineStyle(4, NG_COLORS.violetBright, 0.85);
    g.lineBetween(NG_PLAYFIELD.leftWallX, 300, NG_PLAYFIELD.leftWallX, 742);
    g.lineBetween(NG_PLAYFIELD.leftWallX, 742, 182, 845);

    g.lineStyle(4, NG_COLORS.magenta, 0.85);
    g.lineBetween(NG_PLAYFIELD.dividerX, 296, NG_PLAYFIELD.dividerX, 854);
    g.lineBetween(NG_PLAYFIELD.dividerX - 5, 742, 310, 845);

    g.lineStyle(4, NG_COLORS.cyan, 0.75);
    g.lineBetween(NG_PLAYFIELD.rightWallX, 296, NG_PLAYFIELD.rightWallX, 854);

    // Inlane metallic cyan/magenta guide rails
    g.lineStyle(4, NG_COLORS.cyan, 0.9);
    g.lineBetween(66, 650, 66, 726);
    g.lineBetween(66, 726, 150, 778);
    g.lineStyle(4, NG_COLORS.magenta, 0.9);
    g.lineBetween(426, 650, 426, 726);
    g.lineBetween(426, 726, 342, 778);

    // Playfield cybernetic callout boxes: LASER GUIDANCE ACTIVE (left) & TARGET LOCKED (right)
    this.drawChamferedBox(g, 108, 498, 90, 28, 6, 0x071022, NG_COLORS.cyan, NG_COLORS.cyan);
    this.drawChamferedBox(g, 306, 514, 78, 30, 6, 0x16091e, NG_COLORS.magenta, NG_COLORS.magenta);
    // CORE REACTOR label frame beneath center reactor
    this.drawChamferedBox(g, 206, 480, 80, 24, 5, 0x0c0b1e, NG_COLORS.magentaBright, NG_COLORS.cyan);

    // Lower apron background (y: 854..956)
    g.fillStyle(0x060712, 0.96);
    g.fillRect(10, 854, NG_GAME_WIDTH - 20, 102);
    g.lineStyle(2, NG_COLORS.violet, 0.75);
    g.lineBetween(10, 854, NG_GAME_WIDTH - 10, 854);

    // 3 Bottom Control Panels matching Neon Gravity image:
    this.drawChamferedBox(g, 16, 862, 162, 86, 10, 0x080c1c, NG_COLORS.cyan, NG_COLORS.violet);
    this.drawChamferedBox(g, 186, 862, 168, 86, 10, 0x0b0a1f, NG_COLORS.magenta, NG_COLORS.cyan);
    this.drawChamferedBox(g, 362, 862, 162, 86, 10, 0x080c1c, NG_COLORS.magenta, NG_COLORS.cyan);

    // Static playfield labels
    this.add
      .text(246, 492, "CORE REACTOR", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#f472b6"
      })
      .setOrigin(0.5)
      .setDepth(3);

    this.hudLaserBadgeText = this.add
      .text(153, 512, "LASER GUIDANCE\nACTIVE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        align: "center",
        color: "#67e8f9"
      })
      .setOrigin(0.5)
      .setDepth(3);

    this.hudTargetBadgeText = this.add
      .text(345, 529, "TARGET\nLOCKED", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        align: "center",
        color: "#f472b6"
      })
      .setOrigin(0.5)
      .setDepth(3);

    for (const node of HOLO_NODES) {
      this.add
        .text(node.x, node.y + 27, node.label, {
          fontFamily: "Orbitron, system-ui, sans-serif",
          fontSize: "8.5px",
          fontStyle: "bold",
          color: node.id === "holo_lock" ? "#e879f9" : "#67e8f9"
        })
        .setOrigin(0.5)
        .setDepth(4);
    }
  }

  private drawChamferedBox(
    g: Phaser.GameObjects.Graphics,
    x: number,
    y: number,
    w: number,
    h: number,
    cut: number,
    fillColor: number,
    strokeColor: number,
    accentColor: number
  ): void {
    const pts = [
      { x: x + cut, y },
      { x: x + w - cut, y },
      { x: x + w, y: y + cut },
      { x: x + w, y: y + h - cut },
      { x: x + w - cut, y: y + h },
      { x: x + cut, y: y + h },
      { x, y: y + h - cut },
      { x, y: y + cut }
    ];
    g.fillStyle(fillColor, 0.92);
    g.fillPoints(pts, true);
    g.lineStyle(1.8, strokeColor, 0.85);
    g.strokePoints(pts, true);
    g.lineStyle(1, accentColor, 0.35);
    g.lineBetween(x + cut + 4, y + 3, x + w - cut - 4, y + 3);
  }

  private strokeHexagon(
    g: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    r: number,
    color: number,
    alpha: number,
    lineWidth = 2,
    rotOffset = -Math.PI / 2
  ): void {
    g.lineStyle(lineWidth, color, alpha);
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = rotOffset + (i * Math.PI) / 3;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.strokePath();
  }

  private fillHexagon(
    g: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    r: number,
    color: number,
    alpha: number,
    rotOffset = -Math.PI / 2
  ): void {
    const pts: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < 6; i++) {
      const a = rotOffset + (i * Math.PI) / 3;
      pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
    }
    g.fillStyle(color, alpha);
    g.fillPoints(pts, true);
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
      category = NG_CAT_WALL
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
          mask: NG_CAT_BALL
        }
      });
    };

    // 1. Curved top arch (26 smooth zero-friction segments)
    const archSteps = 26;
    let prevX = 0;
    let prevY = 0;
    for (let i = 0; i <= archSteps; i++) {
      const a = -Math.PI + (Math.PI * i) / archSteps;
      const x = NG_PLAYFIELD.archCenterX + Math.cos(a) * NG_PLAYFIELD.archRx;
      const y = NG_PLAYFIELD.archCenterY + Math.sin(a) * NG_PLAYFIELD.archRy;
      if (i > 0) {
        addSegment(prevX, prevY, x, y, 14, "wall", 0.48);
      }
      prevX = x;
      prevY = y;
    }

    // 2. Outer walls & shooter lane walls
    addSegment(NG_PLAYFIELD.leftWallX - 5, 295, NG_PLAYFIELD.leftWallX - 5, 745, 12, "wall", 0.55);
    addSegment(NG_PLAYFIELD.leftWallX - 2, 742, 182, 845, 12, "wall", 0.45);

    addSegment(NG_PLAYFIELD.dividerX, 295, NG_PLAYFIELD.dividerX, 858, 10, "wall", 0.5);
    addSegment(NG_PLAYFIELD.dividerX - 5, 742, 310, 845, 12, "wall", 0.45);

    addSegment(NG_PLAYFIELD.rightWallX + 5, 295, NG_PLAYFIELD.rightWallX + 5, 860, 12, "wall", 0.45);
    addSegment(NG_PLAYFIELD.dividerX, 848, NG_PLAYFIELD.rightWallX + 8, 848, 14, "shooter_floor", 0.25);

    // 3. One-way gate at top of shooter lane
    addSegment(NG_PLAYFIELD.dividerX, 296, 460, 224, 10, "oneway_gate", 0.5, NG_CAT_ONEWAY_GATE);

    // 4. Proven zero-stuck inlane guide rails + sloped caps (NO blocking side-lane posts)
    addSegment(66, 650, 66, 726, 8, "wall", 0.45);
    addSegment(66, 726, 150, 778, 8, "wall", 0.35);
    addSegment(426, 650, 426, 726, 8, "wall", 0.45);
    addSegment(426, 726, 342, 778, 8, "wall", 0.35);
    addSegment(60, 657, 74, 650, 6, "wall", 0.45);
    addSegment(418, 650, 432, 657, 6, "wall", 0.45);

    // 5. Left & Right Slingshots (proven 32px+ clearance behind them)
    addSegment(106, 622, 106, 696, 8, "wall", 0.5);
    addSegment(106, 696, 158, 722, 8, "wall", 0.5);
    addSegment(106, 622, 158, 722, 10, "slingshot_left", 1.15);

    addSegment(386, 622, 386, 696, 8, "wall", 0.5);
    addSegment(386, 696, 334, 722, 8, "wall", 0.5);
    addSegment(386, 622, 334, 722, 10, "slingshot_right", 1.15);

    // 6. 3 Holographic Upper Nodes (pop-bumper pedestals)
    this.holoNodes = HOLO_NODES.map((def) => {
      const body = this.matter.add.circle(def.x, def.y, def.radius, {
        isStatic: true,
        restitution: 1.15,
        friction: 0,
        frictionStatic: 0,
        label: def.id,
        collisionFilter: { category: NG_CAT_BUMPER, mask: NG_CAT_BALL }
      });
      return { def, body, lit: false, flash: 0 };
    });

    // 7. 6 Hexagonal Plasma Bumpers
    this.hexBumpers = HEX_BUMPERS.map((def) => {
      const body = this.matter.add.circle(def.x, def.y, def.radius, {
        isStatic: true,
        restitution: 1.12,
        friction: 0,
        frictionStatic: 0,
        label: def.id,
        collisionFilter: { category: NG_CAT_BUMPER, mask: NG_CAT_BALL }
      });
      return { def, body, flash: 0 };
    });

    // 8. 9 Cybernetic Wall Targets
    this.targets = NG_TARGETS.map((def) => {
      const body = this.matter.add.rectangle(def.x, def.y, def.width, def.height, {
        isStatic: true,
        angle: Phaser.Math.DegToRad(def.angle),
        restitution: 0.85,
        friction: 0,
        frictionStatic: 0,
        label: "target_" + def.id,
        collisionFilter: { category: NG_CAT_TARGET, mask: NG_CAT_BALL }
      });
      return { def, body, lit: false, flash: 0 };
    });

    // 9. Kinematic Flippers
    this.leftFlipper = this.createFlipper("left", NG_FLIPPERS.left);
    this.rightFlipper = this.createFlipper("right", NG_FLIPPERS.right);
  }

  private createFlipper(side: "left" | "right", cfg: typeof NG_FLIPPERS.left): FlipperState {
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
      collisionFilter: { category: NG_CAT_FLIPPER, mask: NG_CAT_BALL }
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
    this.hudDynGfx = this.add.graphics().setDepth(11);

    this.sparkEmitter = this.add.particles(0, 0, "ng-spark", {
      speed: { min: 45, max: 195 },
      scale: { start: 0.65, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: { min: 180, max: 420 },
      blendMode: "ADD",
      emitting: false
    });
    this.sparkEmitter.setDepth(12);
  }

  private buildBackglassHUD(): void {
    this.add
      .text(36, 30, "NEON GRAVITY", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "27px",
        fontStyle: "bold italic",
        color: "#f472b6",
        stroke: "#22d3ee",
        strokeThickness: 2
      })
      .setDepth(10);

    this.add
      .text(38, 66, "// QUANTUM PINBALL SYSTEM", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10.5px",
        fontStyle: "bold",
        color: "#67e8f9"
      })
      .setDepth(10);

    this.add
      .text(22, 112, "MODEL: NG-7X", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#c084fc"
      })
      .setDepth(10);

    this.muteBtnText = this.add
      .text(226, 110, "SFX ON", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#22d3ee",
        backgroundColor: "#0f172a",
        padding: { x: 6, y: 3 }
      })
      .setDepth(12)
      .setInteractive({ useHandCursor: true });

    this.muteBtnText.on("pointerdown", () => {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.muteBtnText.setText(muted ? "SFX OFF" : "SFX ON");
      this.muteBtnText.setColor(muted ? "#94a3b8" : "#22d3ee");
    });

    this.fullscreenBtnText = this.add
      .text(285, 109, "⛶", {
        fontFamily: "system-ui, sans-serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f472b6",
        backgroundColor: "#0f172a",
        padding: { x: 7, y: 2 }
      })
      .setDepth(12)
      .setInteractive({ useHandCursor: true });

    this.fullscreenBtnText.on("pointerdown", () => {
      this.toggleFullscreen();
    });

    // TABLES: return to the arcade hub
    const tablesBtn = this.add
      .text(119, 110, "◀ TABLES", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#fbcfe8",
        backgroundColor: "#1e1033",
        padding: { x: 6, y: 3 }
      })
      .setDepth(40)
      .setInteractive({ useHandCursor: true });
    tablesBtn.on("pointerdown", () => returnToHub(this));

    this.add
      .text(334, 24, "SCORE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#94a3b8"
      })
      .setDepth(10);

    this.hudBestText = this.add
      .text(508, 24, "BEST 0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "9px",
        color: "#c084fc"
      })
      .setOrigin(1, 0)
      .setDepth(10);

    this.hudScoreText = this.add
      .text(334, 38, "0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#f8fafc",
        stroke: "#22d3ee",
        strokeThickness: 1
      })
      .setDepth(10);

    this.add
      .text(334, 72, "MULTIPLIER", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#94a3b8"
      })
      .setDepth(10);

    this.hudMultText = this.add
      .text(508, 69, "1.0x", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(1, 0)
      .setDepth(10);

    this.hudBallText = this.add
      .text(334, 114, "BALL 1/3", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10.5px",
        fontStyle: "bold",
        color: "#e2e8f0"
      })
      .setDepth(10);

    this.hudCreditsText = this.add
      .text(508, 114, "CREDITS 3", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10.5px",
        fontStyle: "bold",
        color: "#f472b6"
      })
      .setOrigin(1, 0)
      .setDepth(10);

    this.hudTickerText = this.add
      .text(NG_GAME_WIDTH / 2, 150, "// QUANTUM SYSTEM ONLINE — LAUNCH BALL", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10.5px",
        fontStyle: "bold",
        color: "#67e8f9"
      })
      .setOrigin(0.5)
      .setDepth(10);
  }

  private buildApronHUD(): void {
    this.add
      .text(28, 870, "TABLE STATUS", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#94a3b8"
      })
      .setDepth(10);

    this.hudStatusText = this.add
      .text(28, 884, "STABLE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#22d3ee"
      })
      .setDepth(10);

    this.add
      .text(168, 870, "◀ L FLIP", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#c084fc"
      })
      .setOrigin(1, 0)
      .setDepth(10);

    this.add
      .text(270, 868, "SYSTEM CONTROL", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#e2e8f0"
      })
      .setOrigin(0.5, 0)
      .setDepth(10);

    this.hudLaunchSubText = this.add
      .text(270, 935, "HOLD TO LAUNCH", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8px",
        fontStyle: "bold",
        color: "#67e8f9"
      })
      .setOrigin(0.5)
      .setDepth(10);

    this.add
      .text(374, 870, "ENERGY LEVEL", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "9px",
        fontStyle: "bold",
        color: "#94a3b8"
      })
      .setDepth(10);

    this.add
      .text(514, 870, "R FLIP ▶", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "8.5px",
        fontStyle: "bold",
        color: "#22d3ee"
      })
      .setOrigin(1, 0)
      .setDepth(10);

    this.hudEnergyText = this.add
      .text(514, 914, "0%", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#38bdf8"
      })
      .setOrigin(1, 0.5)
      .setDepth(10);
  }

  private buildOverlays(): void {
    this.titleOverlay = this.add.container(0, 0).setDepth(30);
    const dim = this.add.rectangle(NG_GAME_WIDTH / 2, NG_GAME_HEIGHT / 2, NG_GAME_WIDTH, NG_GAME_HEIGHT, 0x03040a, 0.72);
    const card = this.add.graphics();
    this.drawChamferedBox(card, 58, 290, 424, 336, 18, 0x080a1a, NG_COLORS.magenta, NG_COLORS.cyan);

    const t1 = this.add
      .text(NG_GAME_WIDTH / 2, 342, "NEON GRAVITY", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "36px",
        fontStyle: "bold italic",
        color: "#f472b6",
        stroke: "#22d3ee",
        strokeThickness: 2.5
      })
      .setOrigin(0.5);

    const t2 = this.add
      .text(NG_GAME_WIDTH / 2, 378, "// QUANTUM PINBALL SYSTEM  •  MODEL: NG-7X", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "10.5px",
        fontStyle: "bold",
        color: "#67e8f9"
      })
      .setOrigin(0.5);

    const features = this.add
      .text(
        NG_GAME_WIDTH / 2,
        452,
        "• Light all 3 HOLOGRAPHIC NODES for ZERO-G MULTIBALL\n• Charge CORE REACTOR to 100% for 2X OVERDRIVE\n• Ride DUAL LASER TRACKS for combo multipliers\n• Tap Left/Right screen to flip  •  Hold center to launch",
        {
          fontFamily: "system-ui, sans-serif",
          fontSize: "12px",
          align: "center",
          lineSpacing: 7,
          color: "#cbd5e1"
        }
      )
      .setOrigin(0.5);

    const startBtnBg = this.add.graphics();
    this.drawChamferedBox(startBtnBg, 146, 532, 248, 56, 12, 0x160a2e, NG_COLORS.cyan, NG_COLORS.magenta);

    const startBtnText = this.add
      .text(NG_GAME_WIDTH / 2, 560, "TAP TO PLAY", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#f8fafc"
      })
      .setOrigin(0.5);

    const startHit = this.add
      .rectangle(NG_GAME_WIDTH / 2, 560, 260, 64, 0xffffff, 0)
      .setInteractive({ useHandCursor: true });

    startHit.on("pointerdown", () => {
      this.startNewGame();
    });

    this.titleOverlay.add([dim, card, t1, t2, features, startBtnBg, startBtnText, startHit]);

    this.gameOverOverlay = this.add.container(0, 0).setDepth(30).setVisible(false);
    const goDim = this.add.rectangle(NG_GAME_WIDTH / 2, NG_GAME_HEIGHT / 2, NG_GAME_WIDTH, NG_GAME_HEIGHT, 0x03040a, 0.78);
    const goCard = this.add.graphics();
    this.drawChamferedBox(goCard, 72, 310, 396, 290, 16, 0x090a1c, NG_COLORS.magenta, NG_COLORS.cyan);

    const goTitle = this.add
      .text(NG_GAME_WIDTH / 2, 360, "SYSTEM OFFLINE", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#f472b6"
      })
      .setOrigin(0.5);

    this.gameOverScoreText = this.add
      .text(NG_GAME_WIDTH / 2, 416, "FINAL SCORE: 0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "19px",
        fontStyle: "bold",
        color: "#f8fafc"
      })
      .setOrigin(0.5);

    this.gameOverBestText = this.add
      .text(NG_GAME_WIDTH / 2, 452, "BEST: 0", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "13px",
        color: "#67e8f9"
      })
      .setOrigin(0.5);

    const retryBg = this.add.graphics();
    this.drawChamferedBox(retryBg, 152, 502, 236, 54, 12, 0x160a2e, NG_COLORS.cyan, NG_COLORS.magenta);

    const retryText = this.add
      .text(NG_GAME_WIDTH / 2, 529, "PLAY AGAIN", {
        fontFamily: "Orbitron, system-ui, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#f8fafc"
      })
      .setOrigin(0.5);

    const retryHit = this.add
      .rectangle(NG_GAME_WIDTH / 2, 529, 248, 62, 0xffffff, 0)
      .setInteractive({ useHandCursor: true });

    retryHit.on("pointerdown", () => {
      this.startNewGame();
    });

    this.gameOverOverlay.add([
      goDim,
      goCard,
      goTitle,
      this.gameOverScoreText,
      this.gameOverBestText,
      retryBg,
      retryText,
      retryHit
    ]);
  }

  private setupInputs(): void {
    this.input.addPointer(3);

    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      this.audio.unlock();
      if (this.phase !== "playing") return;

      const world = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      // Ignore SFX + fullscreen button region
      if (world.y < 145 && world.x > 104 && world.x < 318) return;

      // Center SYSTEM CONTROL button -> Launch / Nudge
      if (world.y >= 845 && world.x >= 184 && world.x <= 356) {
        if (this.hasBallInShooter()) {
          this.launchPointers.add(pointer.id);
          this.isChargingPlunger = true;
        } else {
          this.nudgeTable();
        }
        return;
      }

      // Shooter lane direct hold
      if (world.x > NG_PLAYFIELD.dividerX && world.y > 680 && this.hasBallInShooter()) {
        this.launchPointers.add(pointer.id);
        this.isChargingPlunger = true;
        return;
      }

      // Full-screen left / right halves for independent flippers
      if (world.x < NG_GAME_WIDTH / 2) {
        this.leftPointers.add(pointer.id);
      } else {
        this.rightPointers.add(pointer.id);
      }
      this.syncFlipperInput();
    });

    const releasePointer = (pointer: Phaser.Input.Pointer) => {
      if (this.launchPointers.has(pointer.id)) {
        this.launchPointers.delete(pointer.id);
        if (this.launchPointers.size === 0 && !this.launchKeyPressed && this.isChargingPlunger) {
          this.releasePlunger();
        }
      }
      this.leftPointers.delete(pointer.id);
      this.rightPointers.delete(pointer.id);
      this.syncFlipperInput();
    };

    this.input.on("pointerup", releasePointer);
    this.input.on("pointerupoutside", releasePointer);
    this.input.on("pointercancel", releasePointer);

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
          this.leftKeyPressed = true;
          this.syncFlipperInput();
        } else if (ev.code === "ArrowRight" || ev.code === "KeyD" || ev.code === "Slash") {
          this.rightKeyPressed = true;
          this.syncFlipperInput();
        } else if (ev.code === "Space" || ev.code === "ArrowDown" || ev.code === "Enter") {
          if (this.hasBallInShooter()) {
            this.launchKeyPressed = true;
            this.isChargingPlunger = true;
          }
        } else if (ev.code === "ArrowUp" || ev.code === "KeyW") {
          this.nudgeTable();
        }
      });

      kb.on("keyup", (ev: KeyboardEvent) => {
        if (ev.code === "ArrowLeft" || ev.code === "KeyA" || ev.code === "KeyZ") {
          this.leftKeyPressed = false;
          this.syncFlipperInput();
        } else if (ev.code === "ArrowRight" || ev.code === "KeyD" || ev.code === "Slash") {
          this.rightKeyPressed = false;
          this.syncFlipperInput();
        } else if (ev.code === "Space" || ev.code === "ArrowDown" || ev.code === "Enter") {
          this.launchKeyPressed = false;
          if (this.launchPointers.size === 0 && this.isChargingPlunger) {
            this.releasePlunger();
          }
        }
      });
    }
  }

  private syncFlipperInput(): void {
    const wantLeft = this.leftKeyPressed || this.leftPointers.size > 0;
    const wantRight = this.rightKeyPressed || this.rightPointers.size > 0;

    if (wantLeft && !this.leftFlipper.pressed) this.audio.flipperUp();
    else if (!wantLeft && this.leftFlipper.pressed) this.audio.flipperDown();

    if (wantRight && !this.rightFlipper.pressed) this.audio.flipperUp();
    else if (!wantRight && this.rightFlipper.pressed) this.audio.flipperDown();

    this.leftFlipper.pressed = wantLeft;
    this.rightFlipper.pressed = wantRight;
  }

  private startNewGame(): void {
    this.audio.unlock();
    if (!this.fullscreenRequestedOnce) {
      this.fullscreenRequestedOnce = true;
      this.enterFullscreen();
    }

    this.clearAllBalls();
    this.phase = "playing";
    this.score = 0;
    this.ballNumber = 1;
    this.credits = Math.max(0, this.credits - 1);
    this.multiplier = 1.0;
    this.energyLevel = 0;
    this.overdriveRemaining = 0;
    this.gravityLockArmed = false;
    this.ballSaveRemaining = 0;
    this.targetsHitCount = 0;
    this.laserCombo = 0;
    this.tiltCount = 0;
    this.tiltWarnTimer = 0;
    this.plungerCharge = 0;
    this.isChargingPlunger = false;
    this.sensorCooldowns.clear();

    for (const h of this.holoNodes) {
      h.lit = false;
      h.flash = 0;
    }
    for (const b of this.hexBumpers) b.flash = 0;
    for (const t of this.targets) {
      t.lit = false;
      t.flash = 0;
    }

    this.titleOverlay.setVisible(false);
    this.gameOverOverlay.setVisible(false);
    this.spawnBallInShooter();
    this.setTicker(">> HOLD SYSTEM CONTROL OR SPACE TO LAUNCH <<", 3.5);
    this.updateHUD();
  }

  private spawnBallInShooter(): PinballEntity {
    return this.spawnBallAt(NG_PLAYFIELD.shooterCenterX, NG_PLAYFIELD.shooterRestY, false);
  }

  private spawnBallAt(x: number, y: number, inPlay: boolean): PinballEntity {
    const id = this.nextBallId++;
    const mask = inPlay
      ? NG_CAT_WALL | NG_CAT_ONEWAY_GATE | NG_CAT_FLIPPER | NG_CAT_BUMPER | NG_CAT_TARGET | NG_CAT_BALL
      : NG_CAT_WALL | NG_CAT_FLIPPER | NG_CAT_BUMPER | NG_CAT_TARGET | NG_CAT_BALL;

    const body = this.matter.add.circle(x, y, NG_BALL_RADIUS, {
      restitution: 0.55,
      friction: 0,
      frictionStatic: 0,
      frictionAir: 0.0018,
      density: 0.0045,
      label: "ball_" + id,
      collisionFilter: {
        category: NG_CAT_BALL,
        mask
      }
    });

    const sprite = this.add.image(x, y, "ng-ball").setDepth(9).setScale(0.95);
    const trailGfx = this.add.graphics().setDepth(7);

    const entity: PinballEntity = {
      id,
      body,
      sprite,
      trailGfx,
      trail: [],
      inPlay,
      lockTimer: 0,
      lockCooldown: 0,
      stuckTimer: 0,
      anchorX: x,
      anchorY: y
    };
    this.balls.push(entity);
    return entity;
  }

  private clearAllBalls(): void {
    for (const b of this.balls) {
      this.matter.world.remove(b.body);
      b.sprite.destroy();
      b.trailGfx.destroy();
    }
    this.balls = [];
  }

  private hasBallInShooter(): boolean {
    return this.balls.some((b) => !b.inPlay && b.body.position.x > NG_PLAYFIELD.dividerX - 4);
  }

  private releasePlunger(): void {
    this.isChargingPlunger = false;
    const power = Math.max(0.38, Math.min(1, this.plungerCharge));
    this.plungerCharge = 0;

    const shooterBall = this.balls.find((b) => !b.inPlay && b.body.position.x > NG_PLAYFIELD.dividerX - 4);
    if (!shooterBall) return;

    const launchVy = -(17.5 + power * 9.5);
    const launchVx = (Math.random() - 0.5) * 0.4;
    this.matter.body.setVelocity(shooterBall.body, { x: launchVx, y: launchVy });
    this.audio.plungerLaunch(power);
    this.emitSparks(NG_PLAYFIELD.shooterCenterX, NG_PLAYFIELD.shooterRestY, NG_COLORS.cyan, 16);
    this.setTicker(">> QUANTUM LAUNCH ENGAGED <<", 1.8);
  }

  private nudgeTable(): void {
    if (this.phase !== "playing" || this.tiltCooldown > 0) return;
    this.tiltCooldown = 0.55;
    this.tiltCount++;
    this.tiltWarnTimer = 1.4;
    this.audio.nudge();
    this.cameras.main.shake(90, 0.006);

    const dirX = Math.random() < 0.5 ? -2.8 : 2.8;
    for (const b of this.balls) {
      if (b.inPlay && b.lockTimer <= 0) {
        this.matter.body.setVelocity(b.body, {
          x: b.body.velocity.x + dirX,
          y: b.body.velocity.y - 3.0
        });
      }
    }
    this.setTicker(">> GRAVITY NUDGE! <<", 1.2);
  }

  private setupCollisions(): void {
    this.matter.world.on("collisionstart", (event: Phaser.Physics.Matter.Events.CollisionStartEvent) => {
      if (this.phase !== "playing") return;
      for (const pair of event.pairs) {
        const a = pair.bodyA as MatterJS.BodyType;
        const b = pair.bodyB as MatterJS.BodyType;
        const ballA = this.balls.find((ent) => ent.body === a);
        const ballB = this.balls.find((ent) => ent.body === b);
        if (ballA && !ballB) {
          this.handleBallCollision(ballA, b);
        } else if (ballB && !ballA) {
          this.handleBallCollision(ballB, a);
        }
      }
    });
  }

  private handleBallCollision(ball: PinballEntity, other: MatterJS.BodyType): void {
    const label = other.label;

    // 1. 3 Holographic Upper Nodes
    if (label.startsWith("holo_")) {
      const idx = this.holoNodes.findIndex((n) => n.def.id === label);
      const node = this.holoNodes[idx];
      if (node) {
        node.flash = 1;
        this.deflectOffRoundBumper(ball, node.def.x, node.def.y, 13.8);
        this.addScore(node.def.score);
        this.bumpEnergy(6);
        this.audio.holoNodeHit(idx);
        this.emitSparks(node.def.x, node.def.y, node.def.color, 14);

        if (!node.lit) {
          node.lit = true;
          const litCount = this.holoNodes.filter((n) => n.lit).length;
          if (litCount === 3 && !this.gravityLockArmed) {
            this.gravityLockArmed = true;
            this.multiplier = Math.min(8.0, Number((this.multiplier + 0.5).toFixed(1)));
            this.setTicker(">> GRAVITY LOCK ARMED! HIT RIGHT NODE FOR MULTIBALL <<", 2.8);
          } else {
            this.setTicker(">> " + node.def.label + " ONLINE (" + litCount + "/3) <<", 1.6);
          }
        } else if (node.def.id === "holo_lock" && this.gravityLockArmed && ball.lockCooldown <= 0) {
          this.triggerGravityLock(ball);
        } else if (node.def.id === "holo_boost") {
          this.setTicker(">> HYPER BOOST +25K <<", 1.3);
        }
        this.updateHUD();
      }
      return;
    }

    // 2. Hexagonal Plasma Bumpers
    if (label.startsWith("hex_")) {
      const idx = this.hexBumpers.findIndex((h) => h.def.id === label);
      const hex = this.hexBumpers[idx];
      if (hex) {
        hex.flash = 1;
        this.deflectOffRoundBumper(ball, hex.def.x, hex.def.y, 13.2);
        this.addScore(hex.def.score);
        this.bumpEnergy(4);
        this.audio.hexBumperHit(idx);
        this.emitSparks(hex.def.x, hex.def.y, hex.def.color, 12);
      }
      return;
    }

    // 3. Slingshots
    if (label === "slingshot_left") {
      this.leftSlingFlash = 1;
      this.matter.body.setVelocity(ball.body, { x: 11.5, y: -11.5 });
      this.addScore(15_000);
      this.bumpEnergy(3);
      this.audio.slingshotHit();
      this.emitSparks(120, 676, NG_COLORS.cyan, 14);
      return;
    }

    if (label === "slingshot_right") {
      this.rightSlingFlash = 1;
      this.matter.body.setVelocity(ball.body, { x: -11.5, y: -11.5 });
      this.addScore(15_000);
      this.bumpEnergy(3);
      this.audio.slingshotHit();
      this.emitSparks(372, 676, NG_COLORS.magenta, 14);
      return;
    }

    // 4. 9 Cybernetic Targets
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
        this.addScore(wasLit ? 10_000 : 35_000);
        this.bumpEnergy(5);
        this.audio.targetHit(this.targetsHitCount);
        this.emitSparks(target.def.x, target.def.y, target.def.color, 10);

        if (this.targetsHitCount >= NG_TARGETS.length) {
          this.targetsHitCount = 0;
          for (const t of this.targets) t.lit = false;
          this.multiplier = Math.min(8.0, Number((this.multiplier + 1.0).toFixed(1)));
          this.addScore(500_000);
          this.audio.overdriveFanfare();
          this.setTicker(">> QUANTUM BANK CLEARED! MULT " + this.multiplier.toFixed(1) + "x <<", 2.6);
        } else if (!wasLit) {
          this.setTicker(">> TARGET LOCKED (" + this.targetsHitCount + "/" + NG_TARGETS.length + ") <<", 1.4);
        }
        this.updateHUD();
      }
      return;
    }

    // 5. Active Flipper kick boost
    if (label === "flipper_left" && this.leftFlipper.isSwingingUp) {
      const rel = Phaser.Math.Clamp((ball.body.position.x - this.leftFlipper.pivotX) / this.leftFlipper.length, 0.15, 1);
      const vy = -(15.5 + rel * 7.5);
      const vx = (rel - 0.45) * 11 + ball.body.velocity.x * 0.25;
      this.matter.body.setVelocity(ball.body, { x: vx, y: vy });
      return;
    }

    if (label === "flipper_right" && this.rightFlipper.isSwingingUp) {
      const rel = Phaser.Math.Clamp((this.rightFlipper.pivotX - ball.body.position.x) / this.rightFlipper.length, 0.15, 1);
      const vy = -(15.5 + rel * 7.5);
      const vx = -(rel - 0.45) * 11 + ball.body.velocity.x * 0.25;
      this.matter.body.setVelocity(ball.body, { x: vx, y: vy });
    }
  }

  private deflectOffRoundBumper(ball: PinballEntity, bx: number, by: number, kick: number): void {
    const dx = ball.body.position.x - bx;
    const dy = ball.body.position.y - by;
    const dist = Math.max(1, Math.hypot(dx, dy));
    let nx = dx / dist;
    let ny = dy / dist;
    if (ny < -0.15) {
      const side = Math.abs(nx) > 0.08 ? Math.sign(nx) : ball.body.velocity.x >= 0 ? 1 : -1;
      nx = nx * 0.35 + side * 0.8 * 0.65;
      ny = ny * 0.35 + 0.6 * 0.65;
      const n = Math.max(0.001, Math.hypot(nx, ny));
      nx /= n;
      ny /= n;
    }
    this.matter.body.setVelocity(ball.body, { x: nx * kick, y: ny * kick });
  }

  private triggerGravityLock(ball: PinballEntity): void {
    this.gravityLockArmed = false;
    for (const h of this.holoNodes) h.lit = false;
    ball.lockTimer = 0.55;
    this.audio.gravityLockHum();
    this.addScore(250_000);
    this.multiplier = Math.min(8.0, Number((this.multiplier + 0.5).toFixed(1)));
    this.emitSparks(HOLO_NODES[2].x, HOLO_NODES[2].y, NG_COLORS.magenta, 24);
    this.setTicker(">> ZERO-G MULTIBALL ACTIVATED! <<", 3.0);

    if (this.balls.length < 3) {
      const extra = this.spawnBallAt(CORE_REACTOR_POS.x, CORE_REACTOR_POS.y, true);
      this.matter.body.setVelocity(extra.body, { x: -5.5, y: -9.5 });
      this.emitSparks(CORE_REACTOR_POS.x, CORE_REACTOR_POS.y, NG_COLORS.cyan, 20);
      this.ballSaveRemaining = Math.max(this.ballSaveRemaining, 10);
    }
    this.updateHUD();
  }

  private bumpEnergy(amount: number): void {
    if (this.overdriveRemaining > 0) return;
    this.energyLevel = Math.min(100, this.energyLevel + amount);
    if (this.energyLevel >= 100) {
      this.triggerHyperGravityOverdrive();
    }
  }

  private triggerHyperGravityOverdrive(): void {
    this.energyLevel = 100;
    this.overdriveRemaining = 12;
    this.reactorPulse = 1.5;
    this.audio.overdriveFanfare();
    this.addScore(350_000);
    this.emitSparks(CORE_REACTOR_POS.x, CORE_REACTOR_POS.y, NG_COLORS.magenta, 28);
    this.setTicker(">> HYPER-GRAVITY OVERDRIVE! 2X SCORING <<", 3.2);

    if (this.balls.length < 3) {
      const extra = this.spawnBallAt(CORE_REACTOR_POS.x, CORE_REACTOR_POS.y, true);
      this.matter.body.setVelocity(extra.body, { x: 5.5, y: -10.5 });
      this.ballSaveRemaining = Math.max(this.ballSaveRemaining, 10);
    }
    this.updateHUD();
  }

  private addScore(basePoints: number): void {
    const overdriveBonus = this.overdriveRemaining > 0 ? 2 : 1;
    const pts = Math.round(basePoints * this.multiplier * overdriveBonus);
    this.score += pts;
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

  private emitSparks(x: number, y: number, tint: number, count: number): void {
    this.sparkEmitter.setParticleTint(tint);
    this.sparkEmitter.explode(count, x, y);
  }

  public update(_time: number, delta: number): void {
    const dtSec = Math.min(delta / 1000, 0.05);
    this.animTime += dtSec;

    this.leftSlingFlash = Math.max(0, this.leftSlingFlash - dtSec * 4.5);
    this.rightSlingFlash = Math.max(0, this.rightSlingFlash - dtSec * 4.5);
    this.cyanTrackFlash = Math.max(0, this.cyanTrackFlash - dtSec * 2.2);
    this.magentaTrackFlash = Math.max(0, this.magentaTrackFlash - dtSec * 2.2);
    this.reactorPulse = Math.max(0, this.reactorPulse - dtSec * 2.4);
    this.tiltCooldown = Math.max(0, this.tiltCooldown - dtSec);
    this.tiltWarnTimer = Math.max(0, this.tiltWarnTimer - dtSec);

    for (const h of this.holoNodes) h.flash = Math.max(0, h.flash - dtSec * 3.8);
    for (const b of this.hexBumpers) b.flash = Math.max(0, b.flash - dtSec * 4.2);
    for (const t of this.targets) t.flash = Math.max(0, t.flash - dtSec * 4.0);

    for (const [k, v] of this.sensorCooldowns.entries()) {
      const next = v - dtSec;
      if (next <= 0) this.sensorCooldowns.delete(k);
      else this.sensorCooldowns.set(k, next);
    }

    if (this.tickerTimer > 0) {
      this.tickerTimer -= dtSec;
      if (this.tickerTimer <= 0 && this.phase === "playing") {
        this.hudTickerText.setText(
          this.overdriveRemaining > 0
            ? ">> OVERDRIVE ACTIVE: " + Math.ceil(this.overdriveRemaining) + "s <<"
            : this.gravityLockArmed
              ? ">> GRAVITY LOCK ARMED — HIT RIGHT HOLO NODE <<"
              : "// QUANTUM PINBALL SYSTEM  •  NG-7X"
        );
      }
    }

    if (this.phase === "playing") {
      if (this.ballSaveRemaining > 0) {
        this.ballSaveRemaining = Math.max(0, this.ballSaveRemaining - dtSec);
      }

      if (this.overdriveRemaining > 0) {
        this.overdriveRemaining = Math.max(0, this.overdriveRemaining - dtSec);
        this.energyLevel = Math.round((this.overdriveRemaining / 12) * 100);
        if (this.overdriveRemaining <= 0) {
          this.energyLevel = 0;
          this.setTicker("// OVERDRIVE COMPLETE — RECHARGE CORE", 2.0);
        }
      }

      if (this.isChargingPlunger) {
        this.plungerCharge = Math.min(1, this.plungerCharge + dtSec * 1.15);
      }

      const subSteps = 4;
      const subMs = (dtSec * 1000) / subSteps;
      for (let s = 0; s < subSteps; s++) {
        this.stepFlipper(this.leftFlipper);
        this.stepFlipper(this.rightFlipper);
        this.matter.world.step(subMs);
        this.clampBallSpeeds();
      }

      this.updateBallsAndSensors(dtSec);
      this.updateHUD();
    }

    this.renderDynamicPlayfield();
    this.renderFlippers();
    this.renderDynamicHUD();
  }

  private stepFlipper(fl: FlipperState): void {
    fl.prevRad = fl.currentRad;
    const target = fl.pressed ? fl.activeRad : fl.restRad;
    const speed = fl.pressed ? 0.34 : 0.2;
    const diff = target - fl.currentRad;
    if (Math.abs(diff) <= speed) {
      fl.currentRad = target;
    } else {
      fl.currentRad += Math.sign(diff) * speed;
    }

    const deltaRad = fl.currentRad - fl.prevRad;
    fl.isSwingingUp = fl.side === "left" ? deltaRad < -0.01 : deltaRad > 0.01;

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
      if (spd > NG_MAX_BALL_SPEED) {
        const s = NG_MAX_BALL_SPEED / spd;
        this.matter.body.setVelocity(b.body, { x: vx * s, y: vy * s });
      }
    }
  }

  private updateBallsAndSensors(dtSec: number): void {
    const drainedIds: number[] = [];

    for (const b of this.balls) {
      const pos = b.body.position;

      if (!b.inPlay && pos.x < 454 && pos.y < 330) {
        b.inPlay = true;
        b.body.collisionFilter.mask =
          NG_CAT_WALL | NG_CAT_ONEWAY_GATE | NG_CAT_FLIPPER | NG_CAT_BUMPER | NG_CAT_TARGET | NG_CAT_BALL;
        if (this.ballSaveRemaining <= 0 && this.balls.length === 1) {
          this.ballSaveRemaining = 18;
        }
      }

      if (b.lockCooldown > 0) b.lockCooldown = Math.max(0, b.lockCooldown - dtSec);

      if (b.lockTimer > 0) {
        b.lockTimer -= dtSec;
        const lockNode = HOLO_NODES[2];
        const spin = this.animTime * 8;
        this.matter.body.setPosition(b.body, {
          x: lockNode.x + Math.cos(spin) * 5,
          y: lockNode.y + Math.sin(spin) * 5
        });
        this.matter.body.setVelocity(b.body, { x: 0, y: 0 });
        if (b.lockTimer <= 0) {
          b.lockCooldown = 2.0;
          this.matter.body.setVelocity(b.body, { x: -10.5, y: 5.5 });
          this.emitSparks(lockNode.x, lockNode.y, NG_COLORS.cyan, 18);
        }
      } else if (b.inPlay) {
        if (Phaser.Math.Distance.Between(pos.x, pos.y, CORE_REACTOR_POS.x, CORE_REACTOR_POS.y) < CORE_REACTOR_POS.radius) {
          const key = "core_" + b.id;
          if (!this.sensorCooldowns.has(key)) {
            this.sensorCooldowns.set(key, 0.85);
            this.reactorPulse = 1;
            this.addScore(45_000);
            this.bumpEnergy(15);
            this.audio.coreReactorPulse();
            this.emitSparks(CORE_REACTOR_POS.x, CORE_REACTOR_POS.y, NG_COLORS.magenta, 14);
          }
        }

        for (let i = 0; i < CYAN_LASER_PATH.length; i += 2) {
          const pt = CYAN_LASER_PATH[i];
          if (Phaser.Math.Distance.Between(pos.x, pos.y, pt.x, pt.y) < 20) {
            const key = "cyan_" + b.id + "_" + i;
            if (!this.sensorCooldowns.has(key)) {
              this.sensorCooldowns.set(key, 0.55);
              this.cyanTrackFlash = 1;
              this.laserCombo++;
              this.addScore(12_000);
              this.bumpEnergy(2);
              this.audio.laserTrackZap(false);
              if (this.laserCombo % 5 === 0) {
                this.multiplier = Math.min(8.0, Number((this.multiplier + 0.2).toFixed(1)));
                this.setTicker(">> LASER GUIDANCE COMBO! MULT " + this.multiplier.toFixed(1) + "x <<", 1.5);
              }
            }
            break;
          }
        }

        for (let i = 0; i < MAGENTA_LASER_PATH.length; i += 2) {
          const pt = MAGENTA_LASER_PATH[i];
          if (Phaser.Math.Distance.Between(pos.x, pos.y, pt.x, pt.y) < 20) {
            const key = "mag_" + b.id + "_" + i;
            if (!this.sensorCooldowns.has(key)) {
              this.sensorCooldowns.set(key, 0.55);
              this.magentaTrackFlash = 1;
              this.laserCombo++;
              this.addScore(12_000);
              this.bumpEnergy(2);
              this.audio.laserTrackZap(true);
            }
            break;
          }
        }

        // Smart anti-stuck safeguard (leaves flipper cradles & lock states untouched)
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
          const towardCenter = pos.x < NG_PLAYFIELD.centerX ? 1 : -1;
          this.matter.body.setVelocity(b.body, { x: towardCenter * 4.2, y: 3.2 });
        }
      }

      b.sprite.setPosition(pos.x, pos.y);
      b.trail.push({ x: pos.x, y: pos.y });
      if (b.trail.length > 11) b.trail.shift();

      b.trailGfx.clear();
      for (let i = 1; i < b.trail.length; i++) {
        const p0 = b.trail[i - 1];
        const p1 = b.trail[i];
        const frac = i / b.trail.length;
        const color = i % 2 === 0 ? NG_COLORS.cyan : NG_COLORS.magenta;
        b.trailGfx.lineStyle(frac * 6.5, color, frac * 0.45);
        b.trailGfx.lineBetween(p0.x, p0.y, p1.x, p1.y);
      }

      if (pos.y > NG_PLAYFIELD.drainY && pos.x < NG_PLAYFIELD.dividerX) {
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
    const removed = this.balls.splice(idx, 1)[0];
    this.matter.world.remove(removed.body);
    removed.sprite.destroy();
    removed.trailGfx.destroy();

    if (this.balls.length > 0) {
      return;
    }

    if (this.ballSaveRemaining > 0) {
      this.ballSaveRemaining = 0;
      this.audio.ballSave();
      const saved = this.spawnBallInShooter();
      this.matter.body.setVelocity(saved.body, { x: 0, y: -23.5 });
      this.setTicker(">> QUANTUM BALL SAVE! AUTO-RELAUNCH <<", 2.2);
      this.updateHUD();
      return;
    }

    this.audio.ballDrain();
    if (this.ballNumber < this.maxBalls) {
      this.ballNumber++;
      this.multiplier = 1.0;
      this.overdriveRemaining = 0;
      this.spawnBallInShooter();
      this.setTicker(">> BALL " + this.ballNumber + " READY — HOLD TO LAUNCH <<", 2.6);
      this.updateHUD();
    } else {
      this.phase = "gameover";
      this.gameOverScoreText.setText("FINAL SCORE: " + this.score.toLocaleString());
      this.gameOverBestText.setText("BEST: " + this.highScore.toLocaleString());
      this.gameOverOverlay.setVisible(true);
      this.updateHUD();
    }
  }

  private renderDynamicPlayfield(): void {
    const g = this.dynamicGfx;
    g.clear();

    const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4);
    const overdriveGlow = this.overdriveRemaining > 0 ? 0.35 + 0.25 * Math.sin(this.animTime * 12) : 0;

    if (overdriveGlow > 0) {
      g.lineStyle(6, NG_COLORS.magenta, overdriveGlow);
      g.strokeRect(20, 178, NG_PLAYFIELD.dividerX - 22, 674);
    }

    // 1. Dual Laser Guidance Tracks
    this.drawLaserTrack(g, CYAN_LASER_PATH, NG_COLORS.cyan, 0.35 + this.cyanTrackFlash * 0.65, this.animTime * 1.4);
    this.drawLaserTrack(g, MAGENTA_LASER_PATH, NG_COLORS.magenta, 0.35 + this.magentaTrackFlash * 0.65, this.animTime * 1.4 + 0.5);

    // 2. CORE REACTOR Centerpiece
    const cr = CORE_REACTOR_POS;
    const rBoost = this.reactorPulse * 8 + overdriveGlow * 6;
    g.fillStyle(NG_COLORS.magenta, 0.1 + this.reactorPulse * 0.22);
    g.fillCircle(cr.x, cr.y, cr.radius + 10 + rBoost);
    g.lineStyle(3, NG_COLORS.cyan, 0.7 + pulse * 0.3);
    g.strokeCircle(cr.x, cr.y, cr.radius);
    g.lineStyle(2.5, NG_COLORS.magentaBright, 0.8 + this.reactorPulse * 0.2);
    g.strokeCircle(cr.x, cr.y, cr.radius * 0.7);
    g.lineStyle(2, NG_COLORS.violetBright, 0.75);
    g.strokeCircle(cr.x, cr.y, cr.radius * 0.42);
    g.fillStyle(NG_COLORS.white, 0.45 + pulse * 0.4);
    g.fillCircle(cr.x, cr.y, 5 + this.reactorPulse * 3);

    for (let i = 0; i < 3; i++) {
      const a0 = this.animTime * (this.overdriveRemaining > 0 ? 4.5 : 1.6) + (i * Math.PI * 2) / 3;
      g.lineStyle(3, i % 2 === 0 ? NG_COLORS.cyan : NG_COLORS.magenta, 0.85);
      g.beginPath();
      g.arc(cr.x, cr.y, cr.radius + 5, a0, a0 + 0.85, false);
      g.strokePath();
    }

    // 3. 3 Holographic Upper Nodes
    for (let i = 0; i < this.holoNodes.length; i++) {
      const h = this.holoNodes[i];
      const { x, y, holoY, radius, color, accent } = h.def;
      const litFactor = h.lit ? 1 : 0.45;
      const glow = Math.min(1, litFactor + h.flash * 0.7);

      g.fillStyle(0x0b0e20, 0.95);
      g.fillCircle(x, y, radius);
      g.lineStyle(3 + h.flash * 2, h.lit ? NG_COLORS.white : color, 0.95);
      g.strokeCircle(x, y, radius);
      g.lineStyle(2, accent, 0.85);
      g.strokeCircle(x, y, radius * 0.62);
      g.fillStyle(color, 0.55 + h.flash * 0.45);
      g.fillCircle(x, y, radius * 0.32);

      g.fillStyle(color, 0.12 + glow * 0.14);
      g.fillTriangle(x - 10, y - 6, x + 10, y - 6, x - 24, holoY + 10);
      g.fillTriangle(x + 10, y - 6, x + 24, holoY + 10, x - 24, holoY + 10);

      g.lineStyle(1, color, 0.32 + glow * 0.3);
      g.lineBetween(x - 7, y - 10, x - 14, holoY + 12);
      g.lineBetween(x, y - 12, x, holoY + 10);
      g.lineBetween(x + 7, y - 10, x + 14, holoY + 12);

      const hoverY = holoY + Math.sin(this.animTime * 2.6 + i * 1.4) * 3.5;
      const holoR = 23 + h.flash * 4;
      const rot = this.animTime * 0.65 * (i === 1 ? -1 : 1);
      this.fillHexagon(g, x, hoverY, holoR, color, 0.14 + glow * 0.16, rot);
      this.strokeHexagon(g, x, hoverY, holoR, h.lit ? NG_COLORS.white : color, 0.65 + glow * 0.35, 1.8, rot);
      this.strokeHexagon(g, x, hoverY, holoR * 0.65, accent, 0.5 + glow * 0.4, 1.2, -rot);
      g.lineStyle(1.4, color, 0.75);
      g.strokeCircle(x, hoverY, holoR * 0.36);

      if (h.def.id === "holo_lock" && this.gravityLockArmed) {
        g.lineStyle(2.5, NG_COLORS.magentaBright, 0.5 + pulse * 0.5);
        g.strokeCircle(x, y, radius + 7 + pulse * 4);
      }
    }

    // 4. Hexagonal Plasma Bumpers
    for (const hex of this.hexBumpers) {
      const { x, y, radius, color, accent, shape } = hex.def;
      const r = radius + hex.flash * 3;
      if (shape === "hex") {
        this.fillHexagon(g, x, y, r + 4, color, 0.18 + hex.flash * 0.35);
        this.fillHexagon(g, x, y, r, 0x0b0d22, 0.96);
        this.strokeHexagon(g, x, y, r, hex.flash > 0.3 ? NG_COLORS.white : color, 0.95, 2.5);
        this.strokeHexagon(g, x, y, r * 0.58, accent, 0.9, 1.6);
        g.fillStyle(color, 0.5 + hex.flash * 0.5);
        g.fillCircle(x, y, 4.5);
      } else {
        g.fillStyle(color, 0.2 + hex.flash * 0.35);
        g.fillCircle(x, y, r + 4);
        g.fillStyle(0x0b0d22, 0.96);
        g.fillCircle(x, y, r);
        g.lineStyle(2.5, hex.flash > 0.3 ? NG_COLORS.white : color, 0.95);
        g.strokeCircle(x, y, r);
        g.lineStyle(1.6, accent, 0.9);
        g.strokeCircle(x, y, r * 0.55);
      }
    }

    // 5. Cybernetic Targets
    for (const t of this.targets) {
      const { x, y, width, height, angle, color } = t.def;
      const rad = Phaser.Math.DegToRad(angle);
      const hw = width / 2;
      const hh = height / 2;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const pts = [
        { x: x + (-hw * cos - -hh * sin), y: y + (-hw * sin + -hh * cos) },
        { x: x + (hw * cos - -hh * sin), y: y + (hw * sin + -hh * cos) },
        { x: x + (hw * cos - hh * sin), y: y + (hw * sin + hh * cos) },
        { x: x + (-hw * cos - hh * sin), y: y + (-hw * sin + hh * cos) }
      ];
      g.fillStyle(t.lit || t.flash > 0 ? color : 0x1e293b, t.lit ? 0.95 : 0.75);
      g.fillPoints(pts, true);
      g.lineStyle(1.5, t.flash > 0.2 ? NG_COLORS.white : color, 0.95);
      g.strokePoints(pts, true);
    }

    // 6. Slingshots
    const drawSling = (pts: Array<{ x: number; y: number }>, color: number, flash: number) => {
      g.fillStyle(0x0d0d24, 0.92);
      g.fillPoints(pts, true);
      g.lineStyle(2.5 + flash * 2, flash > 0.25 ? NG_COLORS.white : color, 0.95);
      g.strokePoints(pts, true);
      g.fillStyle(color, 0.16 + flash * 0.45);
      g.fillPoints(pts, true);
    };
    drawSling(
      [
        { x: 106, y: 622 },
        { x: 106, y: 696 },
        { x: 158, y: 722 }
      ],
      NG_COLORS.cyan,
      this.leftSlingFlash
    );
    drawSling(
      [
        { x: 386, y: 622 },
        { x: 386, y: 696 },
        { x: 334, y: 722 }
      ],
      NG_COLORS.magenta,
      this.rightSlingFlash
    );

    // 7. Plunger coil visual in shooter lane
    const plungerPull = this.plungerCharge * 34;
    const plungerTopY = 826 + plungerPull;
    g.fillStyle(0x1e293b, 1);
    g.fillRoundedRect(NG_PLAYFIELD.shooterCenterX - 11, plungerTopY, 22, 16, 4);
    g.lineStyle(2, this.isChargingPlunger ? NG_COLORS.magentaBright : NG_COLORS.cyan, 0.95);
    g.strokeRoundedRect(NG_PLAYFIELD.shooterCenterX - 11, plungerTopY, 22, 16, 4);
    g.lineStyle(2, NG_COLORS.violetBright, 0.8);
    g.lineBetween(NG_PLAYFIELD.shooterCenterX, plungerTopY + 16, NG_PLAYFIELD.shooterCenterX, 852);
  }

  private drawLaserTrack(
    g: Phaser.GameObjects.Graphics,
    path: Array<{ x: number; y: number }>,
    color: number,
    intensity: number,
    phase: number
  ): void {
    g.lineStyle(10, color, 0.12 + intensity * 0.16);
    g.beginPath();
    path.forEach((p, idx) => (idx === 0 ? g.moveTo(p.x, p.y) : g.lineTo(p.x, p.y)));
    g.strokePath();

    g.lineStyle(2.8, color, 0.45 + intensity * 0.55);
    g.beginPath();
    path.forEach((p, idx) => (idx === 0 ? g.moveTo(p.x, p.y) : g.lineTo(p.x, p.y)));
    g.strokePath();

    const segFloat = (phase % 1) * (path.length - 1);
    const idx = Math.floor(segFloat);
    const t = segFloat - idx;
    const p0 = path[idx];
    const p1 = path[Math.min(path.length - 1, idx + 1)];
    const px = p0.x + (p1.x - p0.x) * t;
    const py = p0.y + (p1.y - p0.y) * t;
    g.fillStyle(NG_COLORS.white, 0.8);
    g.fillCircle(px, py, 3.5);
    g.fillStyle(color, 0.4);
    g.fillCircle(px, py, 8);
  }

  private renderFlippers(): void {
    const g = this.flipperGfx;
    g.clear();

    const drawOne = (fl: FlipperState, neonColor: number) => {
      const cos = Math.cos(fl.currentRad);
      const sin = Math.sin(fl.currentRad);
      const endX = fl.pivotX + cos * fl.length;
      const endY = fl.pivotY + sin * fl.length;

      g.lineStyle(fl.thickness + 6, neonColor, fl.pressed ? 0.55 : 0.25);
      g.lineBetween(fl.pivotX, fl.pivotY, endX, endY);

      g.lineStyle(fl.thickness, 0x0f172a, 1);
      g.lineBetween(fl.pivotX, fl.pivotY, endX, endY);

      g.lineStyle(4, fl.pressed ? NG_COLORS.white : neonColor, 0.95);
      g.lineBetween(fl.pivotX, fl.pivotY, endX, endY);

      g.fillStyle(0x1e293b, 1);
      g.fillCircle(fl.pivotX, fl.pivotY, fl.thickness * 0.56);
      g.lineStyle(2, neonColor, 1);
      g.strokeCircle(fl.pivotX, fl.pivotY, fl.thickness * 0.56);
      g.fillStyle(NG_COLORS.white, 0.9);
      g.fillCircle(fl.pivotX, fl.pivotY, 3);
    };

    drawOne(this.leftFlipper, NG_COLORS.magentaBright);
    drawOne(this.rightFlipper, NG_COLORS.cyan);
  }

  private renderDynamicHUD(): void {
    const g = this.hudDynGfx;
    g.clear();

    // 1. 3 Glowing Multiplier Orbs
    const orbColors = [NG_COLORS.violetBright, NG_COLORS.cyan, NG_COLORS.magentaBright];
    const litOrbs = this.multiplier >= 4 ? 3 : this.multiplier >= 2 ? 2 : 1;
    for (let i = 0; i < 3; i++) {
      const ox = 344 + i * 24;
      const oy = 96;
      const active = i < litOrbs;
      g.fillStyle(orbColors[i], active ? 0.9 : 0.2);
      g.fillCircle(ox, oy, 6);
      g.lineStyle(1.5, orbColors[i], active ? 1 : 0.45);
      g.strokeCircle(ox, oy, 8);
    }

    // 2. Live Oscilloscope Waveform in Bottom-Left TABLE STATUS Panel
    const waveX0 = 28;
    const waveX1 = 166;
    const waveY = 924;
    const isOverdrive = this.overdriveRemaining > 0;
    const isTilt = this.tiltWarnTimer > 0;
    const waveColor = isTilt ? NG_COLORS.warning : isOverdrive ? NG_COLORS.magentaBright : NG_COLORS.cyan;
    g.lineStyle(1.8, waveColor, 0.9);
    g.beginPath();
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const x = waveX0 + (waveX1 - waveX0) * frac;
      const envelope = Math.sin(frac * Math.PI);
      const amp = (isOverdrive ? 15 : isTilt ? 14 : 9) * envelope;
      const freq = isOverdrive ? 18 : 11;
      const y =
        waveY +
        Math.sin(this.animTime * 9 + frac * freq) * amp * 0.65 +
        Math.cos(this.animTime * 15 - frac * 22) * amp * 0.35;
      if (i === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();

    // 3. Center SYSTEM CONTROL circular triangle core + plunger charge arc
    const cx = 270;
    const cy = 905;
    g.lineStyle(2.5, NG_COLORS.cyan, 0.75);
    g.strokeCircle(cx, cy, 22);
    g.lineStyle(1.5, NG_COLORS.magenta, 0.7);
    g.strokeCircle(cx, cy, 16);

    const tr = 9;
    g.lineStyle(2, NG_COLORS.white, 0.92);
    g.strokeTriangle(cx, cy - tr, cx - tr * 0.9, cy + tr * 0.7, cx + tr * 0.9, cy + tr * 0.7);

    if (this.plungerCharge > 0) {
      g.lineStyle(4, NG_COLORS.magentaBright, 1);
      g.beginPath();
      g.arc(cx, cy, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * this.plungerCharge, false);
      g.strokePath();
    }

    // 4. Right Panel: Segmented ENERGY LEVEL Bar (10 magenta-to-cyan segments)
    const segCount = 10;
    const filled = Math.round((this.energyLevel / 100) * segCount);
    for (let i = 0; i < segCount; i++) {
      const sx = 374 + i * 9.5;
      const sy = 904;
      const isLit = i < filled;
      const segColor = i < 4 ? NG_COLORS.magenta : i < 7 ? NG_COLORS.violetBright : NG_COLORS.cyan;
      g.fillStyle(isLit ? segColor : 0x1e293b, isLit ? 0.95 : 0.6);
      g.fillPoints(
        [
          { x: sx + 3, y: sy },
          { x: sx + 9, y: sy },
          { x: sx + 6, y: sy + 20 },
          { x: sx, y: sy + 20 }
        ],
        true
      );
    }
  }

  private updateHUD(): void {
    this.hudScoreText.setText(this.score.toLocaleString());
    this.hudBestText.setText("BEST " + this.highScore.toLocaleString());
    this.hudMultText.setText(this.multiplier.toFixed(1) + "x");
    this.hudBallText.setText("BALL " + this.ballNumber + "/" + this.maxBalls);

    if (this.ballSaveRemaining > 0) {
      this.hudCreditsText.setText("SAVE " + Math.ceil(this.ballSaveRemaining) + "s");
      this.hudCreditsText.setColor("#22d3ee");
    } else {
      this.hudCreditsText.setText("CREDITS " + this.credits);
      this.hudCreditsText.setColor("#f472b6");
    }

    if (this.tiltWarnTimer > 0) {
      this.hudStatusText.setText("TILT WARN");
      this.hudStatusText.setColor("#f43f5e");
    } else if (this.overdriveRemaining > 0) {
      this.hudStatusText.setText("OVERDRIVE");
      this.hudStatusText.setColor("#f472b6");
    } else if (this.balls.length > 1) {
      this.hudStatusText.setText("ZERO-G MB");
      this.hudStatusText.setColor("#c084fc");
    } else {
      this.hudStatusText.setText("STABLE");
      this.hudStatusText.setColor("#22d3ee");
    }

    this.hudLaunchSubText.setText(this.hasBallInShooter() ? "HOLD TO LAUNCH" : "TAP TO NUDGE / TILT");

    this.hudEnergyText.setText(Math.round(this.energyLevel) + "%");
    this.hudEnergyText.setColor(this.overdriveRemaining > 0 ? "#f472b6" : "#38bdf8");

    this.hudLaserBadgeText.setColor(this.cyanTrackFlash > 0.2 ? "#ffffff" : "#67e8f9");
    this.hudTargetBadgeText.setColor(this.magentaTrackFlash > 0.2 ? "#ffffff" : "#f472b6");
  }

  private layoutCamera(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const zoom = Math.min(this.scale.width / NG_GAME_WIDTH, this.scale.height / NG_GAME_HEIGHT);
    cam.setZoom(zoom);
    cam.centerOn(NG_GAME_WIDTH / 2, NG_GAME_HEIGHT / 2);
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
        const res = req.call(el) as Promise<void> | void;
        if (res && typeof (res as Promise<void>).catch === "function") {
          (res as Promise<void>).catch(() => undefined);
        }
      }
    } catch {
      // ignore fullscreen restrictions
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
    const on = this.isFullscreen();
    this.fullscreenBtnText.setColor(on ? "#22d3ee" : "#f472b6");
    this.time.delayedCall(120, () => this.layoutCamera());
  }

  private exposeDebugHook(): void {
    const win = window as unknown as {
      __NEON_GRAVITY_DEBUG__?: () => unknown;
      __NEON_GRAVITY_DROP_BALL__?: (x: number, y: number, vx?: number, vy?: number) => void;
      __NEON_GRAVITY_START__?: () => void;
    };

    win.__NEON_GRAVITY_DEBUG__ = () => ({
      phase: this.phase,
      score: this.score,
      highScore: this.highScore,
      ballNumber: this.ballNumber,
      multiplier: this.multiplier,
      energyLevel: this.energyLevel,
      overdriveRemaining: Number(this.overdriveRemaining.toFixed(1)),
      gravityLockArmed: this.gravityLockArmed,
      leftFlipperPressed: this.leftFlipper.pressed,
      rightFlipperPressed: this.rightFlipper.pressed,
      balls: this.balls.map((b) => ({
        id: b.id,
        x: Math.round(b.body.position.x),
        y: Math.round(b.body.position.y),
        vx: Number(b.body.velocity.x.toFixed(2)),
        vy: Number(b.body.velocity.y.toFixed(2)),
        inPlay: b.inPlay,
        stuckTimer: Number(b.stuckTimer.toFixed(2))
      }))
    });

    win.__NEON_GRAVITY_START__ = () => {
      this.startNewGame();
    };

    win.__NEON_GRAVITY_DROP_BALL__ = (x: number, y: number, vx = 0, vy = 0) => {
      if (this.phase !== "playing") {
        this.startNewGame();
      }
      this.clearAllBalls();
      const b = this.spawnBallAt(x, y, true);
      this.matter.body.setVelocity(b.body, { x: vx, y: vy });
    };
  }
}
