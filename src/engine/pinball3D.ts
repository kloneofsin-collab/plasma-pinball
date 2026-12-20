import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  BALL_RADIUS,
  FLIPPER_CONFIG,
  PLAYFIELD_BOUNDS,
  PLAYFIELD_WIDTH
} from "../tables/tableConfigs";
import type { CameraMode, TableTheme } from "../types";
import { createDeckTextures, DECK_MAX_Y, DECK_MIN_Y, DECK_SPAN_Y } from "./deckTextures";
import { SHOOTER_DIVIDER_TOP_Y, type BallState, type PinballPhysics } from "./physics";
import { QUANTUM_RAMPS } from "../tables/quantumRamps";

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
  private zeroGAuraMesh?: THREE.Mesh;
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
    backglassGroup.position.set(0, 2.35, -deckL * 0.5 - 0.55);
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

      const slingColor = s.side === "left" ? this.theme.secondaryColor : this.theme.primaryColor;
      const mat = new THREE.MeshStandardMaterial({
        color: 0x161b2e,
        metalness: 0.7,
        roughness: 0.25,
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
        new THREE.TubeGeometry(bandCurve, 20, 0.045, 6, false),
        new THREE.MeshBasicMaterial({ color: slingColor })
      );
      this.scene.add(band);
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
      if (this.theme.id === "quantum" && rail.elevated) continue; // replaced by real 3D ramps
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
      emissiveIntensity: 0.28,
      metalness: 0.92,
      roughness: 0.22
    });
    const cyanRailMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.85,
      metalness: 0.35,
      roughness: 0.18
    });
    const bedMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00d8ff,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.34,
      metalness: 0.2,
      roughness: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const goldEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xf5c542,
      emissive: 0xf5c542,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.22
    });

    for (const ramp of QUANTUM_RAMPS) {
      const pts = ramp.points;
      const center = pts.map((p) => to3D(p.x, p.y, p.h));
      const curve = new THREE.CatmullRomCurve3(center, false, "catmullrom", 0.5);
      const N = 140;
      const sampled = curve.getSpacedPoints(N);

      // Per-sample horizontal perpendicular (in XZ plane)
      const side = (i: number) => {
        const a = sampled[Math.max(0, i - 1)];
        const b = sampled[Math.min(sampled.length - 1, i + 1)];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const len = Math.hypot(dx, dz) || 1;
        return { x: -dz / len, z: dx / len };
      };

      // Translucent glass track bed
      const halfW = 0.25;
      const positions: number[] = [];
      const indices: number[] = [];
      for (let i = 0; i < sampled.length; i++) {
        const n = side(i);
        const c = sampled[i];
        positions.push(c.x + n.x * halfW, c.y, c.z + n.z * halfW);
        positions.push(c.x - n.x * halfW, c.y, c.z - n.z * halfW);
        if (i < sampled.length - 1) {
          const a = i * 2;
          indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      const bedGeo = new THREE.BufferGeometry();
      bedGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      bedGeo.setIndex(indices);
      bedGeo.computeVertexNormals();
      this.scene.add(new THREE.Mesh(bedGeo, bedMat));

      // Glowing cyan twin tubular side rails + thin gold outer trim
      for (const sgn of [-1, 1]) {
        const railPts = sampled.map((c, i) => {
          const n = side(i);
          return new THREE.Vector3(c.x + n.x * halfW * sgn, c.y + 0.09, c.z + n.z * halfW * sgn);
        });
        const railCurve = new THREE.CatmullRomCurve3(railPts);
        this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(railCurve, N, 0.045, 8, false), cyanRailMat));
        const trimPts = sampled.map((c, i) => {
          const n = side(i);
          return new THREE.Vector3(c.x + n.x * (halfW + 0.05) * sgn, c.y - 0.01, c.z + n.z * (halfW + 0.05) * sgn);
        });
        this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trimPts), N, 0.022, 6, false), goldEdgeMat));
      }

      // Metallic gold support pillars rising from the deck to the elevated track
      for (let i = 6; i < pts.length - 1; i += 3) {
        const p = pts[i];
        if (p.h < 0.25) continue;
        const base = to3D(p.x, p.y, 0);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, p.h, 10), goldMat);
        pillar.position.set(base.x, p.h * 0.5, base.z);
        this.scene.add(pillar);
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.05, 12), goldMat);
        foot.position.set(base.x, 0.025, base.z);
        this.scene.add(foot);
      }

      // Entrance ramp wedge (deck -> ramp foot) glow strip
      const mouth = to3D(ramp.mouth.x, ramp.mouth.y, 0.02);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 8, 28), cyanRailMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(mouth.x, 0.03, mouth.z);
      this.scene.add(ring);

      // Glowing entrance arrows on the deck leading up into the ramp mouth
      const arrowMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.8, side: THREE.DoubleSide });
      for (let k = 0; k < 3; k++) {
        const ay = ramp.mouth.y + 34 + k * 30;
        const a = to3D(ramp.mouth.x, ay, 0.02);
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

    this.leftFlipperGroup = buildBat(FLIPPER_CONFIG.left, this.theme.secondaryColor);
    this.rightFlipperGroup = buildBat(FLIPPER_CONFIG.right, this.theme.primaryColor);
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

  private createBallVisual(): BallVisual {
    // Sleek metallic chrome-steel pinball with subtle cool electric-blue glow (not blinding!)
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_R_3D, 28, 28),
      new THREE.MeshStandardMaterial({
        color: 0xc2ddff,
        metalness: 0.94,
        roughness: 0.1,
        emissive: new THREE.Color(0x2589ff),
        emissiveIntensity: 0.38
      })
    );
    this.scene.add(mesh);

    // Subtle soft outer blue halo sprite
    const haloMat = new THREE.SpriteMaterial({
      map: this.haloMap,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(BALL_R_3D * 4.4, BALL_R_3D * 4.4, 1);
    this.scene.add(halo);

    // Gentle low-intensity blue PointLight that softly kisses nearby rails without washing out the deck
    const light = new THREE.PointLight(0x38bdf8, 1.05, 3.1, 2.0);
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

    return { mesh, halo, light, trailMesh, trailGeo };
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
      const r = (0.12 + 0.14 * t) * fade;
      const g = (0.38 + 0.38 * t) * fade;
      const b = (0.85 + 0.15 * t) * fade;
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
          pos: new THREE.Vector3(0, 27.5, 7.6),
          look: new THREE.Vector3(0, -0.2, 0.0)
        };
      }
      return {
        pos: new THREE.Vector3(0, 17.8, 5.4),
        look: new THREE.Vector3(0, -0.2, 0.0)
      };
    }

    // Default "3d" angled arcade perspective (Pinball FX style)
    if (isPortrait) {
      return {
        pos: new THREE.Vector3(0, 22.8, 16.8),
        look: new THREE.Vector3(0, 0.0, -0.35)
      };
    }
    return {
      pos: new THREE.Vector3(0, 14.2, 11.4),
      look: new THREE.Vector3(0, 0.15, -0.55)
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
        vis = this.createBallVisual();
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
