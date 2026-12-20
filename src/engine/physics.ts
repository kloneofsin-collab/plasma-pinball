import Matter from "matter-js";
import {
  BALL_RADIUS,
  FLIPPER_CONFIG,
  MAX_BALL_SPEED,
  PLAYFIELD_BOUNDS
} from "../tables/tableConfigs";
import type { TableTheme, ZoneDef } from "../types";
import { QUANTUM_RAMPS, RAMP_ENTRY_MIN_UP_SPEED, type QuantumRampDef } from "../tables/quantumRamps";
import { CHILLBLAZER_RAMPS } from "../tables/chillblazerRamps";

const CAT_WALL = 0x0001;
export const SHOOTER_DIVIDER_TOP_Y = 304;
export const SHOOTER_EXIT_GUIDE_Y = 292;
const CAT_BALL = 0x0002;
// Heavy steel ball: low bounce on passive surfaces; active elements keep their own high restitution.
const PASSIVE_RESTITUTION = 0.2;
const BALL_RESTITUTION = 0.2;
const BALL_DENSITY = 0.0075;
const CAT_GATE = 0x0004;
const CAT_FLIPPER = 0x0008;
const CAT_BUMPER = 0x0010;
const CAT_TARGET = 0x0020;

export interface BallState {
  id: number;
  body: Matter.Body;
  inPlayfield: boolean;
  trail: { x: number; y: number; h?: number }[];
  lastCheckX: number;
  lastCheckY: number;
  stuckTimer: number;
  capturedUntil: number;
  captureX: number;
  captureY: number;
  // Elevated 3D ramp ride (Quantum Pinball)
  ride: RampRide | null;
  rideCooldownUntil: number;
  gold: boolean; // Quantum multiball extras render as warm metallic gold
  green: boolean; // ChillBlazer multiball extras render as glowing neon green
  height: number; // height above deck in 3D units (0 = rolling on deck)
  savedMask: number;
  zoneIgnoreUntil: number;
  ejectVy: number;
  ejectVx: number;
}

export interface RampRide {
  ramp: QuantumRampDef;
  dist: number;
  speed: number; // playfield px per second along the spline
  samples: { x: number; y: number; h: number; d: number }[];
  total: number;
}

// ChillBlazer wall enemies mounted flush against the left guard rail / left wall,
// spaced vertically (upper-left, mid-left, lower-mid-left) so the center stays open.
export const CHILL_ENEMY_DEFS = [
  { idx: 0, x: 48, y: 380, radius: 15 },
  { idx: 1, x: 56, y: 470, radius: 15 },
  { idx: 2, x: 58, y: 568, radius: 15 }
] as const;

export interface EnemyState {
  idx: number;
  x: number;
  y: number;
  radius: number;
  alive: boolean;
  body: Matter.Body;
}

export interface PhysicsCallbacks {
  onBumperHit: (bumperId: string, index: number, x: number, y: number, color: number, score: number) => void;
  onSlingshotHit: (side: "left" | "right", x: number, y: number) => void;
  onTargetHit: (targetId: number, x: number, y: number, color: number) => void;
  onZoneTrigger: (zone: ZoneDef, ball: BallState) => void;
  onBallDrained: (ballId: number, remainingCount: number) => void;
  onLaunch: (power: number) => void;
  onRampRide?: (ramp: QuantumRampDef, ball: BallState) => void;
  onRampComplete?: (ramp: QuantumRampDef, ball: BallState) => void;
  onEnemyHit?: (idx: number, x: number, y: number) => void;
}

export class PinballPhysics {
  public readonly engine: Matter.Engine;
  public readonly world: Matter.World;
  public readonly theme: TableTheme;
  private readonly callbacks: PhysicsCallbacks;

  public balls: BallState[] = [];
  private nextBallId = 1;

  public leftFlipperBody!: Matter.Body;
  public rightFlipperBody!: Matter.Body;
  public leftFlipperAngle: number;
  public rightFlipperAngle: number;
  public leftFlipperPressed = false;
  public rightFlipperPressed = false;
  private leftFlipperAngVel = 0;
  private rightFlipperAngVel = 0;

  public plungerCharging = false;
  public plungerPower = 0;

  private baseGravityY = 1.2;
  public zeroGUntil = 0;
  private simTime = 0;
  private zoneCooldowns = new Map<string, number>();
  private targetCooldowns = new Map<number, number>();
  private bumperCooldowns = new Map<string, number>();

  public readonly slingshotPolygons: { side: "left" | "right"; vertices: { x: number; y: number }[] }[] = [];
  public readonly inlaneRails: { side: "left" | "right"; points: { x: number; y: number }[] }[] = [];
  public readonly enemies: EnemyState[] = [];
  private enemyCooldowns = new Map<number, number>();

