window.onload = function () {
  const startButton = document.getElementById("start-btn");
  const restartButton = document.getElementById("restart-btn");
  const homeButton = document.getElementById("home-btn");


  startButton.addEventListener("click", function () {
    startGame();
  });

  let game = new Game()
  const mainSound = new Audio("./assets/sounds/main.mp3");
  mainSound.loop = true;
  mainSound.play();


  function startGame() {

   // game = new Game();
    game.start();

    window.addEventListener('keydown', (e) => handleKeyDown(e))
    restartButton.addEventListener("click", () =>{
      game.restartGame();
    });
    homeButton.addEventListener("click", () =>{
      game.mainScreen();
    })    
 
  }


  function handleKeyDown(event) {

    game.checkPlayerInput(event.key);

  }
 
};