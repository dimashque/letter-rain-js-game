# Letter Rain

Letter Rain is a browser-based typing game. Letters fall across the game screen, and the player has to type the matching letter before it reaches the bottom.

![Letter Rain logo](assets/logo.png)

## Features

- Falling letter objects with randomized positions and characters
- Keyboard input matching
- Score and elapsed-time tracking
- Three-life system
- End-of-game accuracy and typing statistics
- Restart and return-to-home controls
- Background music and key/pop audio effects

## How to Play

1. Open the start screen and select **Start Game**.
2. Type the letters shown on the screen.
3. Gain a point for each correctly typed letter.
4. Avoid wrong keystrokes and missed letters:
   - Wrong keystrokes increase the wrong-key count.
   - Letters that reach the bottom remove one life.
5. The game ends when all lives are lost.
6. Review the final score and statistics, then choose **Restart** or **Home**.

## Run or View the Project

### Visit

Play the deployed project at <https://dimashque.github.io/letter-rain-js-game/>.

### Clone

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/dimashque/letter-rain-js-game.git
cd letter-rain-js-game
```

No package installation or build step is required.

## Project Structure

```text
letter-rain-js-game/
├── assets/
│   ├── letters/        # Letter images
│   └── sounds/         # Background and effect audio
├── src/
│   ├── game.js         # Game state and loop
│   ├── index.js        # Page initialization and controls
│   ├── letter.js       # Falling letter behavior
│   └── player.js       # Player statistics
├── styles/
│   └── style.css
├── index.html
└── README.md
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Browser DOM and HTML Audio

## Source Documentation

The JavaScript source files use JSDoc for classes and major methods, including parameters and return values where applicable.

## Credits

Project images and visual assets were generated using Claude.
