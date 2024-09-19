let player;

class Stage extends Phaser.Scene
        {
            preload ()
            {
        	let rand = Math.floor(Math.random() * 2);
        	switch (rand) {
        	  case 0:
        	    this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundDAY.png', '../assets/materials/backgrounds/backgraundDAY.json');
        	    break;
        	  case 1:
        	    this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	    break;
        	}
        	this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');        	this.load.aseprite('player', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	this.load.aseprite('ground', '../assets/materials/backgrounds/grass.png', '../assets/materials/backgrounds/grass.json');
        	this.load.aseprite('button', '../assets/materials/ui/baton.png', '../assets/materials/ui/baton.json');
            this.load.aseprite('button-pressed', '../assets/materials/ui/batonACTIVE.png', '../assets/materials/ui/batonACTIVE.json');
            this.load.aseprite('fullhp', '../assets/materials/ui/healFULL.png', '../assets/materials/ui/healFULL.json');
            this.load.aseprite('lowhp', '../assets/materials/ui/healNON.png', '../assets/materials/ui/healNON.json');
            this.load.aseprite('score', '../assets/materials/ui/tableforSCORE.png', '../assets/materials/ui/tableforSCORE.json');
            this.load.aseprite('cat', '../assets/materials/player/scatecat.png', '../assets/materials/player/scatecat.json');
            this.load.aseprite('catjump', '../assets/materials/player/scatecatJUMP.png', '../assets/materials/player/scatecatJUMP.json');
        	if (window.Telegram.WebApp) window.Telegram.WebApp.expand();
            }
    
            create ()
            {
                this.add.sprite(0, 0, 'sky').setOrigin(0, 0);
                this.add.sprite(0, 0, 'fullhp').setOrigin(0, 0).setScale(1.75, 1.75);
                let exit = this.add.sprite(config.width - 128, -10, 'button').setOrigin(0, 0).setScale(1.75, 1.75).setInteractive();
                let exit_text = this.add.text(config.width - 86, 18, "Exit", {fontSize: '20px'}).setOrigin(exit.originX, exit.originY);
                exit.on("pointerdown", () => {
                    exit.setTexture("button-pressed");
                    exit_text.setColor("black");
                })
                exit.on("pointerup", () => {
                    exit.setTexture("button");
                    exit_text.setColor("white");
                    window.location.href = "index.html"
                });
                let ground = this.physics.add.staticGroup();
                ground.create(0, config.height, 'ground').setScale(2, 1).refreshBody();
                player = this.physics.add.sprite(100, 450, 'cat').setScale(0.75, 1).refreshBody();
                player.setBounce(0.2);
                player.setCollideWorldBounds(true);
                this.physics.add.collider(player, ground);
            }
            
            update() {
                player.setVelocityX(50);
                let cursors = this.input.keyboard.createCursorKeys();
                if (cursors.up.isDown && player.body.touching.down)
                {
                    player.setVelocityY(-200);
                }
            }
        }
    
        const config = {
            type: Phaser.AUTO,
            width: window.innerWidth,
            height: window.innerHeight,
            scene: Stage,
            pixelart: true,
            physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: 300 },
                debug: true
            }
    },
        };
    
const game = new Phaser.Game(config);