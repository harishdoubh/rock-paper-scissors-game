// Game Logic
const OPTIONS = ['rock', 'paper', 'scissors'];

/**
 * Gets a random choice for the computer
 * @returns {string} 'rock', 'paper', or 'scissors'
 */
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * OPTIONS.length);
    return OPTIONS[randomIndex];
}

/**
 * Determines the winner of the round
 * @param {string} playerChoice 
 * @param {string} computerChoice 
 * @returns {string} 'win', 'lose', or 'tie'
 */
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }

    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'win';
    }

    return 'lose';
}

/**
 * Updates the score in LocalStorage based on result
 * @param {string} result 
 * @returns {Object} updated scores
 */
function updateScore(result) {
    let playerScore = parseInt(localStorage.getItem('playerScore')) || 0;
    let computerScore = parseInt(localStorage.getItem('computerScore')) || 0;

    if (result === 'win') {
        playerScore++;
        localStorage.setItem('playerScore', playerScore);
    } else if (result === 'lose') {
        computerScore++;
        localStorage.setItem('computerScore', computerScore);
    }

    return { playerScore, computerScore };
}

/**
 * Main play function called when player makes a selection
 * @param {string} playerChoice 
 * @returns {Object} result details
 */
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);
    const newScores = updateScore(result);

    return {
        playerChoice,
        computerChoice,
        result,
        scores: newScores
    };
}
