import './styles.css'

type Choice = 'rock' | 'paper' | 'scissors';
type ResultClass = 'win' | 'lose' | 'tie';

const humanScoreDisplay = document.getElementById('humanScore') as HTMLElement | null;
const computerScoreDisplay = document.getElementById('computerScore') as HTMLElement | null;
const resultText = document.getElementById('resultText') as HTMLElement | null;
const gameStatus = document.getElementById('gameStatus') as HTMLElement | null;
const resetBtn = document.getElementById('resetBtn') as HTMLButtonElement | null;

let humanScore = 0;
let computerScore = 0;
let gameOver = false;
const WINNING_SCORE = 5;

function safeSetInnerHTML(element: HTMLElement | null, html: string): void {
  if (element) {
    element.innerHTML = html;
  }
}

function getComputerChoice(): Choice {
  const random = Math.random();
  if (random < 1 / 3) {
    return "rock";
  } else if (random < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

function updateScores(): void {
  if (humanScoreDisplay) {
    humanScoreDisplay.textContent = humanScore.toString();
  }
  if (computerScoreDisplay) {
    computerScoreDisplay.textContent = computerScore.toString();
  }
}

function checkWinner(): boolean {
  if (!resultText || !gameStatus) return false;

  if (humanScore >= WINNING_SCORE) {
    gameOver = true;
    safeSetInnerHTML(resultText, `
            <div class="winner-announcement">
                <h2>🎉 You Win!</h2>
                <p>You reached ${WINNING_SCORE} points first!</p>
            </div>
        `);
    gameStatus.textContent = '🏆 Game Over! Click "New Game" to play again.';
    return true;
  }

  if (computerScore >= WINNING_SCORE) {
    gameOver = true;
    safeSetInnerHTML(resultText, `
            <div class="winner-announcement">
                <h2>💻 Computer Wins!</h2>
                <p>Computer reached ${WINNING_SCORE} points first!</p>
            </div>
        `);
    gameStatus.textContent = '🏆 Game Over! Click "New Game" to play again.';
    return true;
  }

  return false;
}

function playRound(humanChoice: string): void {
  if (!resultText || !gameStatus) return;

  if (gameOver) {
    safeSetInnerHTML(resultText, `
            <span style="color: #fbbf24;">⚠️ Game is over!</span><br>
            <span style="font-size: 0.9rem; color: #8892b0;">Click "New Game" to play again.</span>
        `);
    return;
  }

  const computerChoice = getComputerChoice();
  const human = humanChoice.toLowerCase() as Choice;
  const computer = computerChoice;

  let resultMessage = '';
  let resultClass: ResultClass = 'tie';

  if (human === computer) {
    resultMessage = `It's a tie! Both chose ${human}.`;
    resultClass = 'tie';
  } else if (
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper")
  ) {
    resultMessage = `You win! ${human} beats ${computer}.`;
    resultClass = 'win';
    humanScore++;
    updateScores();
  } else {
    resultMessage = `You lose! ${computer} beats ${human}.`;
    resultClass = 'lose';
    computerScore++;
    updateScores();
  }

  safeSetInnerHTML(resultText, `
        <div>
            <span style="font-size: 1.1rem;">You chose <strong>${human}</strong> &nbsp;|&nbsp; Computer chose <strong>${computer}</strong></span>
            <br><br>
            <span class="highlight ${resultClass}">${resultMessage}</span>
            <br><br>
            <span style="font-size: 0.9rem; color: #8892b0;">Score: You ${humanScore} - ${computerScore} Computer</span>
        </div>
    `);

  if (!checkWinner()) {
    gameStatus.textContent = `First to ${WINNING_SCORE} points wins! (${humanScore}-${computerScore})`;
  }
}

function resetGame(): void {
  humanScore = 0;
  computerScore = 0;
  gameOver = false;
  updateScores();

  if (resultText) {
    safeSetInnerHTML(resultText, `
            Make your move!<br>
            <span style="font-size: 0.9rem; color: #8892b0;">Click a button above to start</span>
        `);
  }

  if (gameStatus) {
    gameStatus.textContent = `First to ${WINNING_SCORE} points wins!`;
  }
}

document.querySelectorAll('.choice-btn').forEach((button) => {
  const btn = button as HTMLButtonElement;
  btn.addEventListener('click', () => {
    const choice = btn.dataset.choice;
    if (choice) {
      playRound(choice);
    }
  });
});

if (resetBtn) {
  resetBtn.addEventListener('click', resetGame);
}

updateScores();
if (gameStatus) {
  gameStatus.textContent = `First to ${WINNING_SCORE} points wins!`;
}

console.log("🎮 Rock Paper Scissors UI loaded!");
console.log(`🏆 First to ${WINNING_SCORE} points wins!`);
