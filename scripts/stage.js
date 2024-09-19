import config from "./config.js";

let sky;
let player;

export default {
  key: "stage",

  preload: function () {
    let rand = Math.floor(Math.random() * 2);
    switch (rand) {
      case 0:
        this.load.aseprite(
          "sky",
          "../assets/materials/backgrounds/backgraundDAY.png",
          "../assets/materials/backgrounds/backgraundDAY.json",
        );
        break;
      case 1:
        this.load.aseprite(
          "sky",
          "../assets/materials/backgrounds/backgraundNIGHT.png",
          "../assets/materials/backgrounds/backgraundNIGHT.json",
        );
        break;
    }
    this.load.aseprite(
      "ground",
      "../assets/materials/backgrounds/grass.png",
      "../assets/materials/backgrounds/grass.json",
    );
    this.load.aseprite(
      "cat",
      "../assets/materials/player/scatecat.png",
      "../assets/materials/player/scatecat.json",
    );
    this.load.aseprite(
      "catjump",
      "../assets/materials/player/scatecatJUMP.png",
      "../assets/materials/player/scatecatJUMP.json",
    );
    this.load.audio("hover", "../assets/sounds/hover.wav");
    this.load.audio("select", "../assets/sounds/select.wav");
    this.load.audio("stage", "../assets/sounds/stage.mp3");
    this.load.audio("death", "../assets/sounds/death.wav");
    if (window.Telegram.WebApp) window.Telegram.WebApp.expand();
  },

  create: function () {
    let music = this.sound.add("stage");
    music.play();
    music.setLoop(true);
    sky = this.add.sprite(0, 0, "sky").setOrigin(0, 0);
    let ground = this.physics.add.staticGroup();
    ground.create(0, config.height, "ground").setScale(2, 1).refreshBody();
    player = this.physics.add
      .sprite(100, 450, "cat")
      .setScale(0.75, 1)
      .refreshBody();
    player.setBounce(0.2);
    player.setCollideWorldBounds(true);
    this.physics.add.collider(player, ground);
  },

  update: function () {
    sky.x += -0.01;
    player.setVelocityX(50);
    this.cameras.main.startFollow(player);
    let cursors = this.input.keyboard.createCursorKeys();
    if (cursors.up.isDown && player.body.touching.down) {
      player.setVelocityY(-200);
    }
  },
};
