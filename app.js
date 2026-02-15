let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const userChoicePara = document.querySelector("#user-score");
const compChoicePara = document.querySelector("#comp-score");

const msg = document.querySelector("#msg");

const genCompChoice = () => {
  const option = ["rock", "paper", "scissors"];
  const randindx = Math.floor(Math.random() * 3);
  return option[randindx];
};

const drawGame = () => {
  msg.style.backgroundColor = "#081b31";
  msg.innerText = `game was draw. play again`;
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userChoicePara.innerText = userScore;
    msg.style.backgroundColor = "green";
    msg.innerText = `you win! your ${userChoice} beat ${compChoice}`;
  } else {
    compScore++;
    compChoicePara.innerText = compScore;
    msg.style.backgroundColor = "red";
    msg.innerText = `you lost. ${compChoice} beat ${userChoice}`;
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "rock" ? true : false;
    } else if (userChoice === "scissors") {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    //  console.log("choice was clicked", userChoice);
    playGame(userChoice);
  });
});
