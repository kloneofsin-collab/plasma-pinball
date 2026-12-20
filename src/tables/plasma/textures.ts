import Phaser from "phaser";

export function createPlasmaTextures(scene: Phaser.Scene): void {
  // 1. Metallic glowing plasma pinball texture
  if (!scene.textures.exists("plasma-ball")) {
    const size = 48;
    const canvasTex = scene.textures.createCanvas("plasma-ball", size, size);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      const cx = size / 2;
      const cy = size / 2;
      // Outer neon aura
      const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, 23);
      aura.addColorStop(0, "rgba(0, 229, 255, 0.7)");
      aura.addColorStop(0.55, "rgba(168, 85, 247, 0.35)");
      aura.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 23, 0, Math.PI * 2);
      ctx.fill();

      // Chrome sphere
      const sphere = ctx.createRadialGradient(cx - 4, cy - 5, 2, cx, cy, 13);
      sphere.addColorStop(0, "#ffffff");
      sphere.addColorStop(0.32, "#bae6fd");
      sphere.addColorStop(0.68, "#7c3aed");
      sphere.addColorStop(1, "#1e1b4b");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, 12.5, 0, Math.PI * 2);
      ctx.fill();

      // Specular rim
      ctx.strokeStyle = "rgba(224, 242, 254, 0.85)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.stroke();

      canvasTex.refresh();
    }
  }

  // 2. Spark particle texture
  if (!scene.textures.exists("plasma-spark")) {
    const size = 24;
    const canvasTex = scene.textures.createCanvas("plasma-spark", size, size);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      const grad = ctx.createRadialGradient(12, 12, 1, 12, 12, 11);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.35, "rgba(192, 132, 252, 0.9)");
      grad.addColorStop(0.7, "rgba(56, 189, 248, 0.35)");
      grad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      canvasTex.refresh();
    }
  }

  // 3. Carbon fiber background tile
  if (!scene.textures.exists("carbon-tile")) {
    const size = 16;
    const canvasTex = scene.textures.createCanvas("carbon-tile", size, size);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      ctx.fillStyle = "#070912";
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = "#0d1120";
      ctx.fillRect(0, 0, 8, 8);
      ctx.fillRect(8, 8, 8, 8);
      ctx.strokeStyle = "rgba(139, 92, 246, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.lineTo(8, 0);
      ctx.moveTo(8, 16);
      ctx.lineTo(16, 8);
      ctx.stroke();
      canvasTex.refresh();
    }
  }
}
