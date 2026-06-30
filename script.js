function getComputerChoice(){
    const choice = Math.floor(Math.random() * (3 - 1 + 1) + 1);
    switch (choice){
        case 1:
            return "rock";
            break;
        case 2:
            return "paper";
            break;
        case 3:
            return "scissors"
        default:
            return "ERROR";
    }
}

function getHumanChoice(){
    return prompt("Enter choice: ");
}

function playRound(computerChoice, humanChoice){
    humanChoice = humanChoice.toLowerCase()
    let win = null;
    if (computerChoice === "rock"){
        if (humanChoice === "paper"){
            // computerScore ++;
            win = true;
            
        } else if (humanChoice === "scissors") {
            // humanScore ++;
            win = false;
        }
    } else if (computerChoice === "paper") {
        if (humanChoice === "rock"){
            // computerChoice ++;
            win = false;
        } else if (humanChoice === "scissors") {
            // humanScore ++;
            win = true;
        }
    } else if (computerChoice === "scissors") {
        if (humanChoice === "rock"){
            // humanScore++;
            win = true;
        } else if (humanChoice === "paper"){
            // computerScore++;
            win = false;
        } 
    }
    return win;
    
}

function playGame(){
    let computerScore = 0;
    let humanScore = 0;

    for(let i = 0; i < 5; i ++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        const win = playRound(humanSelection, computerSelection)
        
        if (win === true){
            humanScore++
            console.log(`You win! ${humanSelection} beats ${computerSelection}`)
        } else if (win === false){
            computerScore ++
            console.log(`You lose! ${computerSelection} beats ${humanSelection}`)
        } else {
            console.log(`Draw! Computer chose: ${computerSelection} and you also chose: ${humanSelection}`)
        }
    }

    if (humanScore > computerScore){
        console.log("You win the game!")
    } else if (computerScore > humanScore) {
        console.log("You lose the game")
    } else {
        console.log("The game is a draw!")
    }
}

playGame();






// Test getComputerChoice
// for (let i = 0; i < 100; i++){
//     const choice = getComputerChoice();
//     if ( choice === "ERROR"){
//         console.log(choice)
//     }
    
// }