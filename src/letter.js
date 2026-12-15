class Letter {
    constructor(gameScreen, letterSig){
        
        this.gameScreen = gameScreen;
        //set dimension for LetterObject and spawn position
        this.left = Math.floor(Math.random() * 300 + 70);
        this.top = 0;
        this.width = 50;
        this.height = 50;

        //create the actual img element
        this.element = document.createElement("img");
        this.element.src = `./assets/${letterSig}.png`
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
        this.top += 3;
        this.updatePosition();
    }
}