let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score")
const compScorePara=document.querySelector("#comp-score")

const genComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    let randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = "Game was draw. play again";
    msg.style.backgroundColor="grey";
};

const showWinner = (userWin,userChoice,compChoice) => {
    if (userWin) {
        userScore++;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        userScorePara.innerText=userScore;
    } else {
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText =`Oh you lost! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";

    }
};

const playGame = (userChoice) => {
    console.log("user Choice = ", userChoice);

    // generate computer choice
    const compChoice = genComputerChoice();
    console.log("computer Choice = ", compChoice);

    let userWin;

    if (userChoice === compChoice) {
        // draw
        drawGame();
    } else {
        if (userChoice === "rock") {
            // scissors,paper
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            // rock,scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            // paper,rock
            userWin = compChoice === "paper" ? true : false;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});