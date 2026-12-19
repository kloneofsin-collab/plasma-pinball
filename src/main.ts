import Phaser from "phaser";
import { PlasmaPinballScene } from "./PlasmaPinballScene";
import { GAME_HEIGHT, GAME_WIDTH } from "./tableConfig";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: "app",
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: "#05060c",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.NO_CENTER,
    width: GAME_WIDTH,
    height: GAME_HEIGHT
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
