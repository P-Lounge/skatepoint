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
        	this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	this.load.aseprite('player', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	this.load.aseprite('ground', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json')
        	this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	this.load.aseprite('sky', '../assets/materials/backgrounds/backgraundNIGHT.png', '../assets/materials/backgrounds/backgraundNIGHT.json');
        	if (window.Telegram.WebApp) window.Telegram.WebApp.expand();
                this.anims.createFromAseprite('sky');
                this.load.aseprite('button', '../assets/materials/other/baton.png', '../assets/materials/other/baton.json');
                this.load.aseprite('button-pressed', '../assets/materials/other/batonACTIVE.png', '../assets/materials/other/batonACTIVE.json');
            }
    
            create ()
            {
                this.add.sprite(0, 0, 'sky').setOrigin(0, 0).setDisplaySize(config.width, config.height);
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