let humanChoice;
let compChoice;
let humanScoreDisplay = document.querySelector("#humanScore");
let compScoreDisplay = document.querySelector("#compScore");
humanScore = 0;
compScore = 0;

function updateHumanScore(){
    return humanScoreDisplay.textContent = "Your Score : " + humanScore;
}
function updateCompScore(){
    return compScoreDisplay.textContent = "Computer Score : " + humanScore;
}
updateHumanScore();
updateCompScore();

const buttons = document.querySelectorAll(".rps")
buttons.forEach((button) => {
    button.addEventListener("click",function humanValue(){
        humanChoice = button.id;
        console.log(humanChoice)
        compRandom();
    })
})
function compRandom(){
    compChoice = Math.floor(Math.random()*3)
    compChoice = compChoice == 0 ? "rock" :
           compChoice == 1 ? "paper" :
           "scissors"
    return round();
}

function round(){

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
   updateHumanScore();
   result = `YOU WON! ${humanChoice} beats ${compChoice} - Your Score : ${humanScore} | Computer Score : ${compScore}`
   console.log(result);
   return(playGame());
}
function lose(){
   compScore += 1;
   updateCompScore();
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
    if (humanScore == 5 || compScore == 5){
        humanScore > compScore ? 
        alert("You Won!") : alert("You Lose!");
        humanScore = 0;
        updateHumanScore();
        compScore = 0;
        updateCompScore();
        return;
    }
    else{
        return;
    }
}




