/**
 * Initializes the game UI and controls after the page loads.
 * @returns {void}
 */
window.onload = function () {
  const startButton = document.getElementById("start-btn");
  const restartButton = document.getElementById("restart-btn");
  const homeButton = document.getElementById("home-btn");
  const timerBar = document.getElementById("timer");


  startButton.addEventListener("click", function () {
    startGame();
  });

  let game = new Game();

  window.addEventListener('keydown', (e) => handleKeyDown(e))

  restartButton.addEventListener("click", () =>{
      stopTimer();
      timerID = setInterval(countTime, 1000);
      game.restartGame();
    });
  homeButton.addEventListener("click", () =>{
      stopTimer();
      game.mainScreen();
    }); 
  let timer = 0 
  let timerID

  const mainSound = new Audio("./assets/sounds/main.mp3");
  mainSound.loop = true;
  mainSound.play();


  /**
   * Starts the game and session timer.
   * @returns {void}
   */
  function startGame() { 
    stopTimer();           
    timerID = setInterval(countTime, 1000);
    game.start();
       
  }


  /**
   * Passes keyboard input to the game.
   * @param {KeyboardEvent} event - Browser keyboard event.
   * @returns {void}
   */
  function handleKeyDown(event) {

    game.checkPlayerInput(event.key);

  }

  /**
   * Increments and renders the elapsed session timer.
   * @returns {void}
   */
    function countTime(){

     timer += 1
    timerBar.innerText = formatCounter(timer);

  }

  /**
   * Formats elapsed seconds as minutes and seconds.
   * @param {number} number - Elapsed time in seconds.
   * @returns {string} Time formatted as MM:SS.
   */
  function formatCounter(number){

    let minutes = Math.floor(number / 60).toString().padStart(2, "0");
    let seconds = (number % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;

  }

  /**
   * Resets and stops the session timer.
   * @returns {void}
   */
  function stopTimer(){
    timerBar.innerText = "00:00";
    clearInterval(timerID)
    timer = 0;

  }
 
};