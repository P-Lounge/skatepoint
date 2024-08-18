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
                this.add.sprite(config.width / 2, 150, 'logo').setScale(2, 2);
                let start = this.add.sprite(config.width / 2, config.height / 2, 'button').setScale(3, 3).setInteractive();
                let settings = this.add.sprite(config.width / 2, config.height / 2 + 100, 'button').setScale(3, 3).setInteractive();
                let exit = this.add.sprite(config.width / 2, config.height / 2 + 200, 'button').setScale(3, 3).setInteractive();
                this.add.text(config.width / 2 + 5, config.height / 2, "Start Game", {fontSize: '20px'}).setOrigin(start.originX, start.originY)
                this.add.text(config.width / 2 + 5, config.height / 2 + 100, "Settings", {fontSize: '20px'}).setOrigin(settings.originX, settings.originY)
                this.add.text(config.width / 2 + 5, config.height / 2 + 200, "Exit", {fontSize: '20px'}).setOrigin(exit.originX, exit.originY)
                console.log(start.originX)
            }
        }
    
        const config = {
            type: Phaser.AUTO,
            width: 480,
            height: 738,
            scene: Menu,
            pixelart: true
        };
    
const game = new Phaser.Game(config);