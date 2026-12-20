import {
  getSavedBestScore,
  PLAYFIELD_BOUNDS,
  saveBestScore,
  TABLE_THEMES
} from "../tables/tableConfigs";
import type { CameraMode, HudState, TableAudioAdapter, TableId, TableTheme, ZoneDef } from "../types";
import { BallState, PinballPhysics } from "./physics";
import { Pinball3DRenderer } from "./pinball3D";

export class PinballTableController {
  public readonly theme: TableTheme;
  public readonly physics: PinballPhysics;
  public readonly view: Pinball3DRenderer;
  public readonly audio: TableAudioAdapter;

  private readonly onHudUpdate: (state: HudState) => void;

  private score = 0;
  private bestScore = 0;
  private ballNumber = 1;
  private readonly totalBalls = 3;
  private multiplier = 1;
  private ballSaveRemaining = 0;
  private targetsHitSet = new Set<number>();
  private energyPct = 20;
  private eventText = "PULL PLUNGER TO LAUNCH";
  private eventTimer = 0;
  private gameOver = false;
  private multiballCooldown = 0;
  private enemyRespawnTimer = 0;

  private rafId = 0;
  private lastFrameMs = 0;
  private accumulator = 0;
  private disposed = false;

  constructor(
    container: HTMLElement,
    tableId: TableId,
    onHudUpdate: (state: HudState) => void
  ) {
    this.theme = TABLE_THEMES[tableId];
    this.onHudUpdate = onHudUpdate;
    this.bestScore = getSavedBestScore(tableId);
    this.audio = this.theme.createAudio();

    this.physics = new PinballPhysics(this.theme, {
      onBumperHit: (id, idx, x, y, color, baseScore) => this.handleBumperHit(id, idx, x, y, color, baseScore),
      onSlingshotHit: (side, x, y) => this.handleSlingshotHit(side, x, y),
      onTargetHit: (id, x, y, color) => this.handleTargetHit(id, x, y, color),
      onZoneTrigger: (zone, ball) => this.handleZoneTrigger(zone, ball),
      onBallDrained: (_id, remaining) => this.handleBallDrained(remaining),
      onLaunch: (power) => this.handleLaunch(power),
      onRampRide: (ramp) => this.handleRampRide(ramp.side, ramp.label),
      onRampComplete: (ramp) => this.handleRampComplete(ramp.label),
      onEnemyHit: (idx, x, y) => this.handleEnemyHit(idx, x, y)
    });

    this.view = new Pinball3DRenderer(container, this.theme, this.physics);

    this.startNewGame();
    this.exposeDebugHook();

    this.lastFrameMs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private exposeDebugHook(): void {
    (window as unknown as Record<string, unknown>).__PINBALL_3D__ = {
      tableId: this.theme.id,
      getState: () => ({
        tableId: this.theme.id,
        score: this.score,
        bestScore: this.bestScore,
        ballNumber: this.ballNumber,
        multiplier: this.multiplier,
        cameraMode: this.view.getCameraMode(),
        ballCount: this.physics.balls.length,
        enemiesAlive: this.physics.getAliveEnemyCount(),
        balls: this.physics.balls.map((b) => ({
          id: b.id,
          x: b.body.position.x,
          y: b.body.position.y,
          vx: b.body.velocity.x,
          vy: b.body.velocity.y,
          inPlayfield: b.inPlayfield,
          trailLen: b.trail.length,
          riding: Boolean(b.ride),
          gold: Boolean(b.gold),
          green: Boolean(b.green),
          height: Number(b.height.toFixed(3))
        }))
      }),
      launchNow: (power = 0.85) => {
        this.physics.plungerPower = power;
        this.physics.releasePlunger();
      },
      flipLeft: (down: boolean) => this.setLeftFlipper(down),
      flipRight: (down: boolean) => this.setRightFlipper(down),
      toggleCamera: () => this.toggleCameraMode(),
      testDropBall: (x: number, y: number) => {
        this.physics.clearAllBalls();
        this.ballSaveRemaining = 0;
        this.gameOver = false;
        this.physics.spawnBallInPlayfield(x, y, 0.25, 0.4);
      },
      triggerMultiballTest: () => this.triggerMultiball(),
      shootRampTest: (side: "left" | "right") => {
        this.physics.clearAllBalls();
        this.ballSaveRemaining = 30;
        this.gameOver = false;
        const x = this.theme.id === "chillblazer" ? 96 : side === "left" ? 78 : 420;
        this.physics.spawnBallInPlayfield(x, 720, 0, -17);
      },
      restitutionInfo: () => this.physics.getRestitutionInfo(),
      slingStats: () => ({ kicks: this.physics.slingshotKicks, backTouches: this.physics.slingshotBackTouches }),
      dropBallVel: (x: number, y: number, vx: number, vy: number) => {
        this.physics.clearAllBalls();
        this.ballSaveRemaining = 30;
        this.gameOver = false;
        this.physics.spawnBallInPlayfield(x, y, vx, vy);
      },
      flippers: (l: boolean, r: boolean) => {
        this.physics.leftFlipperPressed = l;
        this.physics.rightFlipperPressed = r;
      },
      cannonFlashes: () => this.view.getCannonFlashCount(),
      fireLaserTest: () => this.fireCosmicLaser(),
      cannonInfo: () => this.view.getCannonInfo(),
      enemies: () => this.physics.enemies.map((e) => ({ idx: e.idx, x: e.x, y: e.y, alive: e.alive })),
      stepSim: (frames: number) => {
        const dt = 1 / 60;
        for (let i = 0; i < frames; i++) {
          this.physics.stepFixed(dt);
          this.tickEnemyRespawn(dt);
        }
      }
    };
  }

  public startNewGame(): void {
    this.score = 0;
    this.ballNumber = 1;
    this.multiplier = 1;
    this.targetsHitSet.clear();
    this.view.resetTargets();
    this.energyPct = 20;
    this.gameOver = false;
    this.ballSaveRemaining = 0;
    this.enemyRespawnTimer = 0;
    this.physics.respawnAllEnemies();
    this.view.respawnEnemies();
    this.physics.clearAllBalls();
    this.physics.spawnBallInShooter();
    this.setEvent("BALL 1 READY · HOLD LAUNCH");
    this.emitHud();
  }

  private addScore(points: number): void {
    const gained = Math.floor(points * this.multiplier);
    this.score += gained;
    if (this.score > this.bestScore) {
      this.bestScore = saveBestScore(this.theme.id, this.score);
    }
  }

  private setEvent(text: string, duration = 2.4): void {
    this.eventText = text;
    this.eventTimer = duration;
  }

  private handleLaunch(power: number): void {
    this.audio.unlock();
    this.audio.plungerLaunch(power);
    this.ballSaveRemaining = this.theme.ballSaveSeconds;
    this.setEvent("LAUNCH! BALL SAVE " + this.theme.ballSaveSeconds + "S");
    this.emitHud();
  }

  private handleBumperHit(id: string, idx: number, x: number, y: number, color: number, baseScore: number): void {
    this.audio.bumperHit(idx);
    this.view.triggerBumperPulse(id, x, y, color);
    this.addScore(baseScore);
    this.energyPct = Math.min(100, this.energyPct + 6);
    this.emitHud();
  }

  private handleSlingshotHit(side: "left" | "right", x: number, y: number): void {
    this.audio.slingshotHit();
    this.view.triggerSlingshotPulse(side, x, y);
    this.addScore(this.theme.scoreScale * 8);
    this.emitHud();
  }

  private handleTargetHit(targetId: number, x: number, y: number, color: number): void {
    this.targetsHitSet.add(targetId);
    this.audio.targetHit(this.targetsHitSet.size);
    this.view.triggerTargetHit(targetId, x, y, color);
    this.addScore(this.theme.scoreScale * 15);
    this.energyPct = Math.min(100, this.energyPct + 8);

    if (this.targetsHitSet.size >= this.theme.targets.length) {
      this.targetsHitSet.clear();
      this.view.resetTargets();
      this.multiplier = Math.min(8, this.multiplier + 1);
      this.addScore(this.theme.scoreScale * 100);
      this.setEvent("ALL TARGETS! " + this.multiplier + "X MULTIBALL!", 3.2);
      this.triggerMultiball();
    } else if (this.theme.id === "chillblazer" && this.targetsHitSet.size % 3 === 0) {
      this.fireCosmicLaser();
    } else {
      this.setEvent("TARGET " + this.targetsHitSet.size + "/" + this.theme.targets.length);
    }
    this.emitHud();
  }

  private handleEnemyHit(idx: number, x: number, y: number): void {
    this.audio.enemyHit?.(idx);
    this.view.triggerEnemyHit(idx, x, y);
    this.addScore(this.theme.scoreScale * 15);
    this.energyPct = Math.min(100, this.energyPct + 8);
    this.setEvent("ENEMY DRONE HIT! +15M", 1.5);
    this.emitHud();
  }

  private fireCosmicLaser(): void {
    if (this.theme.id !== "chillblazer") return;
    if (this.enemyRespawnTimer > 0) {
      // Wave cleared: cannon keeps firing but waits for the next wave.
      this.view.fireCannonAt(null);
      this.emitHud();
      return;
    }
    const target = this.view.pickCannonTarget(this.physics.enemies.filter((e) => e.alive));
    if (target === null) {
      this.view.fireCannonAt(null);
      return;
    }
    const hit = this.physics.destroyEnemy(target);
    this.audio.laserZapEnemies?.(1);
    if (hit) this.view.fireCannonAt(hit);
    this.addScore(this.theme.scoreScale * 50);
    const remaining = this.physics.getAliveEnemyCount();
    const destroyedCount = 3 - remaining;
    if (remaining === 0) {
      this.addScore(this.theme.scoreScale * 150);
      this.enemyRespawnTimer = 2.5;
      this.view.celebrateWaveClear();
      this.setEvent("ALL 3 DESTROYED! +150M WAVE CLEAR!", 2.6);
    } else {
      this.setEvent("LASER HIT! " + destroyedCount + "/3 WALL ENEMY DESTROYED! +50M", 2.2);
    }
    this.emitHud();
  }

  private tickEnemyRespawn(dtSec: number): void {
    if (this.enemyRespawnTimer > 0) {
      this.enemyRespawnTimer -= dtSec;
      if (this.enemyRespawnTimer <= 0) {
        this.enemyRespawnTimer = 0;
        this.physics.respawnAllEnemies();
        this.view.respawnEnemies();
        if (!this.gameOver) {
          this.setEvent("NEW ENEMY WAVE! CHARGE LASER!", 2.0);
          this.emitHud();
        }
      }
    }
  }

  private rampLevels = { left: 1, right: 1 };

  private handleRampRide(side: "left" | "right", label: string): void {
    const level = this.rampLevels[side];
    this.rampLevels[side] = Math.min(9, level + 1);
    this.audio.zoneHit("ramp");
    this.addScore(this.theme.scoreScale * 25 * level);
    this.energyPct = Math.min(100, this.energyPct + 10);
    this.view.addCameraShake(0.05);
    this.setEvent(label + " LEVEL " + level + "!", 2.2);
    this.emitHud();
  }

  private handleRampComplete(label: string): void {
    if (this.theme.id === "quantum") {
      this.setEvent(label + " RUN COMPLETE! GOLD MULTIBALL!", 3.0);
      this.triggerMultiball();
      this.emitHud();
    } else if (this.theme.id === "chillblazer") {
      this.multiplier = Math.min(8, this.multiplier + 1);
      this.addScore(this.theme.scoreScale * 80);
      this.view.triggerCosmicCannon();
      this.setEvent(label + " COMPLETE! COSMIC CANNON!", 2.8);
      this.emitHud();
    }
  }

  private handleZoneTrigger(zone: ZoneDef, ball: BallState): void {
    this.audio.zoneHit(zone.kind);
    this.view.spawnSparks(zone.x, zone.y, zone.color, 16);
    this.view.addCameraShake(0.1);
    this.addScore(zone.score);
    this.energyPct = Math.min(100, this.energyPct + 18);

    if (zone.kind === "wormhole") {
      this.multiplier = Math.min(8, this.multiplier + 1);
      this.physics.captureBallInWormhole(ball, zone.x, zone.y, 0.6);
      this.setEvent("WORMHOLE LOCK! " + this.multiplier + "X BOOST");
    } else if (zone.kind === "core" && this.theme.id === "neon-gravity") {
      // Neon Gravity hole: capture briefly, then fire the ball UP into the upper bumpers.
      this.physics.captureBallForGravityEject(ball, zone.x, zone.y, 0.4);
      this.audio.slingshotHit();
      this.view.spawnSparks(zone.x, zone.y, zone.color, 28);
      this.setEvent("GRAVITY EJECT!", 2.2);
    } else if (zone.kind === "zerog") {
      this.physics.activateZeroG(7.5);
      this.setEvent("ZERO-G FIELD ACTIVE!");
    } else if (zone.kind === "gate" && this.theme.id === "quantum") {
      this.multiplier = Math.min(8, this.multiplier + 1);
      this.setEvent("ENTANGLED GATE " + this.multiplier + "X! GOLD MULTIBALL!", 3.0);
      this.triggerMultiball();
    } else if (zone.kind === "gate") {
      this.multiplier = Math.min(8, this.multiplier + 1);
      this.setEvent("ENTANGLED GATE " + this.multiplier + "X!");
    } else if (zone.id === "cb_cannon_trigger") {
      this.fireCosmicLaser();
    } else if (zone.kind === "bong") {
      this.view.triggerBongPulse();
      this.fireCosmicLaser();
      this.setEvent("COSMIC KUSH MULTIBALL!", 3.2);
      this.triggerMultiball();
    } else if (zone.kind === "collapse") {
      this.setEvent("COLLAPSE WELL GOLD MULTIBALL!", 3.0);
      this.triggerMultiball();
    } else if (zone.kind === "core" && this.energyPct >= 75 && this.multiballCooldown <= 0) {
      this.energyPct = 20;
      this.setEvent(zone.label + " MULTIBALL!", 3.2);
      this.triggerMultiball();
    } else {
      this.setEvent(zone.label + "!");
    }
    this.emitHud();
  }

  private triggerMultiball(): void {
    const maxBalls = this.theme.id === "quantum" || this.theme.id === "chillblazer" ? 4 : 3;
    if (this.physics.balls.length >= maxBalls) return;
    this.multiballCooldown = 10;
    this.audio.multiball();
    this.view.addCameraShake(0.18);
    this.view.spawnSparks(PLAYFIELD_BOUNDS.centerX, 460, this.theme.primaryColor, 26);
    if (this.theme.id === "chillblazer") {
      this.view.triggerCosmicCannon();
    }

    const toSpawn = Math.min(maxBalls - 1, maxBalls - this.physics.balls.length);
    const gold = this.theme.id === "quantum";
    const green = this.theme.id === "chillblazer";
    const vxs = [-6.5, 6.5, 0];
    for (let i = 0; i < toSpawn; i++) {
      this.physics.spawnBallInPlayfield(
        PLAYFIELD_BOUNDS.centerX + (i === 0 ? -18 : i === 1 ? 18 : 0),
        440 + (i === 2 ? -40 : 0),
        vxs[i],
        i === 2 ? -12 : -9.5,
        gold,
        green
      );
    }
  }

  private handleBallDrained(remainingCount: number): void {
    if (remainingCount > 0) {
      this.emitHud();
      return;
    }

    if (this.ballSaveRemaining > 0) {
      this.audio.ballSave();
      this.setEvent("BALL SAVED! RE-LAUNCH", 2.6);
      this.physics.spawnBallInShooter();
      this.emitHud();
      return;
    }

    this.audio.drain();
    if (this.ballNumber < this.totalBalls) {
      this.ballNumber++;
      this.multiplier = 1;
      this.physics.spawnBallInShooter();
      this.setEvent("BALL " + this.ballNumber + " READY · HOLD LAUNCH", 2.8);
    } else {
      this.gameOver = true;
      this.setEvent("GAME OVER · TAP REPLAY", 10);
    }
    this.emitHud();
  }

  public setLeftFlipper(pressed: boolean): void {
    this.audio.unlock();
    if (pressed && !this.physics.leftFlipperPressed) this.audio.flipperUp();
    else if (!pressed && this.physics.leftFlipperPressed) this.audio.flipperDown();
    this.physics.leftFlipperPressed = pressed;
  }

  public setRightFlipper(pressed: boolean): void {
    this.audio.unlock();
    if (pressed && !this.physics.rightFlipperPressed) this.audio.flipperUp();
    else if (!pressed && this.physics.rightFlipperPressed) this.audio.flipperDown();
    this.physics.rightFlipperPressed = pressed;
  }

  public startPlunger(): void {
    this.audio.unlock();
    if (this.gameOver) {
      this.startNewGame();
      return;
    }
    if (this.physics.hasBallInShooter()) {
      this.physics.plungerCharging = true;
    } else {
      this.nudge();
    }
  }

  public endPlunger(): void {
    if (this.physics.plungerCharging) {
      this.physics.releasePlunger();
    }
  }

  public nudge(dirX = 0): void {
    this.audio.unlock();
    this.audio.nudge();
    this.physics.nudgeTable(dirX);
    this.view.addCameraShake(0.11);
    this.setEvent("TABLE NUDGE!", 1.1);
    this.emitHud();
  }

  public toggleCameraMode(): CameraMode {
    const next: CameraMode = this.view.getCameraMode() === "3d" ? "high" : "3d";
    this.view.setCameraMode(next);
    this.emitHud();
    return next;
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    this.emitHud();
    return muted;
  }

  public resize(): void {
    this.view.resize();
  }

  private emitHud(): void {
    this.onHudUpdate({
      tableId: this.theme.id,
      score: this.score,
      bestScore: this.bestScore,
      ballNumber: this.ballNumber,
      totalBalls: this.totalBalls,
      multiplier: this.multiplier,
      activeBalls: this.physics.balls.length,
      ballInShooter: this.physics.hasBallInShooter(),
      ballSaveRemaining: Math.ceil(this.ballSaveRemaining),
      targetsHit: this.targetsHitSet.size,
      targetsTotal: this.theme.targets.length,
      energyPct: Math.round(this.energyPct),
      zeroGActive: this.physics.isZeroGActive(),
      eventText: this.eventText,
      gameOver: this.gameOver,
      cameraMode: this.view.getCameraMode(),
      muted: this.audio.isMuted()
    });
  }

  private loop = (nowMs: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);

    const rawDt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastFrameMs) / 1000));
    this.lastFrameMs = nowMs;

    const fixedDt = 1 / 60;
    this.accumulator += rawDt;
    while (this.accumulator >= fixedDt) {
      this.physics.stepFixed(fixedDt);
      this.accumulator -= fixedDt;
    }

    if (this.ballSaveRemaining > 0 && !this.physics.hasBallInShooter()) {
      const prev = Math.ceil(this.ballSaveRemaining);
      this.ballSaveRemaining = Math.max(0, this.ballSaveRemaining - rawDt);
      if (Math.ceil(this.ballSaveRemaining) !== prev) {
        this.emitHud();
      }
    }
    if (this.multiballCooldown > 0) {
      this.multiballCooldown = Math.max(0, this.multiballCooldown - rawDt);
    }
    this.tickEnemyRespawn(rawDt);
    if (this.eventTimer > 0) {
      this.eventTimer -= rawDt;
      if (this.eventTimer <= 0 && !this.gameOver) {
        this.eventText = this.physics.hasBallInShooter() ? "HOLD LAUNCH TO SHOOT" : this.theme.badgeText;
        this.emitHud();
      }
    }

    this.view.render(rawDt, this.physics.balls);
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.audio.dispose?.();
    this.physics.dispose();
    this.view.dispose();
  }
}
