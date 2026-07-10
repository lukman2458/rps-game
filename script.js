let humanChoice;
let compChoice;
let humanScoreDisplay = document.querySelector("#humanScore");
let compScoreDisplay = document.querySelector("#compScore");
humanScore = 0;
compScore = 0;


let rpsImg = document.querySelector(".rps-img")
let flipImg = document.querySelector(".flip")
const popup = document.querySelector(".game-finish")
const playAgain = document.querySelector(".play-again")
const resultText = document.querySelector(".resultText")
const resultImg = document.querySelector(".resultImg")

playAgain.addEventListener("click",() => {
    popup.style.visibility = "hidden";
    buttons.forEach((button) => {
        button.disabled = false
        button.style.visibility = "visible"})
    humanScore = 0;
    updateHumanScore();
    compScore = 0;
    updateCompScore();
})

function updateHumanScore(){
    return humanScoreDisplay.textContent = "Your Score : " + humanScore;
}
function updateCompScore(){
    return compScoreDisplay.textContent = "Computer Score : " + compScore;
}
updateHumanScore();
updateCompScore();

const buttons = document.querySelectorAll(".rps")

buttons.forEach((button) => {
        button.addEventListener("click",function humanValue(){
            humanChoice = button.id;
            console.log(humanChoice)
            rpsImg.src = `assets/images/${button.id}.png`
                return compRandom();
            
        })
    })



function compRandom(){
    compChoice = Math.floor(Math.random()*3)
    compChoice = compChoice == 0 ? "rock" :
           compChoice == 1 ? "paper" :
           "scissors"
    flipImg.src = `assets/images/${compChoice}.png`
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
        if(humanScore > compScore){
            resultText.textContent = "You Won!"
            resultImg.src = "assets/images/scooba-cat.gif" 
            popup.style.backgroundColor = "rgb(117, 228, 117)"
        } 
        else{
            resultText.textContent = "You Lose!"
            resultImg.src = "assets/images/cry-cat.jpg" 
            popup.style.backgroundColor = "rgb(228, 81, 81)"
        }
        popup.style.visibility = "visible";
        buttons.forEach((button) => {
            button.disabled = true
            button.style.visibility = "hidden"})
        flipImg.src = "";
        rpsImg.src = "";
        return;
    }
    else{
        return;
    }
}




