// Navigation and generic app logic
document.addEventListener('DOMContentLoaded', () => {
    // Current route highlighting is handled in HTML with 'active' class
    
    // Setup reset button logic for the main game page
    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to reset current scores?")) {
                localStorage.setItem('playerScore', 0);
                localStorage.setItem('computerScore', 0);
                
                // If on the game page, reload or update UI directly
                const playerScoreEl = document.getElementById('player-score');
                if (playerScoreEl) {
                    playerScoreEl.textContent = '0';
                    document.getElementById('computer-score').textContent = '0';
                    document.getElementById('result-text').textContent = 'Make your move!';
                    document.getElementById('result-text').className = '';
                    
                    document.getElementById('player-choice-icon').innerHTML = '?';
                    document.getElementById('computer-choice-icon').innerHTML = '?';
                    
                    const choices = document.querySelectorAll('.choice-btn');
                    choices.forEach(btn => btn.classList.remove('selected'));
                }
            }
        });
    }
    
    // Initialize scores in LocalStorage if they don't exist
    if (localStorage.getItem('playerScore') === null) {
        localStorage.setItem('playerScore', 0);
    }
    if (localStorage.getItem('computerScore') === null) {
        localStorage.setItem('computerScore', 0);
    }
});
