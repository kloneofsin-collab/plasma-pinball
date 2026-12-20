import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { TABLE_THEMES } from "../tables/tableConfigs";
import type { TableId } from "../types";

export class Hub3DShowcase {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly container: HTMLElement;
  private readonly pmrem: THREE.PMREMGenerator;
  private readonly envRT: THREE.WebGLRenderTarget;

  private cabinetGroup = new THREE.Group();
  private trimMat!: THREE.MeshStandardMaterial;
  private secondaryMat!: THREE.MeshStandardMaterial;
  private coreMesh!: THREE.Mesh;
  private ringMesh!: THREE.Mesh;
  private rimLight1!: THREE.PointLight;
  private rimLight2!: THREE.PointLight;
  private orbBall!: THREE.Mesh;

  private targetPrimary = new THREE.Color(TABLE_THEMES.plasma.primaryColor);
  private targetSecondary = new THREE.Color(TABLE_THEMES.plasma.secondaryColor);
  private rafId = 0;
  private lastMs = 0;
  private elapsed = 0;
  private disposed = false;

  constructor(container: HTMLElement) {
    this.container = container;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(container.clientWidth || 393, container.clientHeight || 851);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x04050c);
    this.scene.fog = new THREE.FogExp2(0x04050c, 0.04);

    const aspect = (container.clientWidth || 393) / (container.clientHeight || 851);
    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 60);
    this.camera.position.set(0, 4.4, 8.6);
    this.camera.lookAt(0, 0.2, 0);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;

    this.buildShowcase();

    this.lastMs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private buildShowcase(): void {
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x090b18, 0.65);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 1.2);
    dir.position.set(4, 9, 6);
    this.scene.add(dir);

    this.rimLight1 = new THREE.PointLight(TABLE_THEMES.plasma.primaryColor, 3.0, 18);
    this.rimLight1.position.set(-4, 3, 2);
    this.scene.add(this.rimLight1);

    this.rimLight2 = new THREE.PointLight(TABLE_THEMES.plasma.secondaryColor, 3.0, 18);
    this.rimLight2.position.set(4, 3, -2);
    this.scene.add(this.rimLight2);

    this.trimMat = new THREE.MeshStandardMaterial({
      color: TABLE_THEMES.plasma.primaryColor,
      emissive: TABLE_THEMES.plasma.primaryColor,
      emissiveIntensity: 0.72,
      metalness: 0.88,
      roughness: 0.2
    });
    this.secondaryMat = new THREE.MeshStandardMaterial({
      color: TABLE_THEMES.plasma.secondaryColor,
      emissive: TABLE_THEMES.plasma.secondaryColor,
      emissiveIntensity: 0.75,
      metalness: 0.6,
      roughness: 0.2
    });

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0b0e1a,
      metalness: 0.82,
      roughness: 0.28
    });

    // Sleek miniature 3D pinball cabinet
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.65, 5.4), bodyMat);
    this.cabinetGroup.add(base);

    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 5.46), s < 0 ? this.secondaryMat : this.trimMat);
      rail.position.set(s * 1.72, 0.36, 0);
      this.cabinetGroup.add(rail);
    }

    // Backglass tower
    const bg = new THREE.Mesh(new THREE.BoxGeometry(3.45, 2.2, 0.45), bodyMat);
    bg.position.set(0, 1.35, -2.55);
    this.cabinetGroup.add(bg);

    const bgTrim = new THREE.Mesh(new THREE.BoxGeometry(3.55, 2.28, 0.35), this.trimMat);
    bgTrim.position.set(0, 1.35, -2.58);
    this.cabinetGroup.add(bgTrim);

    // 3 glowing 3D pop bumpers on showcase deck
    const bumperCoords = [
      [-0.75, -0.75],
      [0.75, -0.75],
      [0, 0.1]
    ];
    for (const [bx, bz] of bumperCoords) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.26, 16), this.secondaryMat);
      cap.position.set(bx, 0.46, bz);
      this.cabinetGroup.add(cap);
    }

    // Rotating 3D centerpiece crystal & ring
    this.coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 1),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: TABLE_THEMES.plasma.primaryColor,
        emissiveIntensity: 0.7,
        wireframe: true
      })
    );
    this.coreMesh.position.set(0, 1.35, -0.2);
    this.cabinetGroup.add(this.coreMesh);

    this.ringMesh = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.045, 10, 36), this.secondaryMat);
    this.ringMesh.position.set(0, 0.42, 0.5);
    this.ringMesh.rotation.x = Math.PI / 2;
    this.cabinetGroup.add(this.ringMesh);

    // Orbiting subtle electric-blue chrome pinball preview
    this.orbBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 22, 22),
      new THREE.MeshStandardMaterial({
        color: 0xc2ddff,
        metalness: 0.94,
        roughness: 0.1,
        emissive: 0x2589ff,
        emissiveIntensity: 0.38
      })
    );
    this.cabinetGroup.add(this.orbBall);

    // 3D Flippers on showcase deck
    for (const s of [-1, 1]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.2), this.trimMat);
      f.position.set(s * 0.58, 0.42, 1.85);
      f.rotation.y = s * -0.45;
      this.cabinetGroup.add(f);
    }

    this.cabinetGroup.rotation.x = 0.16;
    this.cabinetGroup.position.y = 0.35;
    this.scene.add(this.cabinetGroup);
  }

  public setPreviewTable(tableId: TableId): void {
    const t = TABLE_THEMES[tableId];
    this.targetPrimary.setHex(t.primaryColor);
    this.targetSecondary.setHex(t.secondaryColor);
  }

  public resize(): void {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private loop = (nowMs: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);

    const dt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastMs) / 1000));
    this.lastMs = nowMs;
    this.elapsed += dt;

    // Smooth theme color morph
    const k = Math.min(1, dt * 4.5);
    this.trimMat.color.lerp(this.targetPrimary, k);
    this.trimMat.emissive.lerp(this.targetPrimary, k);
    this.secondaryMat.color.lerp(this.targetSecondary, k);
    this.secondaryMat.emissive.lerp(this.targetSecondary, k);
    this.rimLight1.color.lerp(this.targetPrimary, k);
    this.rimLight2.color.lerp(this.targetSecondary, k);
    (this.coreMesh.material as THREE.MeshStandardMaterial).emissive.lerp(this.targetPrimary, k);

    this.cabinetGroup.rotation.y = Math.sin(this.elapsed * 0.45) * 0.55;
    this.coreMesh.rotation.y += dt * 1.1;
    this.coreMesh.rotation.x += dt * 0.5;
    this.ringMesh.rotation.z += dt * 0.9;

    // Orbit blue chrome pinball around deck
    const a = this.elapsed * 1.9;
    this.orbBall.position.set(Math.cos(a) * 1.05, 0.52, 0.45 + Math.sin(a) * 1.05);

    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m?.dispose?.();
      }
    });
    this.envRT.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