  constructor(theme: TableTheme, callbacks: PhysicsCallbacks) {
    this.theme = theme;
    this.callbacks = callbacks;

    this.engine = Matter.Engine.create({
      gravity: { x: 0, y: this.baseGravityY, scale: 0.001 },
      enableSleeping: false,
      positionIterations: 10,
      velocityIterations: 8,
      constraintIterations: 4
    });
    this.world = this.engine.world;

    this.leftFlipperAngle = (FLIPPER_CONFIG.left.restDeg * Math.PI) / 180;
    this.rightFlipperAngle = (FLIPPER_CONFIG.right.restDeg * Math.PI) / 180;

    this.buildCabinetWalls();
    this.buildInlanesAndSlingshots();
    this.buildThemeRails();
    this.buildBumpers();
    this.buildTargets();
    this.buildEnemies();
    this.buildFlippers();
    this.wireCollisions();
  }

  private wallOpts(label: string, restitution = PASSIVE_RESTITUTION): Matter.IChamferableBodyDefinition {
    return {
      isStatic: true,
      label,
      friction: 0,
      frictionStatic: 0,
      restitution,
      collisionFilter: { category: CAT_WALL, mask: CAT_BALL }
    };
  }

  private addSegmentWall(x1: number, y1: number, x2: number, y2: number, thickness: number, label: string, restitution = PASSIVE_RESTITUTION): Matter.Body {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const body = Matter.Bodies.rectangle(
      (x1 + x2) / 2,
      (y1 + y2) / 2,
      len,
      thickness,
      { ...this.wallOpts(label, restitution), angle }
    );
    Matter.Composite.add(this.world, body);
    return body;
  }

  private buildCabinetWalls(): void {
    const { leftWallX, dividerX, rightWallX, archCenterX, archCenterY, archRx, archRy } = PLAYFIELD_BOUNDS;

    const archSegments = 36;
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= archSegments; i++) {
      const t = Math.PI + (Math.PI * i) / archSegments;
      pts.push({
        x: archCenterX + Math.cos(t) * archRx,
        y: archCenterY + Math.sin(t) * archRy
      });
    }
    for (let i = 0; i < pts.length - 1; i++) {
      this.addSegmentWall(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, 14, "wall_arch", PASSIVE_RESTITUTION);
    }

    this.addSegmentWall(leftWallX, archCenterY, leftWallX, 740, 14, "wall_left", PASSIVE_RESTITUTION);
    this.addSegmentWall(rightWallX, archCenterY, rightWallX, 854, 14, "wall_right", PASSIVE_RESTITUTION);
    this.addSegmentWall(dividerX, 846, rightWallX, 846, 16, "wall_shooter_floor", PASSIVE_RESTITUTION);

    // Divider top sits LOW (y=304) so the shooter-lane exit gap under the arch is >= 60px
    // (>= 2.5x ball diameter). The old high divider top (y=276) + raised cap pinched the
    // exit shut against the descending right end of the arch.
    this.addSegmentWall(dividerX, SHOOTER_DIVIDER_TOP_Y, dividerX, 848, 12, "wall_divider", PASSIVE_RESTITUTION);

    // Diagonal one-way gate: from the divider top up-left to just under the arch.
    // Shooter balls ignore it on the way out; in-play balls are deflected away from the lane.
    const gateLen = Math.hypot(dividerX - 456, SHOOTER_DIVIDER_TOP_Y - 222) + 4;
    const gate = Matter.Bodies.rectangle((dividerX + 456) / 2, (SHOOTER_DIVIDER_TOP_Y + 222) / 2, gateLen, 7, {
      angle: Math.atan2(222 - SHOOTER_DIVIDER_TOP_Y, 456 - dividerX),
      isStatic: true,
      label: "oneway_gate",
      friction: 0,
      frictionStatic: 0,
      restitution: PASSIVE_RESTITUTION,
      collisionFilter: { category: CAT_GATE, mask: CAT_BALL }
    });
    Matter.Composite.add(this.world, gate);

