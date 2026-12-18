/**
 * Coordinates game state, UI, falling letters, player input, and results.
 */
class Game{
    /**
     * Initializes game elements and creates the player and game state.
     */
    constructor(){
        // game States Screens
        this.startScreen = document.getElementById("game-start");
        this.gameSection = document.getElementById("game-section");
        this.gameScreen = document.getElementById("game-screen");
        this.gameOverScreen = document.getElementById("game-over-screen");
        // Player Info Bar
        this.livesHearts = document.querySelectorAll(".lives-heart");
        this.livesBar = document.getElementById("lives-bar");                
        this.scoreBar = document.getElementById("score");
        // Score Table
        this.wrongKeysTD = document.getElementById("wrong-keys");
        this.accuracyTD = document.getElementById("accuracy");
        this.succesRateTD = document.getElementById("success-rate");
        this.gameDurationBar = document.getElementById("game-duration");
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


    /**
     * Switches to the game view and starts the game loop.
     * @returns {void}
     */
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

        //Set letter Speed to be sure 
        Letter.speed = 2.2;
        
        this.gameIntervalId = setInterval(() => {
            this.gameloop();
        }, this.gameloopFreq)

    }

    /**
     * Runs one game-loop update and stops the interval when the game ends.
     * @returns {void}
     */
    gameloop(){
        this.update()
        if(this.gameIsOver){
            clearInterval(this.gameIntervalId);
            
        }
    }

    /**
     * Moves letters, handles missed letters and lives, ends the game when needed,
     * and occasionally creates a new letter.
     * @returns {void}
     */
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

    /**
     * Checks typed input against active letters and updates player statistics.
     * @param {string} inputLetter - Key value received from the keyboard event.
     * @returns {void}
     */
    checkPlayerInput(inputLetter){

        const letterIndex = this.letterObjects.findIndex(letter => letter.letterSig === inputLetter);

        if (letterIndex === -1 ){
            this.player.wrongKeysCount++;
            return;
        }

        const letter = this.letterObjects[letterIndex];

              letter.element.src = `./assets/pop.gif`;
              this.letterObjects.splice(letterIndex, 1);
              this.player.score++;
              this.player.correctKeysCount++;
              Letter.speed += 0.02;
              this.scoreBar.innerHTML = `SCORE: ${this.player.score}`;
                this.keySound.play();
                setTimeout(() =>{
                    letter.element.remove();
                },400);


    }


    /**
     * Removes one heart from the lives bar.
     * @returns {void}
     */
    removeHeart(){

        const hearts = document.querySelectorAll(".lives-heart")
        if(hearts.length > 0){
            hearts[0].remove();
        }        
    }

    /**
     * Ends the active game and shows the results screen.
     * @returns {void}
     */
    endGame(){ 

        if(this.gameIsOver) return;

        this.gameIsOver = true;
        
        this.letterObjects.forEach(letter => {
            letter.element.remove();
        });
        this.letterObjects = []

        this.showPlayerResult();
        this.gameSection.style.display = 'none';
        this.gameOverScreen.style.display = 'flex';

        Letter.speed = 2.2;


    }
    /**
     * Calculates and displays the player's end-of-game statistics.
     * @returns {void}
     */
    showPlayerResult(){
        // set player score
        this.endScore.innerHTML = this.player.score;
        //set player wrong keystroks
        this.wrongKeysTD.innerHTML = this.player.wrongKeysCount;
        // calculate and set survived Time
        this.gameDuration = Math.floor((Date.now() - this.gameStartTime ) / 1000);
        this.gameDurationBar.innerHTML = `${this.gameDuration} seconds`;
        //calculate and set Accuracy 
        // +3 letter that reach bottom
        this.accuracyTD.innerHTML = `${ Math.round((this.player.score / (this.player.score + this.player.wrongKeysCount + 3)) * 100)}%`;
        // calculate and set success typing rate
        this.succesRateTD.innerHTML = `${Math.ceil( this.player.score / (this.player.wrongKeysCount + 3) )} letters/seconds`




    }

    /**
     * Restores game statistics and starts a fresh game.
     * @returns {void}
     */
    restartGame(){  
        this.resetGameStat();  
        this.start();
        
    }

    /**
     * Shows the start screen and resets the game state.
     * @returns {void}
     */
    mainScreen(){
        this.resetGameStat();
        this.gameOverScreen.style.display = 'none';
        this.startScreen.style.display = 'block';
        

    }

    /**
     * Resets player statistics and resets visible player UI elements.
     * @returns {void}
     */
    resetGameStat(){
        //reset game and player props
        this.gameIsOver = false;
        this.player.lives = 3;
        this.player.score = 0;
        this.player.correctKeysCount = 0;
        this.player.wrongKeysCount = 0;
        // reset score elment
        this.scoreBar.innerHTML = `SCORE: ${this.player.score}`;
        // reset heart img element
        this.livesHearts.forEach(heart =>{
            this.livesBar.appendChild(heart);
        });

        //reset score Table elements
    }
}