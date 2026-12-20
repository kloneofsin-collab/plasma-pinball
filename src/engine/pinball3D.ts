import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  BALL_RADIUS,
  FLIPPER_CONFIG,
  PLAYFIELD_BOUNDS,
  PLAYFIELD_WIDTH
} from "../tables/tableConfigs";
import type { CameraMode, TableTheme } from "../types";
import { createCannabisLeafEmblemTexture, createDeckTextures, createOrangeDmdTexture, DECK_MAX_Y, DECK_MIN_Y, DECK_SPAN_Y } from "./deckTextures";
import {  SHOOTER_DIVIDER_TOP_Y, type BallState, type PinballPhysics , CHILL_ENEMY_DEFS } from "./physics";
import { QUANTUM_TUNNEL_POINTS, QUANTUM_RIGHT_MOUTH_INDEX } from "../tables/quantumRamps";

const SCALE = 0.02;
const CENTER_X = PLAYFIELD_WIDTH * 0.5;
const CENTER_Y = (DECK_MIN_Y + DECK_MAX_Y) * 0.5;
const BALL_R_3D = BALL_RADIUS * SCALE; // ~0.21

function to3D(x: number, y: number, h = 0): THREE.Vector3 {
  return new THREE.Vector3((x - CENTER_X) * SCALE, h, (y - CENTER_Y) * SCALE);
}

interface BallVisual {
  mesh: THREE.Mesh;
  halo: THREE.Sprite;
  light: THREE.PointLight;
  trailMesh: THREE.Mesh;
  trailGeo: THREE.BufferGeometry;
  gold: boolean;
  green: boolean;
}

interface BumperVisual {
  group: THREE.Group;
  capMat: THREE.MeshStandardMaterial;
  ringMat: THREE.MeshStandardMaterial;
  pulse: number;
  baseY: number;
}

interface TargetVisual {
  mesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  hit: boolean;
  flash: number;
}

interface SparkParticle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
}

export class Pinball3DRenderer {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  private readonly container: HTMLElement;
  private readonly theme: TableTheme;
  private readonly physics: PinballPhysics;

  private pmremGenerator: THREE.PMREMGenerator;
  private envRenderTarget: THREE.WebGLRenderTarget;
  private haloMap: THREE.CanvasTexture;

  private ballVisuals = new Map<number, BallVisual>();
  private bumperVisuals = new Map<string, BumperVisual>();
  private targetVisuals = new Map<number, TargetVisual>();
  private slingshotMats: { left?: THREE.MeshStandardMaterial; right?: THREE.MeshStandardMaterial } = {};
  private slingshotPulse = { left: 0, right: 0 };

  private leftFlipperGroup!: THREE.Group;
  private rightFlipperGroup!: THREE.Group;
  private plungerSpringMesh!: THREE.Mesh;
  private plungerRodMesh!: THREE.Mesh;

  // Table-specific animated 3D centerpieces
  private animatedSpinners: { obj: THREE.Object3D; sx: number; sy: number; sz: number; baseY?: number; bob?: number }[] = [];
  private zeroGAuraMesh: THREE.Mesh | null = null;
  private dmdMat: THREE.MeshBasicMaterial | null = null;
  private bongLiquidMat: THREE.MeshStandardMaterial | null = null;
  private bongBubbles: { mesh: THREE.Mesh; phase: number; speed: number; r: number }[] = [];
  private bongPulse = 0;
  private cannonBeamMesh: THREE.Mesh | null = null;
  private cannonBeamCoreMesh: THREE.Mesh | null = null;
  private cannonFlash = 0;
  private cannonFlashCount = 0;
  private cannonGroup: THREE.Group | null = null;
  private cannonSightMesh: THREE.Mesh | null = null;
  private cannonSweepYaw = 0;
  private cannonLockYaw: number | null = null;
  private cannonLockTimer = 0;
  private cannonBeamLen = 1;
  private lastCannonTarget: number | null = null;
  private enemyVisuals: {
    group: THREE.Group;
    coreMat: THREE.MeshStandardMaterial;
    ring: THREE.Mesh;
    alive: boolean;
    hitFlash: number;
    spawnScale: number;
    baseY: number;
    phase: number;
  }[] = [];
  private sparks: SparkParticle[] = [];
  private sparkGeo = new THREE.SphereGeometry(0.055, 6, 6);

  // Camera state
  private cameraMode: CameraMode = "3d";
  private currentCamPos = new THREE.Vector3(0, 14.5, 11.8);
  private currentCamLook = new THREE.Vector3(0, -0.3, 0.4);
  private shakeIntensity = 0;
  private elapsed = 0;
  private disposed = false;

  constructor(container: HTMLElement, theme: TableTheme, physics: PinballPhysics) {
    this.container = container;
    this.theme = theme;
    this.physics = physics;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      alpha: false
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(container.clientWidth || 393, container.clientHeight || 851);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = false; // crisp & 60fps on mobile Android
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x04050c);
    this.scene.fog = new THREE.FogExp2(0x04050c, 0.016);

