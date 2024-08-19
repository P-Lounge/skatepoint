class Menu extends Phaser.Scene
        {
            preload ()
            {
                this.load.aseprite('sky', '../assets/materials/backgrounds/ANIMATIONbackgraund.png', '../assets/materials/backgrounds/ANIMATIONbackgraund.json');
                this.anims.createFromAseprite('sky');
                this.load.aseprite('logo', '../assets/materials/backgrounds/scatepointLOGO.png', '../assets/materials/backgrounds/scatepointLOGO.json');
                this.load.aseprite('button', '../assets/materials/other/baton.png', '../assets/materials/other/baton.json');
            }
    
            create ()
            {
                this.add.sprite(0, 0, 'sky').setOrigin(0, 0).setDisplaySize(config.width, config.height);
                this.add.sprite(config.width / 2, 150, 'logo').setScale(1.75, 1.75);
                let start = this.add.sprite(config.width / 2, config.height / 2, 'button').setScale(2, 2).setInteractive();
                let settings = this.add.sprite(config.width / 2, config.height / 2 + 75, 'button').setScale(2, 2).setInteractive();
                let exit = this.add.sprite(config.width / 2, config.height / 2 + 150, 'button').setScale(2, 2).setInteractive();
                this.add.text(config.width / 2 + 5, config.height / 2, "Start Game", {fontSize: '20px'}).setOrigin(start.originX, start.originY)
                this.add.text(config.width / 2 + 5, config.height / 2 + 75, "Settings", {fontSize: '20px'}).setOrigin(settings.originX, settings.originY)
                this.add.text(config.width / 2 + 5, config.height / 2 + 150, "Exit", {fontSize: '20px'}).setOrigin(exit.originX, exit.originY)
                console.log(start.originX)
            }
        }
    
        const config = {
            type: Phaser.AUTO,
            width: window.innerWidth,
            height: window.innerHeight,
            scene: Menu,
            pixelart: true
        };
    
const game = new Phaser.Game(config);