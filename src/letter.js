class Letter {
    static speed = 2.2;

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

    updatePosition(){
        this.element.style.top = `${this.top}px`;
    }

    move(){
        this.top += Letter.speed;
        this.updatePosition();
    }

    generateRandomChar(){

        const characters = "abcdefghijklmnopqrstuvwxyz"
       return characters[Math.floor(Math.random() * characters.length)]
    }

        

    
}