    const aspect = (container.clientWidth || 393) / (container.clientHeight || 851);
    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 80);

    // Real-time metallic & chrome PBR reflections via RoomEnvironment
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.envRenderTarget = this.pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRenderTarget.texture;

    const textures = createDeckTextures(theme);
    this.haloMap = textures.haloMap;

    this.setupLights();
    this.buildCabinetAndDeck(textures.colorMap, textures.emissiveMap, textures.backglassMap);
    this.buildInlanesAndSlingshots();
    this.buildThemeRails();
    this.buildBumpers();
    this.buildTargets();
    this.buildFlippers();
    this.buildPlunger();
    this.buildCenterpieces();

    this.snapCameraImmediate();
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x090b18, 0.72);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(4.5, 16, 7.5);
    this.scene.add(key);

    const rimPrimary = new THREE.PointLight(this.theme.primaryColor, 2.2, 22, 1.6);
    rimPrimary.position.set(-4.6, 3.8, -3.5);
    this.scene.add(rimPrimary);

    const rimSecondary = new THREE.PointLight(this.theme.secondaryColor, 2.2, 22, 1.6);
    rimSecondary.position.set(4.6, 3.8, 2.0);
    this.scene.add(rimSecondary);

    const backglassGlow = new THREE.PointLight(this.theme.primaryColor, 1.8, 16, 1.8);
    backglassGlow.position.set(0, 4.6, -7.2);
    this.scene.add(backglassGlow);
  }

  private buildCabinetAndDeck(
    colorMap: THREE.CanvasTexture,
    emissiveMap: THREE.CanvasTexture,
    backglassMap: THREE.CanvasTexture
  ): void {
    const deckW = PLAYFIELD_WIDTH * SCALE;
    const deckL = DECK_SPAN_Y * SCALE;

    // 1. Playfield Deck Plane
    const deckGeo = new THREE.PlaneGeometry(deckW, deckL);
    const deckMat = new THREE.MeshStandardMaterial({
      map: colorMap,
      emissive: new THREE.Color(0xffffff),
      emissiveMap,
      emissiveIntensity: 0.75,
      roughness: 0.34,
      metalness: 0.38
    });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.rotation.x = -Math.PI / 2;
    deck.position.set(0, 0, 0);
    this.scene.add(deck);

    // 2. Cabinet Under-body Box
    const cabGeo = new THREE.BoxGeometry(deckW + 1.0, 1.6, deckL + 1.1);
    const cabMat = new THREE.MeshStandardMaterial({
      color: this.theme.cabinetColor,
      metalness: 0.75,
      roughness: 0.32
    });
    const cab = new THREE.Mesh(cabGeo, cabMat);
    cab.position.set(0, -0.84, 0);
    this.scene.add(cab);

    // 3. Thick Beveled Cabinet Side Walls + Glowing Neon LED Side Rails
    const wallMat = new THREE.MeshStandardMaterial({
      color: this.theme.id === "quantum" ? 0x161412 : 0x111524,
      metalness: 0.85,
      roughness: 0.25
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: this.theme.trimColor,
      emissive: this.theme.trimColor,
      emissiveIntensity: this.theme.id === "quantum" ? 0.35 : 0.75,
      metalness: this.theme.trimMetalness,
      roughness: 0.2
    });
    const secondaryGlowMat = new THREE.MeshStandardMaterial({
      color: this.theme.secondaryColor,
      emissive: this.theme.secondaryColor,
      emissiveIntensity: 0.85,
      metalness: 0.4,
      roughness: 0.2
    });

    for (const side of [-1, 1]) {
      const wx = side * (deckW * 0.5 + 0.28);
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.15, deckL + 0.9), wallMat);
      sideWall.position.set(wx, 0.38, 0);
      this.scene.add(sideWall);

      // Top metallic bevel strip
      const bevel = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, deckL + 0.96), trimMat);
      bevel.position.set(wx, 0.98, 0);
      this.scene.add(bevel);

      // Inner glowing LED side rail
      const ledRail = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.14, deckL - 0.5),
        side === -1 ? secondaryGlowMat : trimMat
      );
      ledRail.position.set(side * (deckW * 0.5 - 0.04), 0.48, 0);
      this.scene.add(ledRail);
    }

    // 4. Sculpted Bottom Front Apron
    const apron = new THREE.Mesh(new THREE.BoxGeometry(deckW + 1.0, 1.12, 0.56), wallMat);
    apron.position.set(0, 0.35, deckL * 0.5 + 0.28);
    this.scene.add(apron);

    const apronTrim = new THREE.Mesh(new THREE.BoxGeometry(deckW + 1.04, 0.12, 0.62), trimMat);
    apronTrim.position.set(0, 0.92, deckL * 0.5 + 0.28);
    this.scene.add(apronTrim);

    // 5. Elliptical Top Arch Metallic Bumper Wall
    const { archCenterX, archCenterY, archRx, archRy, dividerX } = PLAYFIELD_BOUNDS;
    const archPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 36; i++) {
      const t = Math.PI + (Math.PI * i) / 36;
      const px = archCenterX + Math.cos(t) * archRx;
      const py = archCenterY + Math.sin(t) * archRy;
      archPts.push(to3D(px, py, 0.26));
    }
    const archCurve = new THREE.CatmullRomCurve3(archPts);
    const archTube = new THREE.Mesh(
      new THREE.TubeGeometry(archCurve, 44, 0.14, 10, false),
      trimMat
    );
    this.scene.add(archTube);

    // 6. Shooter Lane Divider Rail
    const divStart = to3D(dividerX, SHOOTER_DIVIDER_TOP_Y, 0.22);
    const divEnd = to3D(dividerX, 848, 0.22);
    const divLen = divStart.distanceTo(divEnd);
    const divMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.42, divLen),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.9,
        roughness: 0.2,
        emissive: this.theme.secondaryColor,
        emissiveIntensity: 0.18
      })
    );
    divMesh.position.set(divStart.x, 0.21, (divStart.z + divEnd.z) * 0.5);
    this.scene.add(divMesh);

    // 7. Glowing Angled 3D Backglass Header at top of cabinet!
    const backglassGroup = new THREE.Group();
    backglassGroup.position.set(0, this.theme.id === "chillblazer" ? 2.65 : 2.35, -deckL * 0.5 - 0.55);
    backglassGroup.rotation.x = 0.22; // tilted slightly toward viewer for crisp readability

    const bgHousing = new THREE.Mesh(new THREE.BoxGeometry(deckW + 1.0, 3.85, 0.55), wallMat);
    backglassGroup.add(bgHousing);

    const bgFrame = new THREE.Mesh(new THREE.BoxGeometry(deckW + 1.06, 3.92, 0.42), trimMat);
    bgFrame.position.z = -0.02;
    backglassGroup.add(bgFrame);

    const bgScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(deckW + 0.55, 3.45),
      new THREE.MeshBasicMaterial({ map: backglassMap })
    );
    bgScreen.position.z = 0.29;
    backglassGroup.add(bgScreen);

    if (this.theme.id === "chillblazer") {
      // Glowing Orange Dot-Matrix LED Display ("CHILLBLAZER") right beneath backglass header
      const dmdBezel = new THREE.Mesh(
        new THREE.BoxGeometry(deckW * 0.78, 0.74, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x0b0706, metalness: 0.85, roughness: 0.25 })
      );
      dmdBezel.position.set(0, -2.18, 0.34);
      backglassGroup.add(dmdBezel);

      const dmdTex = createOrangeDmdTexture("CHILLBLAZER");
      this.dmdMat = new THREE.MeshBasicMaterial({ map: dmdTex });
      const dmdScreen = new THREE.Mesh(new THREE.PlaneGeometry(deckW * 0.73, 0.56), this.dmdMat);
      dmdScreen.position.set(0, -2.18, 0.48);
      backglassGroup.add(dmdScreen);
    }

    this.scene.add(backglassGroup);

    // 8. Lower Apron Funnel Guide Walls
    const addVisualWall = (x1: number, y1: number, x2: number, y2: number, color: number) => {
      const p1 = to3D(x1, y1, 0.2);
      const p2 = to3D(x2, y2, 0.2);
      const len = p1.distanceTo(p2);
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(len, 0.36, 0.18),
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          metalness: 0.85,
          roughness: 0.22,
          emissive: color,
          emissiveIntensity: 0.25
        })
      );
      mesh.position.set((p1.x + p2.x) * 0.5, 0.18, (p1.z + p2.z) * 0.5);
      mesh.rotation.y = -angle;
      this.scene.add(mesh);
    };
    addVisualWall(PLAYFIELD_BOUNDS.leftWallX, 738, 158, 838, this.theme.secondaryColor);
    addVisualWall(PLAYFIELD_BOUNDS.dividerX, 738, 340, 838, this.theme.primaryColor);
  }

  private buildInlanesAndSlingshots(): void {
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.12
    });

    // 3D Tubular Inlane Rails with Chrome Posts
    for (const rail of this.physics.inlaneRails) {
      const pts = rail.points.map((p) => to3D(p.x, p.y, 0.24));
      const curve = new THREE.CatmullRomCurve3(pts);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 18, 0.085, 8, false),
        new THREE.MeshStandardMaterial({
          color: 0xcbd5e1,
          metalness: 0.92,
          roughness: 0.16,
          emissive: rail.side === "left" ? this.theme.secondaryColor : this.theme.primaryColor,
          emissiveIntensity: 0.35
        })
      );
      this.scene.add(tube);

      for (const p of pts) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.34, 12), chromeMat);
        post.position.set(p.x, 0.17, p.z);
        this.scene.add(post);
      }
    }

    // 3D Triangular Neon Slingshots
    for (const s of this.physics.slingshotPolygons) {
      const shape = new THREE.Shape();
      const v0 = to3D(s.vertices[0].x, s.vertices[0].y, 0);
      shape.moveTo(v0.x, -v0.z);
      for (let i = 1; i < s.vertices.length; i++) {
        const vi = to3D(s.vertices[i].x, s.vertices[i].y, 0);
        shape.lineTo(vi.x, -vi.z);
      }
      shape.closePath();

      const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 2
      });
      extrudeGeo.rotateX(-Math.PI / 2);

      const isChill = this.theme.id === "chillblazer";
      const slingColor = isChill ? 0x22ff66 : s.side === "left" ? this.theme.secondaryColor : this.theme.primaryColor;
      const bandColor = isChill ? 0xf5c542 : slingColor;
      const mat = new THREE.MeshStandardMaterial({
        color: isChill ? 0x0b2416 : 0x161b2e,
        metalness: 0.72,
        roughness: 0.24,
        emissive: slingColor,
        emissiveIntensity: 0.52
      });
      this.slingshotMats[s.side] = mat;

      const mesh = new THREE.Mesh(extrudeGeo, mat);
      mesh.position.y = 0.02;
      this.scene.add(mesh);

      // Glowing elastic rubber band around slingshot perimeter
      const bandPts = [...s.vertices, s.vertices[0]].map((p) => to3D(p.x, p.y, 0.22));
      const bandCurve = new THREE.CatmullRomCurve3(bandPts);
      const band = new THREE.Mesh(
        new THREE.TubeGeometry(bandCurve, 20, 0.048, 6, false),
        new THREE.MeshBasicMaterial({ color: bandColor })
      );
      this.scene.add(band);

      if (isChill) {
        // Glowing neon-green cannabis leaf emblem on top of each gold-trimmed slingshot
        const cx = (s.vertices[0].x + s.vertices[1].x + s.vertices[2].x) / 3;
        const cy = (s.vertices[0].y + s.vertices[1].y + s.vertices[2].y) / 3;
        const leafTex = createCannabisLeafEmblemTexture();
        const leafPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(0.66, 0.66),
          new THREE.MeshBasicMaterial({ map: leafTex, transparent: true, depthWrite: false })
        );
        leafPlane.rotation.x = -Math.PI / 2;
        leafPlane.rotation.z = s.side === "left" ? -0.28 : 0.28;
        leafPlane.position.copy(to3D(cx, cy, 0.43));
        this.scene.add(leafPlane);
      }
    }
  }

  private buildThemeRails(): void {
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.96,
      roughness: 0.1
    });

    if (this.theme.id === "quantum") this.buildQuantumRamps();

    for (const rail of this.theme.rails) {
      if ((this.theme.id === "quantum" || this.theme.id === "chillblazer") && rail.elevated) continue; // replaced by real 3D ramps
      const h = rail.elevated ? 0.58 : 0.26;
      const pts = rail.points.map((p) => to3D(p.x, p.y, h));
      const curve = new THREE.CatmullRomCurve3(pts);

      const mat = new THREE.MeshStandardMaterial({
        color: rail.color,
        emissive: rail.color,
        emissiveIntensity: rail.elevated ? 0.72 : 0.45,
        metalness: 0.75,
        roughness: 0.18,
        transparent: Boolean(rail.elevated),
        opacity: rail.elevated ? 0.72 : 1.0
      });

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, Math.max(16, rail.points.length * 10), rail.elevated ? 0.11 : 0.09, 10, false),
        mat
      );
      this.scene.add(tube);

      // Support posts at ends
      for (const idx of [0, pts.length - 1]) {
        const p = pts[idx];
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, h, 10), chromeMat);
        post.position.set(p.x, h * 0.5, p.z);
        this.scene.add(post);
      }
    }
  }

  /** Twin elevated translucent cyan/gold S-curve ramps for Quantum Pinball. */
  private buildQuantumRamps(): void {
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5c542,
      emissive: 0xf5c542,
      emissiveIntensity: 0.3,
      metalness: 0.92,
      roughness: 0.22
    });
    const cyanRailMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.9,
      metalness: 0.35,
      roughness: 0.18
    });
    // Clear translucent crystal glass tunnel
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbff6ff,
      emissive: 0x00d8ff,
      emissiveIntensity: 0.12,
      transparent: true,
      opacity: 0.2,
      metalness: 0.05,
      roughness: 0.05,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const pts = QUANTUM_TUNNEL_POINTS;
    // Tube centre sits at the ball centre height (ride height + ball radius) so the ball rides dead-centre.
    const center = pts.map((p) => to3D(p.x, p.y, p.h + BALL_R_3D));
    const curve = new THREE.CatmullRomCurve3(center, false, "catmullrom", 0.5);
    const N = 260;
    const R = 0.36;
    this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, N, R, 18, false), glassMat));

    const sampled = curve.getSpacedPoints(N);
    const side = (i: number) => {
      const a = sampled[Math.max(0, i - 1)];
      const b = sampled[Math.min(sampled.length - 1, i + 1)];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz) || 1;
      return { x: -dz / len, z: dx / len };
    };

    // Twin glowing cyan LED guide rails wrapped along the tunnel sides
    for (const sgn of [-1, 1]) {
      const railPts = sampled.map((c, i) => {
        const n = side(i);
        return new THREE.Vector3(c.x + n.x * (R + 0.015) * sgn, c.y, c.z + n.z * (R + 0.015) * sgn);
      });
      this.scene.add(
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), N, 0.035, 8, false), cyanRailMat)
      );
    }

    // Periodic metallic gold ring ribs + subtle gold support struts
    const frames = curve.computeFrenetFrames(N, false);
    for (let i = 4; i < N - 2; i += 11) {
      const c = sampled[i];
      const rib = new THREE.Mesh(new THREE.TorusGeometry(R + 0.03, 0.028, 8, 28), goldMat);
      const tangent = frames.tangents[i];
      rib.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tangent.clone().normalize());
      rib.position.copy(c);
      this.scene.add(rib);

      if ((i - 4) % 33 === 0 && c.y > 0.45) {
        const h = c.y - R * 0.8;
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.065, h, 10), goldMat);
        pillar.position.set(c.x, h * 0.5, c.z);
        this.scene.add(pillar);
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.05, 12), goldMat);
        foot.position.set(c.x, 0.025, c.z);
        this.scene.add(foot);
      }
    }

    // Gold mouth rings at both tunnel entrances
    for (const idx of [0, QUANTUM_RIGHT_MOUTH_INDEX]) {
      const p = pts[idx];
      const m = to3D(p.x, p.y, p.h + BALL_R_3D);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(R + 0.05, 0.04, 8, 28), goldMat);
      const t = idx === 0 ? curve.getTangent(0) : curve.getTangent(QUANTUM_RIGHT_MOUTH_INDEX / (pts.length - 1));
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), t.clone().normalize());
      ring.position.copy(m);
      this.scene.add(ring);
    }

    // Wide glowing flared entrance funnel on the shortened (raised) left mouth, opening down toward the flippers
    {
      const t0 = curve.getTangent(0).clone().normalize(); // points up into the tunnel
      const m0 = center[0].clone();
      const flareMat = new THREE.MeshPhysicalMaterial({
        color: 0xd8fbff, emissive: 0x00e5ff, emissiveIntensity: 0.35,
        transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, roughness: 0.05
      });
      const flareLen = 0.62;
      const funnel = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.34, flareLen, 24, 1, true), flareMat);
      funnel.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), t0);
      funnel.position.copy(m0).addScaledVector(t0, -flareLen * 0.5 + 0.02);
      this.scene.add(funnel);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(R + 0.35, 0.06, 8, 36), goldMat);
      lip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), t0);
      lip.position.copy(m0).addScaledVector(t0, -flareLen + 0.02);
      this.scene.add(lip);
      const lipGlow = new THREE.Mesh(new THREE.TorusGeometry(R + 0.44, 0.028, 6, 36), cyanRailMat);
      lipGlow.quaternion.copy(lip.quaternion);
      lipGlow.position.copy(lip.position);
      this.scene.add(lipGlow);
      for (const off of [-1, 1]) {
        const sideDir = new THREE.Vector3(-t0.z, 0, t0.x).normalize();
        const base = lip.position.clone().addScaledVector(sideDir, off * (R + 0.34));
        const h = Math.max(0.1, base.y);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, h, 8), goldMat);
        post.position.set(base.x, h * 0.5, base.z);
        this.scene.add(post);
      }
    }

    // Glowing entrance arrows on the deck leading up into each mouth
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.8, side: THREE.DoubleSide });
    {
      const mx = pts[0].x + 10;
      const pad = new THREE.Mesh(new THREE.CircleGeometry(0.95, 32), new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide }));
      pad.rotation.x = -Math.PI / 2;
      const pc = to3D(mx, pts[0].y + 34, 0.015);
      pad.position.set(pc.x, 0.015, pc.z);
      this.scene.add(pad);
      for (let k = 0; k < 3; k++) {
        const a = to3D(mx + 14 + k * 12, pts[0].y + 62 + k * 40, 0.02);
        const shape = new THREE.Shape();
        shape.moveTo(0, -0.17);
        shape.lineTo(0.16, 0.1);
        shape.lineTo(0.05, 0.1);
        shape.lineTo(0.05, 0.2);
        shape.lineTo(-0.05, 0.2);
        shape.lineTo(-0.05, 0.1);
        shape.lineTo(-0.16, 0.1);
        shape.closePath();
        const arrow = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: 0xf5c542, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
        arrow.rotation.x = -Math.PI / 2;
        arrow.rotation.z = 0.28; // angled up-left straight into the raised mouth
        arrow.position.set(a.x, 0.02, a.z);
        this.scene.add(arrow);
      }
    }
    for (const mx of [420]) {
      for (let k = 0; k < 2; k++) {
        const a = to3D(mx, 700 + k * 30, 0.02);
        const shape = new THREE.Shape();
        shape.moveTo(0, -0.13);
        shape.lineTo(0.12, 0.08);
        shape.lineTo(0.04, 0.08);
        shape.lineTo(0.04, 0.16);
        shape.lineTo(-0.04, 0.16);
        shape.lineTo(-0.04, 0.08);
        shape.lineTo(-0.12, 0.08);
        shape.closePath();
        const arrow = new THREE.Mesh(new THREE.ShapeGeometry(shape), arrowMat);
        arrow.rotation.x = -Math.PI / 2;
        arrow.position.set(a.x, 0.02, a.z);
        this.scene.add(arrow);
      }
    }
  }

  private buildBumpers(): void {
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.12
    });

    for (const b of this.theme.bumpers) {
      const r = b.radius * SCALE;
      const pos = to3D(b.x, b.y, 0);
      const group = new THREE.Group();
      group.position.copy(pos);

      const sides = b.shape === "hex" ? 6 : 24;

      // Metallic base skirt
      const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.06, r * 1.15, 0.16, sides), chromeMat);
      base.position.y = 0.08;
      group.add(base);

      // Glowing neon collar ring
      const ringMat = new THREE.MeshStandardMaterial({
        color: b.color,
        emissive: b.color,
        emissiveIntensity: 0.85,
        metalness: 0.4,
        roughness: 0.2
      });
      const collar = new THREE.Mesh(new THREE.TorusGeometry(r * 0.95, 0.06, 10, sides), ringMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.26;
      group.add(collar);

      // Top cap / dome / quantum orb
      const capMat = new THREE.MeshStandardMaterial({
        color: b.shape === "orb" ? b.color : 0x161c32,
        emissive: b.accent,
        emissiveIntensity: b.shape === "orb" ? 0.65 : 0.55,
        metalness: b.shape === "orb" ? 0.92 : 0.65,
        roughness: 0.18
      });

      if (b.shape === "orb") {
        const orb = new THREE.Mesh(new THREE.SphereGeometry(r * 0.84, 20, 20), capMat);
        orb.position.y = 0.46;
        group.add(orb);
        const haloRing = new THREE.Mesh(new THREE.TorusGeometry(r * 1.08, 0.025, 8, 28), ringMat);
        haloRing.position.y = 0.46;
        haloRing.rotation.x = 0.9;
        group.add(haloRing);
        this.animatedSpinners.push({ obj: haloRing, sx: 0.4, sy: 1.8, sz: 0.6 });
      } else if (b.shape === "cone") {
        // Golden cone bumper with metallic gold faceted cone + glowing tip jewel
        const coneMat = new THREE.MeshStandardMaterial({
          color: 0xf5c542,
          emissive: 0xd99a12,
          emissiveIntensity: 0.45,
          metalness: 0.92,
          roughness: 0.16
        });
        const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 0.86, 0.54, 16), coneMat);
        cone.position.y = 0.5;
        group.add(cone);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(r * 0.22, 12, 12), ringMat);
        tip.position.y = 0.78;
        group.add(tip);
      } else {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.88, r * 0.96, 0.26, sides), capMat);
        cap.position.y = 0.36;
        group.add(cap);
        const jewel = new THREE.Mesh(new THREE.SphereGeometry(r * 0.45, 14, 14), ringMat);
        jewel.position.y = 0.5;
        jewel.scale.y = 0.55;
        group.add(jewel);
      }

      // Neon Gravity floating holographic hex beacons above the top 3 holo nodes!
      if (this.theme.id === "neon-gravity" && b.label) {
        const holoGeo = new THREE.CylinderGeometry(r * 1.25, r * 1.25, 0.08, 6, 1, true);
        const holoMat = new THREE.MeshBasicMaterial({
          color: b.color,
          wireframe: true,
          transparent: true,
          opacity: 0.72
        });
        const holo = new THREE.Mesh(holoGeo, holoMat);
        holo.position.y = 1.35;
        holo.rotation.x = Math.PI / 2;
        group.add(holo);
        this.animatedSpinners.push({ obj: holo, sx: 0, sy: 0, sz: 1.2, baseY: 1.35, bob: 0.12 });
      }

      this.scene.add(group);
      this.bumperVisuals.set(b.id, { group, capMat, ringMat, pulse: 0, baseY: 0 });
    }
  }

  private buildTargets(): void {
    for (const t of this.theme.targets) {
      const geo = new THREE.BoxGeometry(t.width * SCALE, 0.32, t.height * SCALE * 1.15);
      const mat = new THREE.MeshStandardMaterial({
        color: t.color,
        emissive: t.color,
        emissiveIntensity: 0.55,
        metalness: 0.5,
        roughness: 0.22
      });
      const mesh = new THREE.Mesh(geo, mat);
      const pos = to3D(t.x, t.y, 0.16);
      mesh.position.copy(pos);
      mesh.rotation.y = -(t.angleDeg * Math.PI) / 180;
      if (this.theme.id === "chillblazer") {
        // Golden cone topper on each ChillBlazer drop target
        const coneCap = new THREE.Mesh(
          new THREE.ConeGeometry(0.11, 0.22, 10),
          new THREE.MeshStandardMaterial({
            color: 0xf5c542,
            emissive: 0xfbbf24,
            emissiveIntensity: 0.5,
            metalness: 0.92,
            roughness: 0.18
          })
        );
        coneCap.position.y = 0.26;
        mesh.add(coneCap);
      }
      this.scene.add(mesh);
      this.targetVisuals.set(t.id, { mesh, mat, hit: false, flash: 0 });
    }
  }

  private buildFlippers(): void {
    const buildBat = (cfg: typeof FLIPPER_CONFIG.left, glowColor: number) => {
      const group = new THREE.Group();
      const pivot = to3D(cfg.pivotX, cfg.pivotY, 0.22);
      group.position.copy(pivot);

      const len = cfg.length * SCALE;
      const thick = cfg.thickness * SCALE;

      // Tapered sculpted flipper body along +X from pivot (0 -> len)
      const batMat = new THREE.MeshStandardMaterial({
        color: this.theme.id === "quantum" ? 0xf5c542 : 0x1e293b,
        metalness: 0.88,
        roughness: 0.18,
        emissive: glowColor,
        emissiveIntensity: 0.28
      });

      const bat = new THREE.Mesh(new THREE.BoxGeometry(len, 0.26, thick * 0.9), batMat);
      bat.position.x = len * 0.5;
      group.add(bat);

      // Glowing neon rubber edge strip
      const rubberMat = new THREE.MeshStandardMaterial({
        color: glowColor,
        emissive: glowColor,
        emissiveIntensity: 0.82,
        roughness: 0.25,
        metalness: 0.2
      });
      const rubber = new THREE.Mesh(new THREE.BoxGeometry(len + 0.04, 0.14, thick * 1.06), rubberMat);
      rubber.position.x = len * 0.5;
      group.add(rubber);

      // Chrome pivot cap & tip cap
      const chromeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.1 });
      const pivotCap = new THREE.Mesh(new THREE.CylinderGeometry(thick * 0.62, thick * 0.68, 0.34, 16), chromeMat);
      group.add(pivotCap);

      const tipCap = new THREE.Mesh(new THREE.CylinderGeometry(thick * 0.42, thick * 0.46, 0.28, 14), rubberMat);
      tipCap.position.x = len;
      group.add(tipCap);

      this.scene.add(group);
      return group;
    };

    const leftFlipColor = this.theme.id === "chillblazer" ? 0x22ff66 : this.theme.secondaryColor;
    const rightFlipColor = this.theme.id === "chillblazer" ? 0x22ff66 : this.theme.primaryColor;
    this.leftFlipperGroup = buildBat(FLIPPER_CONFIG.left, leftFlipColor);
    this.rightFlipperGroup = buildBat(FLIPPER_CONFIG.right, rightFlipColor);
  }

  private buildPlunger(): void {
    const sx = (PLAYFIELD_BOUNDS.shooterCenterX - CENTER_X) * SCALE;
    const baseZ = (PLAYFIELD_BOUNDS.shooterRestY + 34 - CENTER_Y) * SCALE;

    // Coiled helical metallic spring
    const coilPts: THREE.Vector3[] = [];
    const turns = 7;
    const steps = 70;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * turns * Math.PI * 2;
      coilPts.push(new THREE.Vector3(Math.cos(a) * 0.13, Math.sin(a) * 0.13, t * 1.15));
    }
    const springGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 64, 0.025, 6, false);
    const springMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.14
    });
    this.plungerSpringMesh = new THREE.Mesh(springGeo, springMat);
    this.plungerSpringMesh.position.set(sx, 0.22, baseZ - 0.15);
    this.scene.add(this.plungerSpringMesh);

    // Glowing plunger head & rod
    const rodMat = new THREE.MeshStandardMaterial({
      color: this.theme.secondaryColor,
      emissive: this.theme.secondaryColor,
      emissiveIntensity: 0.65,
      metalness: 0.7,
      roughness: 0.2
    });
    this.plungerRodMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 16), rodMat);
    this.plungerRodMesh.rotation.x = Math.PI / 2;
    this.plungerRodMesh.position.set(sx, 0.22, baseZ - 0.18);
    this.scene.add(this.plungerRodMesh);
  }

  private buildCenterpieces(): void {
    if (this.theme.id === "plasma") {
      // Animated rotating 3D Quantum Reactor core at top center + Wormhole vortex ring + Plasma Core ring
      const reactorPos = to3D(249, 250, 0.85);
      const reactorGroup = new THREE.Group();
      reactorGroup.position.copy(reactorPos);

      const coreSphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.32, 1),
        new THREE.MeshStandardMaterial({
          color: 0xc084fc,
          emissive: 0xa855f7,
          emissiveIntensity: 0.8,
          wireframe: true
        })
      );
      const outerRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.04, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.8 })
      );
      reactorGroup.add(coreSphere, outerRing);
      this.scene.add(reactorGroup);
      this.animatedSpinners.push({ obj: coreSphere, sx: 0.8, sy: 1.5, sz: 0.4 });
      this.animatedSpinners.push({ obj: outerRing, sx: 1.2, sy: 0.5, sz: 0.9 });

      // Wormhole spinning vortex ring
      const whRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.045, 10, 28),
        new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 0.85 })
      );
      whRing.position.copy(to3D(428, 508, 0.08));
      whRing.rotation.x = Math.PI / 2;
      this.scene.add(whRing);
      this.animatedSpinners.push({ obj: whRing, sx: 0, sy: 0, sz: 2.2 });
    } else if (this.theme.id === "neon-gravity") {
      // Rotating 3D Gravity Core gyroscope rings + Zero-G Zone pulsing ring
      const gyroGroup = new THREE.Group();
      gyroGroup.position.copy(to3D(249, 416, 0.55));
      const r1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.035, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xec4899, emissiveIntensity: 0.8 })
      );
      const r2 = new THREE.Mesh(
        new THREE.TorusGeometry(0.45, 0.035, 10, 28),
        new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 0.8 })
      );
      gyroGroup.add(r1, r2);
      this.scene.add(gyroGroup);
      this.animatedSpinners.push({ obj: r1, sx: 1.3, sy: 0.9, sz: 0.4 });
      this.animatedSpinners.push({ obj: r2, sx: -0.7, sy: 1.6, sz: 0.8 });

      const zg = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.78, 32),
        new THREE.MeshBasicMaterial({
          color: 0x22d3ee,
          transparent: true,
          opacity: 0.25,
          side: THREE.DoubleSide
        })
      );
      zg.rotation.x = -Math.PI / 2;
      zg.position.copy(to3D(249, 534, 0.04));
      this.scene.add(zg);
      this.zeroGAuraMesh = zg;
    } else if (this.theme.id === "chillblazer") {
      // 1. Glowing Neon-Green 3D Glass Bong Multiball Lock Tower (upper-left at 112, 294)
      const bongGroup = new THREE.Group();
      bongGroup.position.copy(to3D(112, 294, 0.04));

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x86efac,
        emissive: 0x22ff66,
        emissiveIntensity: 0.28,
        transparent: true,
        opacity: 0.36,
        metalness: 0.08,
        roughness: 0.06,
        side: THREE.DoubleSide,
        depthWrite: false
      });

      this.bongLiquidMat = new THREE.MeshStandardMaterial({
        color: 0x22ff66,
        emissive: 0x39ff14,
        emissiveIntensity: 1.05,
        roughness: 0.15,
        metalness: 0.2,
        transparent: true,
        opacity: 0.85
      });

      // Bulbous glowing glass base + glowing neon-green liquid chamber
      const baseBulb = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 18), glassMat);
      baseBulb.scale.set(1, 0.86, 1);
      baseBulb.position.y = 0.42;
      bongGroup.add(baseBulb);

      const liquidCore = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 16), this.bongLiquidMat);
      liquidCore.scale.set(1, 0.72, 1);
      liquidCore.position.y = 0.32;
      bongGroup.add(liquidCore);

      // Vertical translucent glass neck + glowing emerald mouthpiece rim
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 1.12, 20, 1, true), glassMat);
      neck.position.y = 1.24;
      bongGroup.add(neck);

      const rimMat = new THREE.MeshStandardMaterial({
        color: 0x39ff14,
        emissive: 0x22ff66,
        emissiveIntensity: 0.9,
        metalness: 0.3,
        roughness: 0.2
      });
      const mouthpiece = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.045, 10, 22), rimMat);
      mouthpiece.rotation.x = Math.PI / 2;
      mouthpiece.position.y = 1.8;
      bongGroup.add(mouthpiece);

      // Angled glass downstem + metallic gold bowl
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.56, 12), glassMat);
      stem.position.set(0.36, 0.62, 0.14);
      stem.rotation.z = -0.78;
      bongGroup.add(stem);

      const bowl = new THREE.Mesh(
        new THREE.ConeGeometry(0.13, 0.18, 14),
        new THREE.MeshStandardMaterial({
          color: 0xf5c542,
          emissive: 0xd99a12,
          emissiveIntensity: 0.45,
          metalness: 0.92,
          roughness: 0.18
        })
      );
      bowl.rotation.z = Math.PI - 0.78;
      bowl.position.set(0.56, 0.82, 0.14);
      bongGroup.add(bowl);

      // Animated rising neon-green bubbles inside the bong
      const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xbaffc9, transparent: true, opacity: 0.9 });
      for (let i = 0; i < 8; i++) {
        const bMesh = new THREE.Mesh(new THREE.SphereGeometry(0.042 + (i % 3) * 0.014, 10, 10), bubbleMat);
        bongGroup.add(bMesh);
        this.bongBubbles.push({
          mesh: bMesh,
          phase: i * 0.9,
          speed: 0.85 + (i % 4) * 0.25,
          r: 0.05 + (i % 3) * 0.035
        });
      }

      // Glowing Bong Lock ring on deck
      const lockRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.042, 10, 28), rimMat);
      lockRing.rotation.x = Math.PI / 2;
      lockRing.position.y = 0.05;
      bongGroup.add(lockRing);
      this.animatedSpinners.push({ obj: lockRing, sx: 0, sy: 0, sz: 1.5 });

      const bongLight = new THREE.PointLight(0x22ff66, 2.0, 5.2, 1.8);
      bongLight.position.set(0, 1.0, 0);
      bongGroup.add(bongLight);

      this.scene.add(bongGroup);

      // 2. Central Metallic Cosmic Cannon (mid-right at 412, 536 aimed straight through the 3 Enemy Drones!)
      const cannonPos = to3D(412, 536, 0.44);
      const leafTarget = to3D(108, 506, 0.42);
      const cannonGroup = new THREE.Group();
      cannonGroup.position.copy(cannonPos);
      this.cannonGroup = cannonGroup;

      const aimDir = new THREE.Vector3().subVectors(leafTarget, cannonPos);
      const aimLen = aimDir.length();
      cannonGroup.lookAt(leafTarget);

      const metalMat = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        metalness: 0.94,
        roughness: 0.18
      });
      const darkMetalMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.88,
        roughness: 0.26
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf5c542,
        emissive: 0xd99a12,
        emissiveIntensity: 0.32,
        metalness: 0.92,
        roughness: 0.2
      });
      const plasmaRingMat = new THREE.MeshStandardMaterial({
        color: 0x22ff66,
        emissive: 0x39ff14,
        emissiveIntensity: 1.15
      });

      // Swivel base mount
      const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.36, 16), goldMat);
      mount.position.set(0, -0.22, 0);
      cannonGroup.add(mount);

      // Segmented brushed metallic cannon barrel pointing along +Z
      const breech = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.42, 18), darkMetalMat);
      breech.rotation.x = Math.PI / 2;
      breech.position.z = -0.18;
      cannonGroup.add(breech);

      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.68, 18), metalMat);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.z = 0.28;
      cannonGroup.add(barrel);

      // Glowing neon-green plasma coils along the barrel
      for (const zOff of [0.1, 0.32, 0.54]) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.028, 8, 20), plasmaRingMat);
        coil.position.z = zOff;
        cannonGroup.add(coil);
      }

      const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.16, 18), goldMat);
      muzzle.rotation.x = Math.PI / 2;
      muzzle.position.z = 0.66;
      cannonGroup.add(muzzle);

      // Pre-built Neon-Green Energy Beam spanning straight through all 3 enemies!
      const beamLen = 1;
      this.cannonBeamLen = beamLen;
      const beamGeo = new THREE.CylinderGeometry(0.16, 0.1, beamLen, 14, 1, true);
      beamGeo.rotateX(Math.PI / 2);
      const beamMat = new THREE.MeshBasicMaterial({
        color: 0x22ff66,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      this.cannonBeamMesh = new THREE.Mesh(beamGeo, beamMat);
      this.cannonBeamMesh.position.z = 0.66 + beamLen * 0.5;
      cannonGroup.add(this.cannonBeamMesh);

      const coreGeo = new THREE.CylinderGeometry(0.06, 0.04, beamLen, 10, 1, true);
      coreGeo.rotateX(Math.PI / 2);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xeafff0,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      this.cannonBeamCoreMesh = new THREE.Mesh(coreGeo, coreMat);
      this.cannonBeamCoreMesh.position.z = 0.66 + beamLen * 0.5;
      cannonGroup.add(this.cannonBeamCoreMesh);

      this.scene.add(cannonGroup);

      // Subtle glowing neon-green targeting sightline that sweeps with the cannon
      const sightGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 6, 1, true);
      sightGeo.rotateX(Math.PI / 2);
      this.cannonSightMesh = new THREE.Mesh(
        sightGeo,
        new THREE.MeshBasicMaterial({
          color: 0x39ff14,
          transparent: true,
          opacity: 0.32,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      cannonGroup.add(this.cannonSightMesh);

      // 3. Center Cosmic Leaf pulsing ring at (249, 576)
      const leafRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.04, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0x22ff66, emissive: 0x39ff14, emissiveIntensity: 0.78 })
      );
      leafRing.position.copy(to3D(249, 576, 0.05));
      leafRing.rotation.x = Math.PI / 2;
      this.scene.add(leafRing);
      this.animatedSpinners.push({ obj: leafRing, sx: 0, sy: 0, sz: 1.3 });

      // 4. Three Stylized 3D Enemy Drones along the Cosmic Cannon's laser line!
      const eyeMat = new THREE.MeshStandardMaterial({
        color: 0xff4500,
        emissive: 0xff2a00,
        emissiveIntensity: 1.5
      });
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xf5c542,
        emissive: 0xff3b00,
        emissiveIntensity: 0.72,
        metalness: 0.85,
        roughness: 0.2
      });
      for (const def of CHILL_ENEMY_DEFS) {
        const g = new THREE.Group();
        const baseY = 0.42;
        g.position.copy(to3D(def.x, def.y, baseY));

        const coreMat = new THREE.MeshStandardMaterial({
          color: 0x2e1065,
          emissive: 0x9333ea,
          emissiveIntensity: 0.65,
          metalness: 0.78,
          roughness: 0.22
        });
        const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), coreMat);
        g.add(core);

        // Glowing crimson-orange evil eyes facing the player (+Z)
        for (const ex of [-0.1, 0.1]) {
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), eyeMat);
          eye.position.set(ex, 0.06, 0.24);
          g.add(eye);
        }

        // Spinning spiked halo ring
        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.032, 8, 18), ringMat);
        halo.rotation.x = Math.PI / 2.2;
        g.add(halo);

        this.scene.add(g);
        this.enemyVisuals.push({
          group: g,
          coreMat,
          ring: halo,
          alive: true,
          hitFlash: 0,
          spawnScale: 1,
          baseY,
          phase: def.idx * 1.4
        });
      }
    } else {
      // Quantum Pinball: Rotating 3D Golden Wireframe Quantum Sphere + Entangled Gate + Collapse Well vortex
      const qSphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.54, 1),
        new THREE.MeshStandardMaterial({
          color: 0xf5c542,
          emissive: 0xf5c542,
          emissiveIntensity: 0.55,
          metalness: 0.92,
          roughness: 0.18,
          wireframe: true
        })
      );
      qSphere.position.copy(to3D(249, 242, 0.95));
      this.scene.add(qSphere);
      this.animatedSpinners.push({ obj: qSphere, sx: 0.35, sy: 0.9, sz: 0.25, baseY: 0.95, bob: 0.08 });

      // Entangled Gate ring
      const gateRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.54, 0.04, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0x00f0ff, emissive: 0x00f0ff, emissiveIntensity: 0.75 })
      );
      gateRing.position.copy(to3D(249, 442, 0.07));
      gateRing.rotation.x = Math.PI / 2;
      this.scene.add(gateRing);
      this.animatedSpinners.push({ obj: gateRing, sx: 0, sy: 0, sz: 1.6 });

      // Collapse Well golden-cyan vortex
      const wellRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.66, 0.05, 10, 32),
        new THREE.MeshStandardMaterial({
          color: 0xf5c542,
          emissive: 0xf5c542,
          emissiveIntensity: 0.65,
          metalness: 0.9,
          roughness: 0.2
        })
      );
      wellRing.position.copy(to3D(249, 588, 0.07));
      wellRing.rotation.x = Math.PI / 2;
      this.scene.add(wellRing);
      this.animatedSpinners.push({ obj: wellRing, sx: 0, sy: 0, sz: -1.8 });
    }
  }

  private createBallVisual(gold = false, green = false): BallVisual {
    // Sleek metallic chrome-steel pinball with subtle cool electric-blue glow (or gold for Quantum / neon-green for ChillBlazer multiball)
    const baseColor = green ? 0x6bff95 : gold ? 0xf5c542 : 0xc2ddff;
    const emissiveHex = green ? 0x22ff66 : gold ? 0xd99a12 : 0x2589ff;
    const haloHex = green ? 0x39ff14 : gold ? 0xf6c453 : 0x60a5fa;
    const lightHex = green ? 0x22ff66 : gold ? 0xf5c542 : 0x38bdf8;
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_R_3D, 28, 28),
      new THREE.MeshStandardMaterial({
        color: baseColor,
        metalness: green ? 0.88 : gold ? 0.92 : 0.94,
        roughness: green ? 0.14 : gold ? 0.16 : 0.1,
        emissive: new THREE.Color(emissiveHex),
        emissiveIntensity: green ? 0.46 : gold ? 0.42 : 0.38
      })
    );
    this.scene.add(mesh);

    // Subtle soft outer halo sprite
    const haloMat = new THREE.SpriteMaterial({
      map: this.haloMap,
      color: haloHex,
      transparent: true,
      opacity: green ? 0.32 : gold ? 0.3 : 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(BALL_R_3D * 4.4, BALL_R_3D * 4.4, 1);
    this.scene.add(halo);

    // Gentle low-intensity PointLight that softly kisses nearby rails without washing out the deck
    const light = new THREE.PointLight(lightHex, 1.05, 3.1, 2.0);
    this.scene.add(light);

    // Translucent smooth glowing blue comet/ribbon trail
    const maxPts = 26;
    const vertCount = maxPts * 2;
    const positions = new Float32Array(vertCount * 3);
    const colors = new Float32Array(vertCount * 3);
    const indices: number[] = [];
    for (let i = 0; i < maxPts - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    trailGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    trailGeo.setIndex(indices);
    trailGeo.setDrawRange(0, 0);

    const trailMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const trailMesh = new THREE.Mesh(trailGeo, trailMat);
    trailMesh.frustumCulled = false;
    this.scene.add(trailMesh);

    return { mesh, halo, light, trailMesh, trailGeo, gold, green };
  }

  private updateBallTrail(vis: BallVisual, trail: { x: number; y: number; h?: number }[]): void {
    const n = Math.min(trail.length, 26);
    if (n < 2) {
      vis.trailGeo.setDrawRange(0, 0);
      return;
    }

    const posAttr = vis.trailGeo.getAttribute("position") as THREE.BufferAttribute;
    const colAttr = vis.trailGeo.getAttribute("color") as THREE.BufferAttribute;
    const yBase = BALL_R_3D * 0.72;

    for (let i = 0; i < n; i++) {
      const p = trail[i];
      const pPrev = trail[Math.max(0, i - 1)];
      const pNext = trail[Math.min(n - 1, i + 1)];

      let dx = pNext.x - pPrev.x;
      let dy = pNext.y - pPrev.y;
      const len = Math.hypot(dx, dy) || 1;
      dx /= len;
      dy /= len;

      // Perpendicular in XZ plane
      const nx = -dy;
      const nz = dx;

      const t = i / (n - 1); // 0 = oldest tail, 1 = ball head
      const halfW = BALL_R_3D * 0.78 * Math.pow(t, 0.75);
      const yH = yBase + (p.h || 0);
      const center = to3D(p.x, p.y, yH);

      const vIdx = i * 2;
      posAttr.setXYZ(vIdx, center.x + nx * halfW, yH, center.z + nz * halfW);
      posAttr.setXYZ(vIdx + 1, center.x - nx * halfW, yH, center.z - nz * halfW);

      // Soft sapphire -> cyan-blue fade (subtle, not blown out)
      const fade = Math.pow(t, 1.45);
      let r = (0.12 + 0.14 * t) * fade;
      let g = (0.38 + 0.38 * t) * fade;
      let b = (0.85 + 0.15 * t) * fade;
      if (vis.green) {
        // Soft glowing neon-green trail for ChillBlazer Cosmic Kush Multiball extras
        r = (0.12 + 0.16 * t) * fade;
        g = (0.82 + 0.18 * t) * fade;
        b = (0.28 + 0.22 * t) * fade;
      } else if (vis.gold) {
        // Soft warm-gold trail for Quantum multiball extras
        r = (0.85 + 0.15 * t) * fade;
        g = (0.58 + 0.2 * t) * fade;
        b = (0.12 + 0.12 * t) * fade;
      }
      colAttr.setXYZ(vIdx, r, g, b);
      colAttr.setXYZ(vIdx + 1, r, g, b);
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    vis.trailGeo.setDrawRange(0, (n - 1) * 6);
  }

  public triggerBumperPulse(bumperId: string, x: number, y: number, color: number): void {
    const bv = this.bumperVisuals.get(bumperId);
    if (bv) bv.pulse = 1.0;
    this.spawnSparks(x, y, color, 10);
    this.addCameraShake(0.08);
  }

  public triggerSlingshotPulse(side: "left" | "right", x: number, y: number): void {
    this.slingshotPulse[side] = 1.0;
    const c = side === "left" ? this.theme.secondaryColor : this.theme.primaryColor;
    this.spawnSparks(x, y, c, 8);
    this.addCameraShake(0.06);
  }

  public triggerTargetHit(targetId: number, x: number, y: number, color: number): void {
    const tv = this.targetVisuals.get(targetId);
    if (tv) {
      tv.hit = true;
      tv.flash = 1.0;
      tv.mesh.position.y = 0.07;
    }
    this.spawnSparks(x, y, color, 7);
  }

  public resetTargets(): void {
    for (const tv of this.targetVisuals.values()) {
      tv.hit = false;
      tv.flash = 0.6;
      tv.mesh.position.y = 0.16;
    }
  }

  public spawnSparks(x: number, y: number, color: number, count = 12): void {
    const origin = to3D(x, y, 0.28);
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 1.8 + Math.random() * 3.8;
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.copy(origin);
      this.scene.add(mesh);
      this.sparks.push({
        mesh,
        vx: Math.cos(a) * spd,
        vy: 1.6 + Math.random() * 2.8,
        vz: Math.sin(a) * spd,
        life: 0,
        maxLife: 0.26 + Math.random() * 0.22
      });
    }
  }

  public triggerBongPulse(): void {
    this.bongPulse = 1.0;
    this.spawnSparks(112, 294, 0x22ff66, 22);
  }

  private cannonYawTo(x: number, y: number): number {
    if (!this.cannonGroup) return 0;
    const t = to3D(x, y, 0.42);
    return Math.atan2(t.x - this.cannonGroup.position.x, t.z - this.cannonGroup.position.z);
  }

  private cannonDistTo(x: number, y: number): number {
    if (!this.cannonGroup) return 1;
    const t = to3D(x, y, 0.42);
    return Math.hypot(t.x - this.cannonGroup.position.x, t.z - this.cannonGroup.position.z);
  }

  /** Pick the living wall enemy whose aim angle is closest to the cannon's current sweep angle. */
  public pickCannonTarget(alive: { idx: number; x: number; y: number }[]): number | null {
    if (alive.length === 0) return null;
    const cur = this.cannonGroup ? this.cannonGroup.rotation.y : 0;
    let best = alive[0];
    let bestD = Infinity;
    for (const e of alive) {
      const d = Math.abs(this.cannonYawTo(e.x, e.y) - cur);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best.idx;
  }

  /** Snap the rotating cannon onto the chosen wall enemy and fire the green beam into it. */
  public fireCannonAt(hit: { idx: number; x: number; y: number } | null): void {
    this.cannonFlash = 1.0;
    this.cannonFlashCount++;
    this.addCameraShake(0.16);
    this.lastCannonTarget = hit ? hit.idx : null;
    if (!hit || !this.cannonGroup) return;
    this.cannonLockYaw = this.cannonYawTo(hit.x, hit.y);
    this.cannonLockTimer = 0.75;
    this.cannonGroup.rotation.set(0, this.cannonLockYaw, 0);
    const len = Math.max(0.5, this.cannonDistTo(hit.x, hit.y) - 0.62);
    for (const m of [this.cannonBeamMesh, this.cannonBeamCoreMesh]) {
      if (!m) continue;
      m.scale.z = len / this.cannonBeamLen;
      m.position.z = 0.66 + len * 0.5;
    }
    this.spawnSparks(hit.x, hit.y, 0x22ff66, 26);
    this.spawnSparks(hit.x, hit.y, 0xf5c542, 16);
    const ev = this.enemyVisuals[hit.idx];
    if (ev) {
      ev.alive = false;
      ev.group.visible = false;
      ev.spawnScale = 0.01;
    }
  }

  public celebrateWaveClear(): void {
    this.addCameraShake(0.26);
    for (const e of CHILL_ENEMY_DEFS) {
      this.spawnSparks(e.x, e.y, 0xf5c542, 20);
      this.spawnSparks(e.x + 30, e.y, 0x22ff66, 16);
    }
  }

  public getCannonInfo(): { angle: number; target: number | null; locked: boolean; x: number; y: number } {
    const g = this.cannonGroup;
    return {
      angle: g ? Number(g.rotation.y.toFixed(4)) : 0,
      target: this.lastCannonTarget,
      locked: this.cannonLockTimer > 0,
      x: g ? Math.round(g.position.x / 0.02 + 270) : 0,
      y: g ? Math.round(g.position.z / 0.02 + 535) : 0
    };
  }

  public triggerCosmicCannon(): void {
    this.cannonFlash = 1.0;
    this.cannonFlashCount++;
    this.addCameraShake(0.16);
    this.spawnSparks(314, 497, 0x22ff66, 18);
    this.spawnSparks(249, 490, 0xf5c542, 16);
  }

  public getCannonFlashCount(): number {
    return this.cannonFlashCount;
  }

  public triggerEnemyHit(idx: number, x: number, y: number): void {
    const ev = this.enemyVisuals[idx];
    if (ev) ev.hitFlash = 1.0;
    this.spawnSparks(x, y, 0xff4500, 18);
    this.addCameraShake(0.09);
  }

  public destroyEnemiesWithLaser(destroyed: { idx: number; x: number; y: number }[]): void {
    for (const d of destroyed) {
      const ev = this.enemyVisuals[d.idx];
      if (ev) {
        ev.alive = false;
        ev.group.visible = false;
        ev.spawnScale = 0.01;
      }
      this.spawnSparks(d.x, d.y, 0x22ff66, 22);
      this.spawnSparks(d.x, d.y, 0xf5c542, 14);
    }
  }

  public respawnEnemies(): void {
    for (const ev of this.enemyVisuals) {
      ev.alive = true;
      ev.group.visible = true;
      ev.spawnScale = 0.1;
      ev.hitFlash = 0.7;
    }
  }

  public addCameraShake(amount: number): void {
    this.shakeIntensity = Math.min(0.24, this.shakeIntensity + amount);
  }

  public setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
  }

  public getCameraMode(): CameraMode {
    return this.cameraMode;
  }

  private getTargetCamera(): { pos: THREE.Vector3; look: THREE.Vector3 } {
    const w = this.container.clientWidth || 393;
    const h = this.container.clientHeight || 851;
    const aspect = w / h;
    const isPortrait = aspect < 0.78;

    if (this.cameraMode === "high") {
      if (isPortrait) {
        return {
          pos: new THREE.Vector3(0, 31.5, 8.6),
          look: new THREE.Vector3(0, 0.4, -0.9)
        };
      }
      return {
        pos: new THREE.Vector3(0, 19.6, 5.9),
        look: new THREE.Vector3(0, 0.4, -0.8)
      };
    }

    // Default "3d" angled arcade perspective (Pinball FX style)
    if (isPortrait) {
      return {
        pos: new THREE.Vector3(0, 26.4, 19.4),
        look: new THREE.Vector3(0, 0.6, -1.1)
      };
    }
    return {
      pos: new THREE.Vector3(0, 15.8, 12.7),
      look: new THREE.Vector3(0, 0.5, -1.1)
    };
  }

  private snapCameraImmediate(): void {
    const t = this.getTargetCamera();
    this.currentCamPos.copy(t.pos);
    this.currentCamLook.copy(t.look);
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(this.currentCamLook);
  }

  public resize(): void {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  public render(dtSec: number, balls: BallState[]): void {
    if (this.disposed) return;
    this.elapsed += dtSec;

    // 1. Sync Flippers
    this.leftFlipperGroup.rotation.y = -this.physics.leftFlipperAngle;
    this.rightFlipperGroup.rotation.y = -this.physics.rightFlipperAngle;

    // 2. Sync Plunger Spring Compression
    const comp = this.physics.plungerPower;
    this.plungerSpringMesh.scale.z = 1 - comp * 0.55;
    const restZ = (PLAYFIELD_BOUNDS.shooterRestY + 34 - CENTER_Y) * SCALE - 0.18;
    this.plungerRodMesh.position.z = restZ + comp * 0.58;

    // 3. Sync Balls (add/update/remove)
    const activeIds = new Set<number>();
    for (const b of balls) {
      activeIds.add(b.id);
      let vis = this.ballVisuals.get(b.id);
      if (!vis) {
        vis = this.createBallVisual(Boolean(b.gold), Boolean(b.green));
        this.ballVisuals.set(b.id, vis);
      }
      const p3 = to3D(b.body.position.x, b.body.position.y, BALL_R_3D + (b.height || 0));
      vis.mesh.position.copy(p3);
      vis.halo.position.set(p3.x, p3.y + 0.04, p3.z);
      vis.light.position.set(p3.x, p3.y + 0.35, p3.z);

      // Physical rolling rotation
      vis.mesh.rotation.x += b.body.velocity.y * dtSec * 0.55;
      vis.mesh.rotation.z -= b.body.velocity.x * dtSec * 0.55;

      this.updateBallTrail(vis, b.trail);
    }

    for (const [id, vis] of this.ballVisuals.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(vis.mesh, vis.halo, vis.light, vis.trailMesh);
        vis.mesh.geometry.dispose();
        (vis.mesh.material as THREE.Material).dispose();
        (vis.halo.material as THREE.Material).dispose();
        vis.trailGeo.dispose();
        (vis.trailMesh.material as THREE.Material).dispose();
        this.ballVisuals.delete(id);
      }
    }

    // 4. Animate Bumper Pulses
    for (const bv of this.bumperVisuals.values()) {
      if (bv.pulse > 0) {
        bv.pulse = Math.max(0, bv.pulse - dtSec * 5.2);
        const s = 1 + bv.pulse * 0.22;
        bv.group.scale.set(s, 1 + bv.pulse * 0.35, s);
        bv.ringMat.emissiveIntensity = 0.85 + bv.pulse * 1.4;
        bv.capMat.emissiveIntensity = 0.55 + bv.pulse * 1.1;
      } else {
        bv.group.scale.set(1, 1, 1);
      }
    }

    // 5. Animate Slingshot Flashes
    for (const side of ["left", "right"] as const) {
      if (this.slingshotPulse[side] > 0) {
        this.slingshotPulse[side] = Math.max(0, this.slingshotPulse[side] - dtSec * 5.5);
        const mat = this.slingshotMats[side];
        if (mat) mat.emissiveIntensity = 0.52 + this.slingshotPulse[side] * 1.5;
      }
    }

    // 6. Animate Targets
    for (const tv of this.targetVisuals.values()) {
      if (tv.flash > 0) {
        tv.flash = Math.max(0, tv.flash - dtSec * 3.5);
        tv.mat.emissiveIntensity = (tv.hit ? 0.95 : 0.55) + tv.flash * 1.2;
      }
    }

    // 7. Table-specific 3D Centerpiece Spinners & Zero-G Aura
    for (const sp of this.animatedSpinners) {
      sp.obj.rotation.x += sp.sx * dtSec;
      sp.obj.rotation.y += sp.sy * dtSec;
      sp.obj.rotation.z += sp.sz * dtSec;
      if (sp.baseY !== undefined && sp.bob) {
        sp.obj.position.y = sp.baseY + Math.sin(this.elapsed * 2.6) * sp.bob;
      }
    }
    if (this.zeroGAuraMesh) {
      const zg = this.physics.isZeroGActive();
      const mat = this.zeroGAuraMesh.material as THREE.MeshBasicMaterial;
      mat.opacity = zg ? 0.52 + Math.sin(this.elapsed * 8) * 0.16 : 0.18 + Math.sin(this.elapsed * 2.5) * 0.06;
      const sc = zg ? 1.18 + Math.sin(this.elapsed * 6) * 0.08 : 1.0;
      this.zeroGAuraMesh.scale.set(sc, sc, 1);
    }

    // 7b. ChillBlazer Animations (pulsing orange DMD, bubbling glass bong, cosmic cannon beam)
    if (this.dmdMat) {
      const pulse = 0.88 + 0.12 * Math.sin(this.elapsed * 4.2);
      this.dmdMat.color.setRGB(pulse, pulse * 0.96, pulse * 0.92);
    }
    if (this.bongBubbles.length > 0) {
      if (this.bongPulse > 0) this.bongPulse = Math.max(0, this.bongPulse - dtSec * 1.8);
      if (this.bongLiquidMat) {
        this.bongLiquidMat.emissiveIntensity = 1.0 + Math.sin(this.elapsed * 3.2) * 0.2 + this.bongPulse * 1.4;
      }
      const boost = 1 + this.bongPulse * 2.2;
      for (const b of this.bongBubbles) {
        const t = ((this.elapsed * b.speed * boost + b.phase) % 1.45) / 1.45;
        b.mesh.position.set(
          Math.cos(this.elapsed * 2.4 + b.phase) * b.r,
          0.22 + t * 1.38,
          Math.sin(this.elapsed * 2.1 + b.phase) * b.r
        );
        const sc = 0.65 + Math.sin(t * Math.PI) * 0.55;
        b.mesh.scale.setScalar(sc);
      }
    }
    if (this.cannonGroup) {
      if (this.cannonLockTimer > 0 && this.cannonLockYaw !== null) {
        this.cannonLockTimer = Math.max(0, this.cannonLockTimer - dtSec);
        this.cannonGroup.rotation.set(0, this.cannonLockYaw, 0);
        if (this.cannonLockTimer === 0) this.cannonSweepYaw = this.cannonLockYaw;
      } else {
        const yaws = CHILL_ENEMY_DEFS.map((e) => this.cannonYawTo(e.x, e.y));
        const lo = Math.min(...yaws) - 0.06;
        const hi = Math.max(...yaws) + 0.06;
        const mid = (lo + hi) * 0.5;
        const amp = (hi - lo) * 0.5;
        const sweep = mid + amp * Math.sin(this.elapsed * 1.35);
        // ease from the locked angle back into the sweep
        const k = Math.min(1, dtSec * 3.0);
        this.cannonSweepYaw += (sweep - this.cannonSweepYaw) * k;
        this.cannonGroup.rotation.set(0, this.cannonSweepYaw, 0);
      }
      if (this.cannonSightMesh) {
        // extend the sightline to the left wall along the current aim
        const dirX = Math.sin(this.cannonGroup.rotation.y);
        const wallX = to3D(30, 0, 0).x;
        const len = dirX < -0.05 ? Math.min(9, (wallX - this.cannonGroup.position.x) / dirX) : 6;
        this.cannonSightMesh.scale.z = Math.max(0.5, len - 0.66);
        this.cannonSightMesh.position.z = 0.66 + this.cannonSightMesh.scale.z * 0.5;
        (this.cannonSightMesh.material as THREE.MeshBasicMaterial).opacity = 0.22 + 0.12 * Math.sin(this.elapsed * 5);
      }
    }
    if (this.cannonBeamMesh && this.cannonBeamCoreMesh) {
      if (this.cannonFlash > 0) {
        this.cannonFlash = Math.max(0, this.cannonFlash - dtSec * 1.65);
        const bm = this.cannonBeamMesh.material as THREE.MeshBasicMaterial;
        const cm = this.cannonBeamCoreMesh.material as THREE.MeshBasicMaterial;
        bm.opacity = this.cannonFlash * 0.78;
        cm.opacity = this.cannonFlash * 0.95;
        const pulseScale = 0.75 + this.cannonFlash * 0.65;
        this.cannonBeamMesh.scale.set(pulseScale, pulseScale, 1);
      } else {
        (this.cannonBeamMesh.material as THREE.MeshBasicMaterial).opacity = 0;
        (this.cannonBeamCoreMesh.material as THREE.MeshBasicMaterial).opacity = 0;
      }
    }

    if (this.enemyVisuals.length > 0) {
      for (const ev of this.enemyVisuals) {
        if (!ev.alive) continue;
        if (ev.spawnScale < 1) {
          ev.spawnScale = Math.min(1, ev.spawnScale + dtSec * 3.8);
        }
        if (ev.hitFlash > 0) {
          ev.hitFlash = Math.max(0, ev.hitFlash - dtSec * 4.5);
        }
        const s = ev.spawnScale * (1 + ev.hitFlash * 0.25);
        ev.group.scale.setScalar(s);
        ev.group.position.y = ev.baseY + Math.sin(this.elapsed * 3.4 + ev.phase) * 0.06;
        ev.group.rotation.y = Math.sin(this.elapsed * 1.6 + ev.phase) * 0.35;
        ev.ring.rotation.z += dtSec * 3.2;
        ev.coreMat.emissiveIntensity = 0.65 + ev.hitFlash * 1.5;
      }
    }

    // 8. 3D Spark Particles
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life += dtSec;
      if (s.life >= s.maxLife) {
        this.scene.remove(s.mesh);
        this.sparks.splice(i, 1);
        continue;
      }
      s.vy -= 9.5 * dtSec;
      s.mesh.position.x += s.vx * dtSec;
      s.mesh.position.y = Math.max(0.05, s.mesh.position.y + s.vy * dtSec);
      s.mesh.position.z += s.vz * dtSec;
      const sc = 1 - s.life / s.maxLife;
      s.mesh.scale.setScalar(sc);
    }

    // 9. Smooth Camera Lerp + Subtle Impact Shake
    const target = this.getTargetCamera();
    const lerp = Math.min(1, dtSec * 6.5);
    this.currentCamPos.lerp(target.pos, lerp);
    this.currentCamLook.lerp(target.look, lerp);

    let sx = 0;
    let sy = 0;
    if (this.shakeIntensity > 0.002) {
      sx = (Math.random() - 0.5) * this.shakeIntensity;
      sy = (Math.random() - 0.5) * this.shakeIntensity;
      this.shakeIntensity *= Math.pow(0.04, dtSec);
    } else {
      this.shakeIntensity = 0;
    }

    this.camera.position.set(this.currentCamPos.x + sx, this.currentCamPos.y + sy, this.currentCamPos.z);
    this.camera.lookAt(this.currentCamLook);

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    this.disposed = true;
    for (const s of this.sparks) this.scene.remove(s.mesh);
    this.sparks = [];
    this.sparkGeo.dispose();

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m && typeof m.dispose === "function") m.dispose();
        }
      }
    });

    this.haloMap.dispose();
    this.envRenderTarget.dispose();
    this.pmremGenerator.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
