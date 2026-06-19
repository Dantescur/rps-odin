console.log("Hello World");

function getComputerChoice() {
  const random = Math.random();
  if (random < 1 / 3) {
    return "rock";
  } else if (random < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  const input = prompt("Enter your choice: rock, paper, or scissors");
  if (input === null) {
    return "rock";
  }
  return input.trim();
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice: string, computerChoice: string) {
    const human = humanChoice.toLowerCase();
    const computer = computerChoice.toLowerCase();

    const validChoices = ["rock", "paper", "scissors"];
    if (!validChoices.includes(human)) {
      console.log(
        `⚠️ Invalid choice: "${humanChoice}". Please enter rock, paper, or scissors.`,
      );
      return;
    }

    let resultMessage = "";

    if (human === computer) {
      resultMessage = `It's a tie! Both chose ${human}.`;
    } else if (
      (human === "rock" && computer === "scissors") ||
      (human === "paper" && computer === "rock") ||
      (human === "scissors" && computer === "paper")
    ) {
      resultMessage = `You win! ${human} beats ${computer}.`;
      humanScore++;
    } else {
      resultMessage = `You lose! ${computer} beats ${human}.`;
      computerScore++;
    }

    console.log(resultMessage);
    console.log(`Score - You: ${humanScore}, Computer: ${computerScore}`);
  }

  console.log("🎮 Starting Rock Paper Scissors - Best of 5!");
  console.log("----------------------------------------");

  for (let round = 1; round <= 5; round++) {
    console.log(`\n--- Round ${round} ---`);

    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log(`You chose: ${humanSelection}`);
    console.log(`Computer chose: ${computerSelection}`);

    playRound(humanSelection, computerSelection);
  }

  console.log("\n========================================");
  console.log("🏆 GAME OVER - Final Results");
  console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("🎉 Congratulations! You win the game!");
  } else if (computerScore > humanScore) {
    console.log("💻 Computer wins the game! Better luck next time.");
  } else {
    console.log("🤝 It's a tie game!");
  }
  console.log("========================================");
}

window.playGame = playGame;

console.log("💡 Type 'playGame()' in the console to start the game!");
console.log("📝 The game will use prompt() to ask for your choice.");
console.log("✅ Valid choices: rock, paper, scissors (case-insensitive)");
