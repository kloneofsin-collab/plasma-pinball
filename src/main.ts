import Phaser from "phaser";
import { PlasmaPinballScene } from "./PlasmaPinballScene";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "app",
  width: "100%",
  height: "100%",
  backgroundColor: "#05060c",
  scale: {
    // Canvas always fills the full viewport; the scene camera frames the 540x960 cabinet.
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
  scene: [PlasmaPinballScene]
};

new Phaser.Game(config);