    this.addSegmentWall(leftWallX, 738, 158, 838, 14, "wall_apron_left", PASSIVE_RESTITUTION);
    this.addSegmentWall(dividerX, 738, 340, 838, 14, "wall_apron_right", PASSIVE_RESTITUTION);
  }

  private buildInlanesAndSlingshots(): void {
    // Inlane rails sit further out so the lane BEHIND each slingshot is >= 42px wide,
    // and their lower ends feed straight onto the (moved-inward) flipper pivots.
    const leftInlane = [
      { x: 58, y: 630 },
      { x: 58, y: 698 },
      { x: 152, y: 768 },
      { x: 160, y: 781 } // ends on the left flipper pivot: no seam pocket
    ];
    const rightInlane = [
      { x: 440, y: 630 },
      { x: 440, y: 698 },
      { x: 346, y: 768 },
      { x: 338, y: 781 } // ends on the right flipper pivot: no seam pocket
    ];
    this.inlaneRails.push(
      { side: "left", points: leftInlane },
      { side: "right", points: rightInlane }
    );

    for (const rail of this.inlaneRails) {
      for (let i = 0; i < rail.points.length - 1; i++) {
        this.addSegmentWall(
          rail.points[i].x,
          rail.points[i].y,
          rail.points[i + 1].x,
          rail.points[i + 1].y,
          8,
          "inlane_" + rail.side, PASSIVE_RESTITUTION
        );
      }
      const top = rail.points[0];
      const capDir = rail.side === "left" ? 1 : -1;
      this.addSegmentWall(top.x - 4 * capDir, top.y - 3, top.x + 5 * capDir, top.y + 4, 7, "inlane_cap_" + rail.side, PASSIVE_RESTITUTION);
    }

    // Slingshots tucked inward: outer back edge at x=122 (left) / 376 (right) leaves a
    // wide, smooth channel behind each slingshot down into the inlane.
    const leftSling = [
      { x: 122, y: 626 },
      { x: 122, y: 700 },
      { x: 170, y: 722 }
    ];
    const rightSling = [
      { x: 376, y: 626 },
      { x: 376, y: 700 },
      { x: 328, y: 722 }
    ];
    this.slingshotPolygons.push(
      { side: "left", vertices: leftSling },
      { side: "right", vertices: rightSling }
    );

    for (const s of this.slingshotPolygons) {
      const cx = (s.vertices[0].x + s.vertices[1].x + s.vertices[2].x) / 3;
      const cy = (s.vertices[0].y + s.vertices[1].y + s.vertices[2].y) / 3;
      const body = Matter.Bodies.fromVertices(cx, cy, [s.vertices], {
        isStatic: true,
        label: "slingshot_" + s.side,
        friction: 0,
        frictionStatic: 0,
        restitution: 1.15,
        collisionFilter: { category: CAT_BUMPER, mask: CAT_BALL }
      });
      Matter.Composite.add(this.world, body);
    }
  }

  private buildThemeRails(): void {
    for (const rail of this.theme.rails) {
      if (rail.physics === false) continue;
      for (let i = 0; i < rail.points.length - 1; i++) {
        this.addSegmentWall(
          rail.points[i].x,
          rail.points[i].y,
          rail.points[i + 1].x,
          rail.points[i + 1].y,
          rail.thickness,
          "rail_" + rail.id, PASSIVE_RESTITUTION
        );
      }
      if (rail.points.length >= 2) {
        const p0 = rail.points[0];
        const dir = p0.x < PLAYFIELD_BOUNDS.centerX ? 1 : -1;
        this.addSegmentWall(p0.x - 4 * dir, p0.y - 4, p0.x + 6 * dir, p0.y + 4, 7, "rail_cap_" + rail.id, PASSIVE_RESTITUTION);
      }
    }
  }

  private buildBumpers(): void {
    this.theme.bumpers.forEach((b, idx) => {
      const body = Matter.Bodies.circle(b.x, b.y, b.radius, {
        isStatic: true,
        label: "bumper:" + b.id + ":" + idx,
        friction: 0,
        frictionStatic: 0,
        restitution: 1.12,
        collisionFilter: { category: CAT_BUMPER, mask: CAT_BALL }
      });
      Matter.Composite.add(this.world, body);
    });
  }

  private buildTargets(): void {
    for (const t of this.theme.targets) {
      const body = Matter.Bodies.rectangle(t.x, t.y, t.width, t.height, {
        isStatic: true,
        angle: (t.angleDeg * Math.PI) / 180,
        label: "target:" + t.id,
        friction: 0,
        frictionStatic: 0,
        restitution: 0.3,
        collisionFilter: { category: CAT_TARGET, mask: CAT_BALL }
      });
      Matter.Composite.add(this.world, body);
    }
  }

  private buildEnemies(): void {
    if (this.theme.id !== "chillblazer") return;
    for (const def of CHILL_ENEMY_DEFS) {
      const body = Matter.Bodies.circle(def.x, def.y, def.radius, {
        isStatic: true,
        label: "enemy:" + def.idx,
        restitution: 1.15,
        friction: 0,
        collisionFilter: { category: CAT_BUMPER, mask: CAT_BALL }
      });
      Matter.Composite.add(this.world, body);
      this.enemies.push({ idx: def.idx, x: def.x, y: def.y, radius: def.radius, alive: true, body });
    }
  }

  public destroyAllEnemies(): { idx: number; x: number; y: number }[] {
    const destroyed: { idx: number; x: number; y: number }[] = [];
    for (const e of this.enemies) {
      if (e.alive) {
        e.alive = false;
        e.body.collisionFilter.mask = 0;
        destroyed.push({ idx: e.idx, x: e.x, y: e.y });
      }
    }
    return destroyed;
  }

  public destroyEnemy(idx: number): { idx: number; x: number; y: number } | null {
    const e = this.enemies[idx];
    if (!e || !e.alive) return null;
    e.alive = false;
    e.body.collisionFilter.mask = 0;
    return { idx: e.idx, x: e.x, y: e.y };
  }

  public respawnAllEnemies(): void {
    for (const e of this.enemies) {
      e.alive = true;
      e.body.collisionFilter.mask = CAT_BALL;
    }
  }

  public getAliveEnemyCount(): number {
    let n = 0;
    for (const e of this.enemies) if (e.alive) n++;
    return n;
  }

  private buildFlippers(): void {
    const createFlipper = (cfg: typeof FLIPPER_CONFIG.left, side: "left" | "right") => {
      const angle = (cfg.restDeg * Math.PI) / 180;
      const half = cfg.length * 0.5;
      const cx = cfg.pivotX + Math.cos(angle) * half;
      const cy = cfg.pivotY + Math.sin(angle) * half;
      const body = Matter.Bodies.rectangle(cx, cy, cfg.length, cfg.thickness, {
        isStatic: true,
        chamfer: { radius: cfg.thickness * 0.48 },
        angle,
        label: "flipper_" + side,
        friction: 0,
        frictionStatic: 0,
        restitution: PASSIVE_RESTITUTION,
        collisionFilter: { category: CAT_FLIPPER, mask: CAT_BALL }
      });
      Matter.Composite.add(this.world, body);
      return body;
    };

    this.leftFlipperBody = createFlipper(FLIPPER_CONFIG.left, "left");
    this.rightFlipperBody = createFlipper(FLIPPER_CONFIG.right, "right");
  }

  public slingshotKicks = 0;
  public slingshotBackTouches = 0;

  private isInnerSlingshotFaceHit(
    pair: Matter.Pair,
    ballBody: Matter.Body,
    sling: Matter.Body,
    side: "left" | "right"
  ): boolean {
    // Collision normal axis; orient it so it points from the slingshot toward the ball.
    const n = pair.collision.normal;
    let nx = n.x;
    let ny = n.y;
    const dx = ballBody.position.x - sling.position.x;
    const dy = ballBody.position.y - sling.position.y;
    if (nx * dx + ny * dy < 0) {
      nx = -nx;
      ny = -ny;
    }
    // Inner face normal points toward the center of the playfield and upward.
    const towardCenter = side === "left" ? nx > 0.45 : nx < -0.45;
    const inner = towardCenter && ny < 0.2;
    if (inner) this.slingshotKicks++;
    else this.slingshotBackTouches++;
    return inner;
  }

  private wireCollisions(): void {
    Matter.Events.on(this.engine, "collisionStart", (ev) => {
      for (const pair of ev.pairs) {
        const { bodyA, bodyB } = pair;
        const ballBody = bodyA.label.startsWith("ball:") ? bodyA : bodyB.label.startsWith("ball:") ? bodyB : null;
        if (!ballBody) continue;
        const other = ballBody === bodyA ? bodyB : bodyA;

        if (other.label.startsWith("bumper:")) {
          const parts = other.label.split(":");
          const id = parts[1];
          const idx = parseInt(parts[2], 10);
          const last = this.bumperCooldowns.get(id) ?? -1;
          if (this.simTime - last > 0.055) {
            this.bumperCooldowns.set(id, this.simTime);
            const bDef = this.theme.bumpers[idx];
            if (bDef) {
              let dx = ballBody.position.x - other.position.x;
              let dy = ballBody.position.y - other.position.y;
              const len = Math.hypot(dx, dy) || 1;
              dx /= len;
              dy /= len;
              if (dy < -0.75 && Math.abs(dx) < 0.35) {
                dx = dx >= 0 ? 0.55 : -0.55;
                dy = -0.5;
              }
              const kick = 13.8;
              Matter.Body.setVelocity(ballBody, {
                x: dx * kick + (Math.random() - 0.5) * 1.1,
                y: dy * kick + 0.8
              });
              this.callbacks.onBumperHit(bDef.id, idx, bDef.x, bDef.y, bDef.color, bDef.score);
            }
          }
        }

        if (other.label.startsWith("enemy:")) {
          const idx = parseInt(other.label.split(":")[1], 10);
          const e = this.enemies[idx];
          const last = this.enemyCooldowns.get(idx) ?? -1;
          if (e && e.alive && this.simTime - last > 0.08) {
            this.enemyCooldowns.set(idx, this.simTime);
            let dx = ballBody.position.x - other.position.x;
            let dy = ballBody.position.y - other.position.y;
            const len = Math.hypot(dx, dy) || 1;
            dx /= len;
            dy /= len;
            const kick = 12.2;
            Matter.Body.setVelocity(ballBody, {
              x: dx * kick + (Math.random() - 0.5) * 1.2,
              y: dy * kick + 0.6
            });
            this.callbacks.onEnemyHit?.(idx, e.x, e.y);
          }
        }

        if (other.label === "slingshot_left" || other.label === "slingshot_right") {
          const side = other.label === "slingshot_left" ? "left" : "right";
          const dirX = side === "left" ? 1 : -1;
          // Inner-face-only kick: only the diagonal playfield-facing face fires the slingshot.
          // A ball falling BEHIND the slingshot (touching its outer back / bottom edges)
          // must roll smoothly down into the inlane without being kicked.
          if (!this.isInnerSlingshotFaceHit(pair, ballBody, other, side)) continue;
          Matter.Body.setVelocity(ballBody, {
            x: dirX * (11.5 + Math.random() * 1.5),
            y: -9.5 - Math.random() * 1.5
          });
          this.callbacks.onSlingshotHit(side, ballBody.position.x, ballBody.position.y);
        }

        if (other.label.startsWith("target:")) {
          const id = parseInt(other.label.split(":")[1], 10);
          const last = this.targetCooldowns.get(id) ?? -1;
          if (this.simTime - last > 0.14) {
            this.targetCooldowns.set(id, this.simTime);
            const tDef = this.theme.targets.find((t) => t.id === id);
            if (tDef) {
              this.callbacks.onTargetHit(id, tDef.x, tDef.y, tDef.color);
            }
          }
        }

        if (other.label === "flipper_left" || other.label === "flipper_right") {
          const isLeft = other.label === "flipper_left";
          const angVel = isLeft ? this.leftFlipperAngVel : this.rightFlipperAngVel;
          const swingingUp = isLeft ? angVel < -0.02 : angVel > 0.02;
          if (swingingUp) {
            const cfg = isLeft ? FLIPPER_CONFIG.left : FLIPPER_CONFIG.right;
            const distFromPivot = Math.hypot(
              ballBody.position.x - cfg.pivotX,
              ballBody.position.y - cfg.pivotY
            );
            const lever = Math.max(0.45, Math.min(1.18, distFromPivot / cfg.length));
            const aimX = ((ballBody.position.x - cfg.pivotX) / cfg.length) * 9.5;
            Matter.Body.setVelocity(ballBody, {
              x: ballBody.velocity.x * 0.45 + aimX + (isLeft ? 2.0 : -2.0),
              y: -(17.5 + 8.5 * lever)
            });
          }
        }
      }
    });
  }

  public spawnBallInShooter(): BallState {
    const id = this.nextBallId++;
    const body = Matter.Bodies.circle(
      PLAYFIELD_BOUNDS.shooterCenterX,
      PLAYFIELD_BOUNDS.shooterRestY,
      BALL_RADIUS,
      {
        label: "ball:" + id,
        friction: 0,
        frictionStatic: 0,
        frictionAir: 0.0008,
        restitution: BALL_RESTITUTION,
        density: BALL_DENSITY,
        collisionFilter: {
          category: CAT_BALL,
          mask: CAT_WALL | CAT_BALL | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET
        }
      }
    );
    Matter.Composite.add(this.world, body);
    const state: BallState = {
      id,
      body,
      inPlayfield: false,
      trail: [],
      lastCheckX: body.position.x,
      lastCheckY: body.position.y,
      stuckTimer: 0,
      capturedUntil: 0,
      captureX: 0,
      captureY: 0,
      ride: null,
      rideCooldownUntil: 0,
      gold: false,
      green: false,
      height: 0,
      savedMask: 0,
      zoneIgnoreUntil: 0,
      ejectVy: 0,
      ejectVx: 0
    };
    this.balls.push(state);
    return state;
  }

  public spawnBallInPlayfield(x: number, y: number, vx = 0, vy = 0, gold = false, green = false): BallState {
    const id = this.nextBallId++;
    const body = Matter.Bodies.circle(x, y, BALL_RADIUS, {
      label: "ball:" + id,
      friction: 0,
      frictionStatic: 0,
      frictionAir: 0.0008,
      restitution: BALL_RESTITUTION,
      density: BALL_DENSITY,
      collisionFilter: {
        category: CAT_BALL,
        mask: CAT_WALL | CAT_BALL | CAT_GATE | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET
      }
    });
    Matter.Body.setVelocity(body, { x: vx, y: vy });
    Matter.Composite.add(this.world, body);
    const state: BallState = {
      id,
      body,
      inPlayfield: true,
      trail: [{ x, y }],
      lastCheckX: x,
      lastCheckY: y,
      stuckTimer: 0,
      capturedUntil: 0,
      captureX: 0,
      captureY: 0,
      ride: null,
      rideCooldownUntil: 0,
      gold: false,
      green: false,
      height: 0,
      savedMask: 0,
      zoneIgnoreUntil: 0,
      ejectVy: 0,
      ejectVx: 0
    };
    state.gold = gold;
    state.green = green;
    this.balls.push(state);
    return state;
  }

  public clearAllBalls(): void {
    for (const b of this.balls) {
      Matter.Composite.remove(this.world, b.body);
    }
    this.balls = [];
  }

  public hasBallInShooter(): boolean {
    return this.balls.some(
      (b) => !b.inPlayfield && b.body.position.x > PLAYFIELD_BOUNDS.dividerX + 2
    );
  }

  public releasePlunger(): boolean {
    const shooterBall = this.balls.find(
      (b) => !b.inPlayfield && b.body.position.x > PLAYFIELD_BOUNDS.dividerX + 2 && b.body.position.y > 700
    );
    const power = Math.max(0.45, this.plungerPower);
    this.plungerCharging = false;
    this.plungerPower = 0;
    if (!shooterBall) return false;

    const launchSpeed = 24.5 + power * 6.0;
    Matter.Body.setVelocity(shooterBall.body, {
      x: -0.35 + (Math.random() - 0.5) * 0.45,
      y: -launchSpeed
    });
    this.callbacks.onLaunch(power);
    return true;
  }

  public nudgeTable(dirX = 0): void {
    for (const b of this.balls) {
      if (!b.inPlayfield) continue;
      Matter.Body.setVelocity(b.body, {
        x: b.body.velocity.x + (dirX !== 0 ? dirX * 3.4 : (Math.random() - 0.5) * 4.5),
        y: b.body.velocity.y - 2.6
      });
    }
  }

  /** Neon Gravity hole: hold the ball briefly, then fire it straight UP into the upper bumpers. */
  public captureBallForGravityEject(ball: BallState, x: number, y: number, durationSec = 0.4): void {
    ball.capturedUntil = this.simTime + durationSec;
    ball.captureX = x;
    ball.captureY = y;
    const targets = this.theme.bumpers.filter((b) => b.y < y - 60);
    const t = targets.length ? targets[Math.floor(Math.random() * targets.length)] : { x, y: y - 140 };
    const climb = Math.max(40, y - t.y);
    const tSec = climb / (23.5 * 60 * 0.72);
    let vx = (t.x - x) / Math.max(0.12, tSec) / 60 + (Math.random() - 0.5) * 1.2;
    vx = Math.max(-6, Math.min(6, vx));
    ball.ejectVx = vx;
    ball.ejectVy = -23.5;
    ball.zoneIgnoreUntil = this.simTime + durationSec + 0.6;
    Matter.Body.setPosition(ball.body, { x, y });
    Matter.Body.setVelocity(ball.body, { x: 0, y: 0 });
  }

  public activateZeroG(durationSec: number): void {
    this.zeroGUntil = Math.max(this.zeroGUntil, this.simTime + durationSec);
  }

  public isZeroGActive(): boolean {
    return this.simTime < this.zeroGUntil;
  }

  public captureBallInWormhole(ball: BallState, x: number, y: number, durationSec = 0.65): void {
    ball.capturedUntil = this.simTime + durationSec;
    ball.captureX = x;
    ball.captureY = y;
    Matter.Body.setPosition(ball.body, { x, y });
    Matter.Body.setVelocity(ball.body, { x: 0, y: 0 });
  }

  private updateFlipperBody(
    body: Matter.Body,
    cfg: typeof FLIPPER_CONFIG.left,
    currentAngle: number,
    pressed: boolean,
    subDt: number
  ): { nextAngle: number; angVel: number } {
    const restRad = (cfg.restDeg * Math.PI) / 180;
    const activeRad = (cfg.activeDeg * Math.PI) / 180;
    const target = pressed ? activeRad : restRad;
    const speed = pressed ? 24 : 15;
    const diff = target - currentAngle;
    const maxStep = speed * subDt;
    const step = Math.abs(diff) <= maxStep ? diff : Math.sign(diff) * maxStep;
    const nextAngle = currentAngle + step;

    const half = cfg.length * 0.5;
    const cx = cfg.pivotX + Math.cos(nextAngle) * half;
    const cy = cfg.pivotY + Math.sin(nextAngle) * half;

    Matter.Body.setPosition(body, { x: cx, y: cy });
    Matter.Body.setAngle(body, nextAngle);

    return { nextAngle, angVel: step };
  }


  private static buildRampSamples(ramp: QuantumRampDef): { samples: { x: number; y: number; h: number; d: number }[]; total: number } {
    // Catmull-Rom interpolation through the ramp control points
    const pts = ramp.points;
    const samples: { x: number; y: number; h: number; d: number }[] = [];
    const cr = (a: number, b: number, c: number, d: number, t: number) =>
      0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const steps = 10;
      for (let k = 0; k < steps; k++) {
        const t = k / steps;
        samples.push({
          x: cr(p0.x, p1.x, p2.x, p3.x, t),
          y: cr(p0.y, p1.y, p2.y, p3.y, t),
          h: Math.max(0, cr(p0.h, p1.h, p2.h, p3.h, t)),
          d: 0
        });
      }
    }
    const last = pts[pts.length - 1];
    samples.push({ x: last.x, y: last.y, h: last.h, d: 0 });
    let total = 0;
    for (let i = 1; i < samples.length; i++) {
      total += Math.hypot(samples[i].x - samples[i - 1].x, samples[i].y - samples[i - 1].y);
      samples[i].d = total;
    }
    return { samples, total };
  }

  private rampSampleCache = new Map<string, { samples: { x: number; y: number; h: number; d: number }[]; total: number }>();

  private startRampRide(b: BallState, ramp: QuantumRampDef): void {
    let cached = this.rampSampleCache.get(ramp.id);
    if (!cached) {
      cached = PinballPhysics.buildRampSamples(ramp);
      this.rampSampleCache.set(ramp.id, cached);
    }
    const speed = Math.min(330, Math.max(230, Math.abs(b.body.velocity.y) * 60 * 0.62));
    b.savedMask = b.body.collisionFilter.mask ?? 0xffff;
    b.body.collisionFilter.mask = 0; // glide overhead: ignore deck, bumpers, rails
    b.ride = { ramp, dist: 0, speed, samples: cached.samples, total: cached.total };
    const s0 = cached.samples[0];
    Matter.Body.setPosition(b.body, { x: s0.x, y: s0.y });
    Matter.Body.setVelocity(b.body, { x: 0, y: 0 });
    b.trail = [];
    this.callbacks.onRampRide?.(ramp, b);
  }

  private advanceRampRide(b: BallState, dtSec: number): void {
    const ride = b.ride!;
    ride.dist += ride.speed * dtSec;
    if (ride.dist >= ride.total) {
      b.ride = null;
      b.height = 0;
      b.body.collisionFilter.mask = b.savedMask;
      b.rideCooldownUntil = this.simTime + 1.2;
      this.callbacks.onRampComplete?.(ride.ramp, b);
      Matter.Body.setPosition(b.body, { x: ride.ramp.exit.x, y: ride.ramp.exit.y });
      Matter.Body.setVelocity(b.body, ride.ramp.exitVelocity);
      b.stuckTimer = 0;
      b.lastCheckX = ride.ramp.exit.x;
      b.lastCheckY = ride.ramp.exit.y;
      return;
    }
    const sm = ride.samples;
    let i = 1;
    while (i < sm.length - 1 && sm[i].d < ride.dist) i++;
    const a = sm[i - 1];
    const c = sm[i];
    const f = c.d > a.d ? (ride.dist - a.d) / (c.d - a.d) : 0;
    const x = a.x + (c.x - a.x) * f;
    const y = a.y + (c.y - a.y) * f;
    b.height = a.h + (c.h - a.h) * f;
    Matter.Body.setPosition(b.body, { x, y });
    Matter.Body.setVelocity(b.body, { x: 0, y: 0 });
  }

  public stepFixed(dtSec: number): void {
    if (this.plungerCharging) {
      this.plungerPower = Math.min(1, this.plungerPower + dtSec * 1.15);
    }

    const zeroG = this.simTime < this.zeroGUntil;
    this.engine.gravity.y = zeroG ? this.baseGravityY * 0.58 : this.baseGravityY;

    const subSteps = 2;
    const subDt = dtSec / subSteps;
    const subMs = subDt * 1000;

    for (let s = 0; s < subSteps; s++) {
      this.simTime += subDt;

      const lf = this.updateFlipperBody(
        this.leftFlipperBody,
        FLIPPER_CONFIG.left,
        this.leftFlipperAngle,
        this.leftFlipperPressed,
        subDt
      );
      this.leftFlipperAngle = lf.nextAngle;
      this.leftFlipperAngVel = lf.angVel;

      const rf = this.updateFlipperBody(
        this.rightFlipperBody,
        FLIPPER_CONFIG.right,
        this.rightFlipperAngle,
        this.rightFlipperPressed,
        subDt
      );
      this.rightFlipperAngle = rf.nextAngle;
      this.rightFlipperAngVel = rf.angVel;

      for (const b of this.balls) {
        if (b.ride) continue;
        if (b.capturedUntil > 0) {
          if (this.simTime < b.capturedUntil) {
            const angle = this.simTime * 18;
            Matter.Body.setPosition(b.body, {
              x: b.captureX + Math.cos(angle) * 4,
              y: b.captureY + Math.sin(angle) * 4
            });
            Matter.Body.setVelocity(b.body, { x: 0, y: 0 });
          } else {
            b.capturedUntil = 0;
            if (b.ejectVy !== 0) {
              Matter.Body.setVelocity(b.body, { x: b.ejectVx, y: b.ejectVy });
              b.ejectVy = 0;
              b.ejectVx = 0;
            } else {
              Matter.Body.setVelocity(b.body, { x: -13.5, y: 4.5 });
            }
            b.stuckTimer = 0;
            b.lastCheckX = b.body.position.x;
            b.lastCheckY = b.body.position.y;
          }
        }
      }

      Matter.Engine.update(this.engine, subMs);

      // Advance elevated ramp rides and detect fast upward ramp-mouth entries (Quantum)
      for (const b of this.balls) {
        if (b.ride) {
          this.advanceRampRide(b, subDt);
          continue;
        }
        const tableRamps =
          this.theme.id === "quantum"
            ? QUANTUM_RAMPS
            : this.theme.id === "chillblazer"
              ? CHILLBLAZER_RAMPS
              : null;
        if (tableRamps && b.inPlayfield && b.capturedUntil === 0 && this.simTime > b.rideCooldownUntil) {
          const v = b.body.velocity;
          if (v.y < -RAMP_ENTRY_MIN_UP_SPEED && Math.abs(v.y) > Math.abs(v.x) * 0.55) {
            for (const ramp of tableRamps) {
              if (Math.hypot(b.body.position.x - ramp.mouth.x, b.body.position.y - ramp.mouth.y) < ramp.mouthRadius) {
                this.startRampRide(b, ramp);
                break;
              }
            }
          }
        }
      }

      for (const b of this.balls) {
        if (b.ride) continue;
        const pos = b.body.position;
        const vel = b.body.velocity;

        const spd = Math.hypot(vel.x, vel.y);
        if (spd > MAX_BALL_SPEED) {
          const scale = MAX_BALL_SPEED / spd;
          Matter.Body.setVelocity(b.body, { x: vel.x * scale, y: vel.y * scale });
        }

        // Shooter-lane exit guide: the descending right end of the top arch can bounce a
        // launched ball straight back down the lane. Once the launched ball reaches the top
        // of the shooter lane, steer it UP-LEFT along the arch into the upper playfield.
        if (
          !b.inPlayfield &&
          pos.x > PLAYFIELD_BOUNDS.dividerX - 2 &&
          pos.y < SHOOTER_EXIT_GUIDE_Y &&
          b.body.velocity.y < 2
        ) {
          const spd = Math.max(11, Math.hypot(b.body.velocity.x, b.body.velocity.y));
          Matter.Body.setVelocity(b.body, { x: -spd * 0.8, y: -spd * 0.6 });
        }

        if (!b.inPlayfield && pos.x < PLAYFIELD_BOUNDS.dividerX - BALL_RADIUS - 12) {
          b.inPlayfield = true;
          b.body.collisionFilter.mask =
            CAT_WALL | CAT_BALL | CAT_GATE | CAT_FLIPPER | CAT_BUMPER | CAT_TARGET;
        }

        if (b.inPlayfield && b.capturedUntil === 0) {
          for (const z of this.theme.zones) {
            const dist = Math.hypot(pos.x - z.x, pos.y - z.y);
            if (dist < z.radius + BALL_RADIUS * 0.5 && this.simTime >= b.zoneIgnoreUntil) {
              const key = z.id + ":" + b.id;
              const last = this.zoneCooldowns.get(key) ?? -10;
              if (this.simTime - last > 1.05) {
                this.zoneCooldowns.set(key, this.simTime);
                this.callbacks.onZoneTrigger(z, b);
              }
            }
          }
        }
      }
    }

    const drained: BallState[] = [];
    for (const b of this.balls) {
      const pos = b.body.position;

      const lastPt = b.trail[b.trail.length - 1];
      if (!lastPt || Math.hypot(pos.x - lastPt.x, pos.y - lastPt.y) > 2.2) {
        b.trail.push({ x: pos.x, y: pos.y, h: b.height });
        if (b.trail.length > 26) b.trail.shift();
      } else if (b.trail.length > 1) {
        b.trail.shift();
      }

      if (b.ride) continue;
      if (b.inPlayfield && b.capturedUntil === 0) {
        b.stuckTimer += dtSec;
        if (b.stuckTimer >= 0.85) {
          const moved = Math.hypot(pos.x - b.lastCheckX, pos.y - b.lastCheckY);
          b.lastCheckX = pos.x;
          b.lastCheckY = pos.y;
          b.stuckTimer = 0;
          const heldUp =
            (this.leftFlipperPressed && this.nearFlipper(pos, FLIPPER_CONFIG.left, this.leftFlipperAngle)) ||
            (this.rightFlipperPressed && this.nearFlipper(pos, FLIPPER_CONFIG.right, this.rightFlipperAngle));
          if (moved < 13 && !heldUp) {
            const nearSeam =
              this.nearFlipper(pos, FLIPPER_CONFIG.left, this.leftFlipperAngle) ||
              this.nearFlipper(pos, FLIPPER_CONFIG.right, this.rightFlipperAngle);
            if (nearSeam) this.flipperUnsticks++;
            const towardCenter = pos.x < PLAYFIELD_BOUNDS.centerX ? 1 : -1;
            Matter.Body.setVelocity(b.body, {
              x: towardCenter * (4.8 + Math.random() * 2.2),
              y: 5.5 + Math.random() * 2.0
            });
          }
        }
      }

      if (pos.y > PLAYFIELD_BOUNDS.drainY && pos.x < PLAYFIELD_BOUNDS.dividerX) {
        drained.push(b);
      }
    }

    for (const d of drained) {
      Matter.Composite.remove(this.world, d.body);
      this.balls = this.balls.filter((x) => x.id !== d.id);
      this.callbacks.onBallDrained(d.id, this.balls.length);
    }
  }

  public flipperUnsticks = 0;

  private nearFlipper(pos: { x: number; y: number }, cfg: typeof FLIPPER_CONFIG.left, angle: number): boolean {
    const ax = cfg.pivotX;
    const ay = cfg.pivotY;
    const bx = ax + Math.cos(angle) * cfg.length;
    const by = ay + Math.sin(angle) * cfg.length;
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, ((pos.x - ax) * dx + (pos.y - ay) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(pos.x - (ax + dx * t), pos.y - (ay + dy * t)) < cfg.thickness * 0.5 + BALL_RADIUS + 8;
  }

  public getRestitutionInfo(): { label: string; restitution: number }[] {
    return Matter.Composite.allBodies(this.world).map((b) => ({ label: b.label, restitution: b.restitution }));
  }

  public dispose(): void {
    Matter.Events.off(this.engine, "collisionStart");
    Matter.World.clear(this.world, false);
    Matter.Engine.clear(this.engine);
  }
}
