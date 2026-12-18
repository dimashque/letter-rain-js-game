/**
 * Stores the player's current session statistics.
 */
class Player {
    /**
     * Creates a player with default statistics.
     */
    constructor(){
        this.playerName = "Player1"
        this.lives = 3;
        this.score = 0;
        this.wrongKeysCount = 0;
        this.correctKeysCount = 0;
    }
}