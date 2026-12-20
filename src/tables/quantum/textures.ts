import Phaser from "phaser";

/**
 * Procedural metallic-gold & quantum-cyan textures for Quantum Pinball.
 * All keys are prefixed with "qp-" so they never collide in a multi-table hub.
 */
export function createQuantumTextures(scene: Phaser.Scene): void {
  // 1. Standard Chrome-Cyan Quantum Pinball
  if (!scene.textures.exists("qp-ball")) {
    const tex = scene.textures.createCanvas("qp-ball", 48, 48);
    if (tex) {
      const ctx = tex.getContext();
      const grad = ctx.createRadialGradient(17, 15, 2, 24, 24, 22);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.28, "#e0f7ff");
      grad.addColorStop(0.58, "#7dd3fc");
      grad.addColorStop(0.84, "#1e3a5f");
      grad.addColorStop(1, "#090d16");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(24, 24, 21, 0, Math.PI * 2);
      ctx.fill();

      // Specular glint
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.beginPath();
      ctx.arc(16, 15, 5, 0, Math.PI * 2);
      ctx.fill();

      // Cyan rim aura
      ctx.strokeStyle = "rgba(0, 240, 255, 0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(24, 24, 20, 0, Math.PI * 2);
      ctx.stroke();

      tex.refresh();
    }
  }

  // 2. Entangled Gold Quantum Ball (used during Wavefunction Collapse Multiball)
  if (!scene.textures.exists("qp-ball-gold")) {
    const tex = scene.textures.createCanvas("qp-ball-gold", 48, 48);
    if (tex) {
      const ctx = tex.getContext();
      const grad = ctx.createRadialGradient(17, 15, 2, 24, 24, 22);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.26, "#fef3c7");
      grad.addColorStop(0.58, "#f5c542");
      grad.addColorStop(0.85, "#92600a");
      grad.addColorStop(1, "#291a03");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(24, 24, 21, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.9)";
      ctx.beginPath();
      ctx.arc(16, 15, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(253, 230, 138, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(24, 24, 20, 0, Math.PI * 2);
      ctx.stroke();

      tex.refresh();
    }
  }

  // 3. Soft radial spark particle
  if (!scene.textures.exists("qp-spark")) {
    const tex = scene.textures.createCanvas("qp-spark", 24, 24);
    if (tex) {
      const ctx = tex.getContext();
      const grad = ctx.createRadialGradient(12, 12, 1, 12, 12, 12);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.42, "rgba(186,230,253,0.75)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 24, 24);
      tex.refresh();
    }
  }

  // 4. Radial Cyan Glow
  if (!scene.textures.exists("qp-glow-cyan")) {
    const tex = scene.textures.createCanvas("qp-glow-cyan", 128, 128);
    if (tex) {
      const ctx = tex.getContext();
      const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
      grad.addColorStop(0, "rgba(0, 240, 255, 0.58)");
      grad.addColorStop(0.45, "rgba(56, 189, 248, 0.22)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
      tex.refresh();
    }
  }

  // 5. Radial Gold Glow
  if (!scene.textures.exists("qp-glow-gold")) {
    const tex = scene.textures.createCanvas("qp-glow-gold", 128, 128);
    if (tex) {
      const ctx = tex.getContext();
      const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
      grad.addColorStop(0, "rgba(253, 230, 138, 0.62)");
      grad.addColorStop(0.45, "rgba(245, 197, 66, 0.22)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
      tex.refresh();
    }
  }
}
