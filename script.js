let humanScore = 0;
let computerScore = 0;
function getcomputerchoice(){
    const choice=Math.floor(Math.random()*3);
    if(choice==0){
        return "Rock";
    }
    else if(choice==1){
        return "Paper";
    }
    else{
        return "Scissors";
    }
}

function gethumanchoice(){
    const hchoice=prompt("Enter your choice /n 1 for Rock /n 2 for Paper and /n 3 for Scissors");
    if(hchoice==1){
        return "Rock";}
    else if(hchoice==2){
        return "Paper";
    }
    else{
        return "Scissors";
    }
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase(); // Make input case-insensitive
    computerChoice = computerChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        console.log(`It's a tie! You both chose ${humanChoice}`);
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log(`You win! ${humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)} beats ${computerChoice}`);
    } else {
        computerScore++;
        console.log(`You lose! ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)} beats ${humanChoice}`);
    }

    console.log(`Current Score - You: ${humanScore}, Computer: ${computerScore}`);
}

function playGame() {
    humanScore = 0;
    computerScore = 0;

    for (let i = 1; i <= 5; i++) {
        console.log(`\n--- Round ${i} ---`);
        const humanSelection = gethumanchoice();
        const computerSelection = getcomputerchoice();
        playRound(humanSelection, computerSelection);
    }

    console.log(`\n--- Game Over ---`);
    if (humanScore > computerScore) {
        console.log("🎉 You win the game!");
    } else if (humanScore < computerScore) {
        console.log("😞 You lose the game!");
    } else {
        console.log("🤝 It's a draw!");
    }
}

playGame();

