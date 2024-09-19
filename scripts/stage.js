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
        	if (window.Telegram.WebApp) window.Telegram.WebApp.expand();
            }
    
            create ()
            {
                this.add.sprite(0, 0, 'sky').setOrigin(0, 0);
                this.add.sprite(0, config.height - 64, 'ground').setOrigin(0, 0);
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
            }
        }
    
        const config = {
            type: Phaser.AUTO,
            width: window.innerWidth,
            height: window.innerHeight,
            scene: Stage,
            pixelart: true
        };
    
const game = new Phaser.Game(config);