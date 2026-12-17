class Game{
    constructor(){
        this.startScreen = document.getElementById("game-start");
        this.gameSection = document.getElementById("game-section");
        this.gameScreen = document.getElementById("game-screen");
        this.gameOverScreen = document.getElementById("game-over-screen");
        this.livesHearts = document.querySelectorAll(".lives-heart");
        this.livesBar = document.getElementById("lives-bar");
        this.gameDurationBar = document.getElementById("game-duration");
        console.log(this.livesHearts);
        this.scoreBar = document.getElementById("score");
        this.endScore = document.querySelector("#end-score");
        this.player = new Player();
        this.height = 600;
        this.width = 800;
        this.letterObjects = [];
        this.gameIsOver = false;
        this.gameIntervalId;
        this.gameloopFreq = Math.round(1000 /60);

        //Timing
        this.gameStartTime;
        this.gameDuration;

        this.scoreBar.innerHTML = `SCORE: ${this.player.score}`;

        //Audio
        this.keySound = new Audio("./assets/sounds/keySound.wav");
    }


    start(){
        // set the actual game view dimensions
        this.gameScreen.style.height = `${this.height}px`;
        this.gameScreen.style.width =  `${this.width}px`;
        // hide startScreen
        this.startScreen.style.display = 'none';
        this.gameSection.style.display = 'flex';
        this.gameOverScreen.style.display = 'none';
        
        //set start Time
        this.gameStartTime = Date.now();
        
        this.gameIntervalId = setInterval(() => {
            this.gameloop();
        }, this.gameloopFreq)

    }

    gameloop(){
        this.update()
        if(this.gameIsOver){
            clearInterval(this.gameIntervalId);
            
        }
    }

    update(){

        this.letterObjects.forEach((letter,index) =>{
            const newLetter = letter;
            // move current Letters object 
            newLetter.move();
            // check if reached bottom to remove
            if (newLetter.top > this.height){

                newLetter.element.remove();
                this.letterObjects.splice(index, 1);
                this.player.lives -=1;
                //console.log(this.player.lives);
                this.removeHeart();
                
            }

        });

       

        if (this.player.lives <= 0 ){
           this.endGame();
        }

        //creating new LetterObjects
        // TODO adjsut after testing
        if (Math.random() > 0.85 && this.letterObjects.length < 2) {
            this.letterObjects.push(new Letter(this.gameScreen));
        } 

    }

    checkPlayerInput(inputLetter){

        this.letterObjects.forEach((letter, index) => {
            if (letter.letterSig == inputLetter){
                letter.element.src = `./assets/pop.gif`;
                 
                this.letterObjects.splice(index, 1);
                this.player.score++;
                this.player.correctKeysCount++;
                Letter.speed += 0.02;
                console.log(Letter.speed);
                this.scoreBar.innerHTML = `SCORE: ${this.player.score}`;
                this.keySound.play();
                setTimeout(() =>{
                    letter.element.remove();
                },400);
                
            }else{
                this.player.wrongKeysCount++;
            }
        });

    }


    removeHeart(){

        const hearts = document.querySelectorAll(".lives-heart")
        if(hearts.length > 0){
            hearts[0].remove();
        }        
    }

    endGame(){ 

        if(this.gameIsOver) return;

        this.gameIsOver = true;
        
        this.letterObjects.forEach(letter => {
            letter.element.remove();
        });
        this.letterObjects = []

        
        this.gameSection.style.display = 'none';
        this.gameOverScreen.style.display = 'block';
        this.endScore.innerHTML = `Your Final Score is: ${this.player.score}`;
        this.gameDuration = Math.floor((Date.now() - this.gameStartTime ) / 1000);
        this.gameDurationBar.innerText = `Your Survived ${this.gameDuration} seconds`;
        Letter.speed = 2.2;


    }

    restartGame(){  
        this.resetGameStat();  
        this.start();
        
    }

    mainScreen(){
        this.resetGameStat();
        this.gameOverScreen.style.display = 'none';
        this.startScreen.style.display = 'block';
        

    }

    resetGameStat(){
        this.gameIsOver = false;
        this.player.lives = 3;
        this.player.score = 0;
        this.player.correctKeysCount = 0;
        this.player.wrongKeysCount - 0;

        this.scoreBar.innerHTML = `SCORE: ${this.player.score}`;
        
        this.livesHearts.forEach(heart =>{
            this.livesBar.appendChild(heart);
        });
    }
}