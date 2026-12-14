window.onload = function () {
  const startButton = document.getElementById("start-btn");
  const restartButton = document.getElementById("restart-btn");
  const homeButton = document.getElementById("home-btn");


  startButton.addEventListener("click", function () {
    startGame();
  });

  let game;


  function startGame() {
  const gameStart = document.getElementById("game-start");
  const gameSection = document.getElementById("game-section");
  const gameEnd = document.getElementById("game-over-screen");
  gameStart.style.display = 'none';
  gameSection.style.display = 'flex';
  gameEnd.style.display = 'block';
  }


  function handleKeyDown(event) {


  }
  window.addEventListener('keydown', (e) => handleKeyDown(e))
};