import Phaser from "phaser";
import { TableSelectScene, tableKeyFromUrl } from "./TableSelectScene";
import { PlasmaPinballScene } from "./tables/plasma/PlasmaPinballScene";
import { NeonGravityScene } from "./tables/neon-gravity/NeonGravityScene";
import { QuantumPinballScene } from "./tables/quantum/QuantumPinballScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "app",
  width: "100%",
  height: "100%",
  backgroundColor: "#05060c",
  scale: {
    // Canvas always fills the full viewport; each scene frames its own content.
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.NO_CENTER,
    width: "100%",
    height: "100%"
  },
  physics: {
    default: "matter",
    matter: {
      gravity: { x: 0, y: 1.05 },
      autoUpdate: false,
      enableSleeping: false,
      positionIterations: 10,
      velocityIterations: 8,
      constraintIterations: 4
    }
  },
  scene: [TableSelectScene, PlasmaPinballScene, NeonGravityScene, QuantumPinballScene]
};

const game = new Phaser.Game(config);
(window as unknown as Record<string, unknown>).__ARCADE_GAME__ = game;

// Optional deep link: #plasma, #neon-gravity, #quantum (or ?table=...)
const direct = tableKeyFromUrl();
if (direct) {
  game.events.once(Phaser.Core.Events.READY, () => {
    game.scene.stop("TableSelectScene");
    game.scene.start(direct);
  });
}
