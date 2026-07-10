let humanChoice;
let compChoice;
let rounds = 0;
let humanScore = 0;
let compScore = 0;

const buttons = document.querySelectorAll("button")
buttons.forEach((button) => {
    button.addEventListener("click",() => {
        humanChoice = button.id;
        console.log(humanChoice)
    })
})
function compRandom(){
    compChoice = Math.floor(Math.random()*3)
    compChoice = compChoice == 0 ? "rock" :
           compChoice == 1 ? "paper" :
           "scissors"
    return compChoice;
}
function humanValue(){
    
    // humanChoice = prompt("Enter your choice : rock | paper | scissors"); 1
    humanChoice = humanChoice.toLowerCase();
    return humanChoice;
}
function round(){
    rounds += 1;
    if (humanChoice == "rock"){
        if (compChoice == "scissors"){
            return win();
        }
        else if (compChoice == "paper"){
            return lose();
        }
        else{
            return draw();
        }

    }
    else if (humanChoice == "paper"){
        if (compChoice == "rock"){
            return win();
        }
        else if (compChoice == "scissors"){
            return lose();
        }
        else{
            return draw();
        }

    }
    else{
        if (compChoice == "paper"){
            return win();
        }
        else if (compChoice == "rock"){
            return lose();
        }
        else{
            return draw();
        }

    }
}
function win(){
   humanScore += 1;
   result = `YOU WON! ${humanChoice} beats ${compChoice} - Your Score : ${humanScore} | Computer Score : ${compScore}`
   console.log(result);
   return(playGame());
}
function lose(){
   compScore += 1;
   result = `YOU LOSE! ${compChoice} beats ${humanChoice} - Your Score : ${humanScore} | Computer Score : ${compScore}`
   console.log(result);
   return(playGame());
}
function draw(){
   result = `DRAW! ${humanChoice} draws ${compChoice} - Your Score : ${humanScore} | Computer Score : ${compScore}`
   console.log(result);
   return(playGame());
}
function playGame() {
    if (rounds == 5){
        let final = humanScore > compScore ? "Congrats!, You won the game" : 
        humanScore == compScore ? "Your game ended in a draw" : "Sorry, You lose the game"
        console.log(final);
        return;
    }
    else{
        compRandom();
        humanValue();
        return(round());
    }
}

// playGame();2


