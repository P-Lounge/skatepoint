import gameConfig from "./config.js";

let game;

function newGame() {
  if (game) return;
  game = new Phaser.Game(gameConfig);
  game.scene.switch("menu");
}

newGame();
