import Phaser from "phaser";

/**
 * Creates all procedural textures for Neon Gravity.
 * Every texture key is prefixed with "ng-" so NeonGravityScene can be mounted
 * alongside other pinball scenes in a unified multi-table Phaser game.
 */
export function createNeonGravityTextures(scene: Phaser.Scene): void {
  // 1. Chrome-quantum glowing pinball ("ng-ball")
  if (!scene.textures.exists("ng-ball")) {
    const size = 48;
    const canvasTex = scene.textures.createCanvas("ng-ball", size, size);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      const cx = size / 2;
      const cy = size / 2;

      // Outer magenta-cyan quantum halo
      const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, 23);
      aura.addColorStop(0, "rgba(34, 211, 238, 0.78)");
      aura.addColorStop(0.5, "rgba(236, 72, 153, 0.42)");
      aura.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 23, 0, Math.PI * 2);
      ctx.fill();

      // Liquid chrome core
      const sphere = ctx.createRadialGradient(cx - 4, cy - 5, 1.5, cx, cy, 13);
      sphere.addColorStop(0, "#ffffff");
      sphere.addColorStop(0.3, "#e0f2fe");
      sphere.addColorStop(0.62, "#818cf8");
      sphere.addColorStop(0.86, "#4c1d95");
      sphere.addColorStop(1, "#0f172a");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, 12.5, 0, Math.PI * 2);
      ctx.fill();

      // Specular rim
      ctx.strokeStyle = "rgba(244, 114, 182, 0.85)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.stroke();

      canvasTex.refresh();
    }
  }

  // 2. Spark particle ("ng-spark")
  if (!scene.textures.exists("ng-spark")) {
    const size = 24;
    const canvasTex = scene.textures.createCanvas("ng-spark", size, size);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      const grad = ctx.createRadialGradient(12, 12, 1, 12, 12, 12);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.35, "rgba(34, 211, 238, 0.85)");
      grad.addColorStop(0.7, "rgba(236, 72, 153, 0.35)");
      grad.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      canvasTex.refresh();
    }
  }

  // 3. Obsidian circuit-board playfield tile ("ng-circuit-tile")
  if (!scene.textures.exists("ng-circuit-tile")) {
    const size = 64;
    const canvasTex = scene.textures.createCanvas("ng-circuit-tile", size, size);
    if (canvasTex) {
      const ctx = canvasTex.getContext();
      ctx.fillStyle = "#04050c";
      ctx.fillRect(0, 0, size, size);

      // Subtle dark hexagonal / circuit traces
      ctx.strokeStyle = "rgba(34, 211, 238, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 16);
      ctx.lineTo(18, 16);
      ctx.lineTo(28, 26);
      ctx.lineTo(48, 26);
      ctx.lineTo(56, 18);
      ctx.lineTo(64, 18);
      ctx.stroke();

      ctx.strokeStyle = "rgba(236, 72, 153, 0.07)";
      ctx.beginPath();
      ctx.moveTo(0, 48);
      ctx.lineTo(14, 48);
      ctx.lineTo(24, 38);
      ctx.lineTo(44, 38);
      ctx.lineTo(54, 48);
      ctx.lineTo(64, 48);
      ctx.stroke();

      // Vertical bus line
      ctx.strokeStyle = "rgba(168, 85, 247, 0.06)";
      ctx.beginPath();
      ctx.moveTo(32, 0);
      ctx.lineTo(32, 64);
      ctx.stroke();

      // Micro circuit vias
      ctx.fillStyle = "rgba(34, 211, 238, 0.16)";
      ctx.beginPath();
      ctx.arc(18, 16, 1.5, 0, Math.PI * 2);
      ctx.arc(48, 26, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(236, 72, 153, 0.15)";
      ctx.beginPath();
      ctx.arc(24, 38, 1.5, 0, Math.PI * 2);
      ctx.arc(54, 48, 1.5, 0, Math.PI * 2);
      ctx.fill();

      canvasTex.refresh();
    }
  }
}
