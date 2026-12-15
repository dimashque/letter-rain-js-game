window.onload = function () {
  const startButton = document.getElementById("start-btn");
  const restartButton = document.getElementById("restart-btn");
  const homeButton = document.getElementById("home-btn");


  startButton.addEventListener("click", function () {
    startGame();
  });

  let game;


  function startGame() {

    game = new Game();
    game.start();
 
  }


  function handleKeyDown(event) {

    game.checkPlayerInput(event.key);


  }
  window.addEventListener('keydown', (e) => handleKeyDown(e))
};