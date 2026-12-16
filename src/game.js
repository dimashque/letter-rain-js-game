class Game{
    constructor(){
        this.startScreen = document.getElementById("game-start");
        this.gameSection = document.getElementById("game-section");
        this.gameScreen = document.getElementById("game-screen");
        this.gameOverScreen = document.getElementById("game-over-screen");
        this.scoreBar = document.getElementById("score");
        this.player = new Player();
        this.height = 600;
        this.width = 800;
        this.letterObjects = [];
        this.gameIsOver = false;
        this.gameIntervalId;
        this.gameloopFreq = Math.random(1000 / 6);

        this.scoreBar.innerHTML = `SCORE: ${this.player.score}`;
    }


    start(){
        // set the actual game view dimensions
        this.gameScreen.style.height = `${this.height}px`;
        this.gameScreen.style.width =  `${this.width}px`;
        // hide startScreen
        this.startScreen.style.display = 'none';
        this.gameSection.style.display = 'flex';

        this.gameIntervalId = setInterval(() => {
            this.gameloop();
        }, this.gameloopFreq)

    }

    gameloop(){
        this.update()
        if(this.gameIsOver){
            clearInterval(this.gameIntervalId);
            //TODO implement showResult here? 
        }
    }

    update(){

        this.letterObjects.forEach((letter,index) =>{
            const newLetter = letter;
            // move current Letters object 
            newLetter.move();
            // TODO : check if reached bottom to remove
            if (newLetter.top > this.height){

                newLetter.element.remove();
                this.letterObjects.splice(index, 1);
                this.player.lives -=1;
                console.log(this.player.lives);
                this.removeHeart();
                
            }

        });

        if (this.player.lives <= 0 ){
           this.endGame();
        }

        //creating new LetterObjects
        // TODO adjsut after testing
        if (Math.random() > 0.98 && this.letterObjects.length < 2) {
            this.letterObjects.push(new Letter(this.gameScreen));
        } 

    }

    checkPlayerInput(inputLetter){

        this.letterObjects.forEach((letter, index) => {
            if (letter.letterSig == inputLetter){
                // TODO find logic to remove letterObjects from DOM
                letter.element.remove(); 
                this.letterObjects.splice(index, 1);
                this.player.score++;
                this.scoreBar.innerHTML = `SCORE: ${this.player.score}`;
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
        
        this.letterObjects.forEach(letter => {
            letter.element.remove();
        });

        this.gameIsOver = true;
        this.gameSection.style.display = 'none';
        this.gameOverScreen.style.display = 'block';


    }
}