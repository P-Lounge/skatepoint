class Menu extends Phaser.Scene
        {
            preload ()
            {
                this.load.aseprite('sky', '../assets/materials/backgrounds/ANIMATIONbackgraund.png', '../assets/materials/backgrounds/ANIMATIONbackgraund.json');
                this.anims.createFromAseprite('sky');
                this.load.aseprite('logo', '../assets/materials/backgrounds/scatepointLOGO.png', '../assets/materials/backgrounds/scatepointLOGO.json');
                this.load.aseprite('button', '../assets/materials/other/baton.png', '../assets/materials/other/baton.json');
                this.load.aseprite('button-pressed', '../assets/materials/other/batonACTIVE.png', '../assets/materials/other/batonACTIVE.json');
            }
    
            create ()
            {
        	let userId = window.Telegram.WebApp.initDataUnsafe.user.id;
		let backend = new WebSocket("wss://skatepoint-backend.serveo.net");
		console.log("Connecting to backend...");
		backend.onopen = (event) => {
		    backend.send(`GAME_LOGIN ${userId}`);
		    console.log("Connected to backend!");
		};
		backend.onclose = (event) => {
		    backend = new WebSocket("wss://skatepoint-backend.serveo.net");
		}
		backend.onerror = (event) => {
		    backend = new WebSocket("wss://skatepoint-backend.serveo.net");
		}
                this.add.sprite(0, 0, 'sky').setOrigin(0, 0).setDisplaySize(config.width, config.height);
                this.add.sprite(config.width / 2, 150, 'logo').setScale(1.75, 1.75);
                let start = this.add.sprite(config.width / 2, config.height / 2, 'button').setScale(2, 2).setInteractive();
                let settings = this.add.sprite(config.width / 2, config.height / 2 + 75, 'button').setScale(2, 2).setInteractive();
                let exit = this.add.sprite(config.width / 2, config.height / 2 + 150, 'button').setScale(2, 2).setInteractive();
                let start_text = this.add.text(config.width / 2 + 5, config.height / 2, "Start Game", {fontSize: '20px'}).setOrigin(start.originX, start.originY)
                let settings_text = this.add.text(config.width / 2 + 5, config.height / 2 + 75, "Settings", {fontSize: '20px'}).setOrigin(settings.originX, settings.originY)
                let exit_text = this.add.text(config.width / 2 + 5, config.height / 2 + 150, "Exit", {fontSize: '20px'}).setOrigin(exit.originX, exit.originY);
                let user_text = this.add.text(config.width / 2 + 5, config.height / 2 + 250, `Logged in as: ${window.Telegram.WebApp.initDataUnsafe.user.username}`, {fontSize: '20px'}).setOrigin(exit.originX, exit.originY);
                start.on("pointerdown", () => {
                    start.setTexture("button-pressed");
                    start_text.setColor("black");
                })
                settings.on("pointerdown", () => {
                    settings.setTexture("button-pressed");
                    settings_text.setColor("black");
                })
                exit.on("pointerdown", () => {
                    exit.setTexture("button-pressed");
                    exit_text.setColor("black");
                })
                start.on("pointerup", () => {
                    start.setTexture("button");
                    start_text.setColor("white");
                    window.location.href = "devtest.html"
                })
                settings.on("pointerup", () => {
                    settings.setTexture("button");
                    settings_text.setColor("white");
                    backend.send(`UNLOCK_ACHIEVEMENT ${userId} devtest`);
                    alert("Work in progress!")
                })
                exit.on("pointerup", () => {
                    exit.setTexture("button");
                    exit_text.setColor("white");
                    window.close();
                })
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