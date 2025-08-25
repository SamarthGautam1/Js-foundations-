let humanScore = 0;
let computerScore = 0;

const resultsDiv = document.getElementById("results");
const scoreDiv = document.getElementById("score");
const winnerDiv = document.getElementById("winner");

function getcomputerchoice() {
    const choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return "Rock";
    } else if (choice === 1) {
        return "Paper";
    } else {
        return "Scissors";
    }
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        resultsDiv.textContent = `It's a tie! You both chose ${humanChoice}`;
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        resultsDiv.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        resultsDiv.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
    }

    scoreDiv.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

    if (humanScore === 5 || computerScore === 5) {
        declareWinner();
    }
}

function declareWinner() {
    if (humanScore === 5) {
        winnerDiv.textContent = "🎉 You won the game!";
    } else {
        winnerDiv.textContent = "😞 Computer won the game!";
    }

    // Disable buttons
    document.querySelectorAll("button").forEach(button => button.disabled = true);
}

// Add event listeners to each button
document.getElementById("rock").addEventListener("click", () => {
    if (humanScore < 5 && computerScore < 5) {
        playRound("Rock", getcomputerchoice());
    }
});
document.getElementById("paper").addEventListener("click", () => {
    if (humanScore < 5 && computerScore < 5) {
        playRound("Paper", getcomputerchoice());
    }
});
document.getElementById("scissors").addEventListener("click", () => {
    if (humanScore < 5 && computerScore < 5) {
        playRound("Scissors", getcomputerchoice());
    }
});

