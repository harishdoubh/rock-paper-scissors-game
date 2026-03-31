// UI Updates
document.addEventListener('DOMContentLoaded', () => {
    // Only run if we are on the game page
    const choices = document.querySelectorAll('.choice-btn');
    const playerScoreEl = document.getElementById('player-score');
    const computerScoreEl = document.getElementById('computer-score');
    const resultTextEl = document.getElementById('result-text');
    const playerIconEl = document.getElementById('player-choice-icon');
    const computerIconEl = document.getElementById('computer-choice-icon');

    if (!choices.length) return; // Not on the game page

    // Initialize UI with scores from storage
    playerScoreEl.textContent = localStorage.getItem('playerScore') || 0;
    computerScoreEl.textContent = localStorage.getItem('computerScore') || 0;

    let isPlaying = false;

    choices.forEach(button => {
        button.addEventListener('click', () => {
            if (isPlaying) return; // Prevent clicking while animating
            isPlaying = true;

            const playerSelection = button.id;

            // UI feedback for selection
            choices.forEach(btn => btn.classList.remove('selected'));
            button.classList.add('selected');

            // Simulate "thinking" animation
            playerIconEl.classList.add('shaking');
            computerIconEl.classList.add('shaking');
            playerIconEl.innerHTML = `<img src="images/rock.png" alt="rock">`;
            computerIconEl.innerHTML = `<img src="images/rock.png" alt="rock">`;
            resultTextEl.textContent = "Rock... Paper... Scissors...";
            resultTextEl.className = '';

            // Delayed resolution (animation)
            setTimeout(() => {
                playerIconEl.classList.remove('shaking');
                computerIconEl.classList.remove('shaking');

                // Get result from game logic
                const matchResult = playRound(playerSelection);

                // Update UI
                updateUI(matchResult);

                isPlaying = false;
            }, 1000);
        });
    });

    function updateUI(matchData) {
        // Update images
        playerIconEl.innerHTML = `<img src="images/${matchData.playerChoice}.png" alt="${matchData.playerChoice}">`;
        computerIconEl.innerHTML = `<img src="images/${matchData.computerChoice}.png" alt="${matchData.computerChoice}">`;

        // Update scores
        playerScoreEl.textContent = matchData.scores.playerScore;
        computerScoreEl.textContent = matchData.scores.computerScore;

        // Update result text
        if (matchData.result === 'win') {
            resultTextEl.textContent = "You Win! 🎉";
            resultTextEl.className = "win-text";
        } else if (matchData.result === 'lose') {
            resultTextEl.textContent = "You Lose! 😔";
            resultTextEl.className = "lose-text";
        } else {
            resultTextEl.textContent = "It's a Tie! 🤝";
            resultTextEl.className = "tie-text";
        }
    }
});
