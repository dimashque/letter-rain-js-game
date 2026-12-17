window.onload = function () {
  const startButton = document.getElementById("start-btn");
  const restartButton = document.getElementById("restart-btn");
  const homeButton = document.getElementById("home-btn");
  const timerBar = document.getElementById("timer");


  startButton.addEventListener("click", function () {
    startGame();
  });

  let game = new Game()

    window.addEventListener('keydown', (e) => handleKeyDown(e))

    restartButton.addEventListener("click", () =>{
      stopTimer();
      timerID = setInterval(countTime, 1000);
      game.restartGame();
    });
    homeButton.addEventListener("click", () =>{
      stopTimer();
      game.mainScreen();
    }) 
  let timer = 0 
  let timerID

  const mainSound = new Audio("./assets/sounds/main.mp3");
  mainSound.loop = true;
  mainSound.play();


  function startGame() { 
    stopTimer();           
    timerID = setInterval(countTime, 1000);
    game.start();
       
  }


  function handleKeyDown(event) {

    game.checkPlayerInput(event.key);

  }

    function countTime(){

     timer += 1
    timerBar.innerText = formatCounter(timer);

  }

  function formatCounter(number){

    let minutes = Math.floor(number / 60).toString().padStart(2, "0");
    let seconds = (number % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;

  }

  function stopTimer(){
    timerBar.innerText = "00:00";
    clearInterval(timerID)
    timer = 0;

  }
 
};