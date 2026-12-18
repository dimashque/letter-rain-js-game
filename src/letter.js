/**
 * Represents one letter that falls through the game screen.
 */
class Letter {
    /** @type {number} Shared downward movement speed for letter instances. */
    static speed = 2.2;

    /**
     * Creates a random letter and adds its image element to the game screen.
     * @param {HTMLElement} gameScreen - Element that contains falling letters.
     */
    constructor(gameScreen){
        this.letterSig = this.generateRandomChar();
        
        this.gameScreen = gameScreen;
        //set dimension for LetterObject and spawn position
        this.left = Math.floor(Math.random() * 500 );
        this.top = 0;
        this.width = 50;
        this.height = 50;

        //create the actual img element

        this.element = document.createElement("img");
        this.element.src = `./assets/letters/${this.letterSig}.png`
        this.element.style.position = "absolute";
        this.element.style.width = `${this.width}px`;
        this.element.style.height = `${this.height}px`;
        this.element.style.left = `${this.left}px`;
        this.element.style.top = `${this.top}px`; 
        
        // append to DOM gameScreen
        this.gameScreen.appendChild(this.element);
    }

    /**
     * Applies the letter's current vertical position to its DOM element.
     * @returns {void}
     */
    updatePosition(){
        this.element.style.top = `${this.top}px`;
    }

    /**
     * Moves the letter down by the shared Letter speed.
     * @returns {void}
     */
    move(){
        this.top += Letter.speed;
        this.updatePosition();
    }

    /**
     * Generates a random lowercase letter.
     * @returns {string} A single lowercase alphabetic character.
     */
    generateRandomChar(){

        const characters = "abcdefghijklmnopqrstuvwxyz"
       return characters[Math.floor(Math.random() * characters.length)]
    }

        

    
}