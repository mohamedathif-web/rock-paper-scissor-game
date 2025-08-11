let playerchoice = document.getElementById("playerid");
let computerchoice = document.getElementById("computerid");
let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissor = document.getElementById("scissor");

function rockFun() {
  playerchoice.innerText = "rock";

  let value = Math.floor(Math.random() * (4 - 1) + 1);
  if (value == 1) {
    computerchoice.innerText = "rock";
  } else if (value == 2) {
    computerchoice.innerText = "paper";
  } else if (value == 3) {
    computerchoice.innerText = "scissor";
  }

  if (playerchoice.innerText == "rock" && computerchoice.innerText == "rock") {
    document.getElementById("winner").innerText = "matchdraw !";
    document.getElementById("playerwinorlose").innerText = "DRAW";
    document.getElementById("computerwinorlose").innerText = "DRAW";
  } else if (
    playerchoice.innerText == "rock" &&
    computerchoice.innerText == "scissor"
  ) {
    document.getElementById("winner").innerText = `"player is the winner"`;
    document.getElementById("playerwinorlose").innerText = "WIN";
    document.getElementById("computerwinorlose").innerText = "LOSE";
  } else if (
    playerchoice.innerText == "scissor" &&
    computerchoice.innerText == "rock"
  ) {
    document.getElementById("winner").innerText = `"computer is the winner"`;
    document.getElementById("playerwinorlose").innerText = "LOSE";
    document.getElementById("computerwinorlose").innerText = "WIN";
  } else if (
    playerchoice.innerText == "paper" &&
    computerchoice.innerText == "rock"
  ) {
    document.getElementById("winner").innerText = `"player is the winner"`;
    document.getElementById("playerwinorlose").innerText = "WIN";
    document.getElementById("computerwinorlose").innerText = "LOSE";
  } else if (
    playerchoice.innerText == "rock" &&
    computerchoice.innerText == "paper"
  ) {
    document.getElementById("winner").innerText = `"computer is the winner"`;
    document.getElementById("playerwinorlose").innerText = "LOSE";
    document.getElementById("computerwinorlose").innerText = "WIN";
  }
}

function paperFun() {
  playerchoice.innerText = "paper";

  let value = Math.floor(Math.random() * (4 - 1) + 1);
  if (value == 1) {
    computerchoice.innerText = "rock";
  } else if (value == 2) {
    computerchoice.innerText = "paper";
  } else if (value == 3) {
    computerchoice.innerText = "scissor";
  }

  if (
    playerchoice.innerText == "paper" &&
    computerchoice.innerText == "paper"
  ) {
    document.getElementById("winner").innerText = "matchdraw !";
    document.getElementById("playerwinorlose").innerText = "DRAW";
    document.getElementById("computerwinorlose").innerText = "DRAW";
  } else if (
    playerchoice.innerText == "scissor" &&
    computerchoice.innerText == "paper"
  ) {
    document.getElementById("winner").innerText = `"player is the winner"`;
    document.getElementById("playerwinorlose").innerText = "WIN";
    document.getElementById("computerwinorlose").innerText = "LOSE";
  } else if (
    playerchoice.innerText == "paper" &&
    computerchoice.innerText == "scissor"
  ) {
    document.getElementById("winner").innerText = `"computer is the winner"`;
    document.getElementById("playerwinorlose").innerText = "LOSE";
    document.getElementById("computerwinorlose").innerText = "WIN";
  } else if (
    playerchoice.innerText == "paper" &&
    computerchoice.innerText == "rock"
  ) {
    document.getElementById("winner").innerText = `"player is the winner"`;
    document.getElementById("playerwinorlose").innerText = "WIN";
    document.getElementById("computerwinorlose").innerText = "LOSE";
  } else if (
    playerchoice.innerText == "rock" &&
    computerchoice.innerText == "paper"
  ) {
    document.getElementById("winner").innerText = `"computer is the winner"`;
    document.getElementById("playerwinorlose").innerText = "LOSE";
    document.getElementById("computerwinorlose").innerText = "WIN";
  }
}
function scissorFun() {
  playerchoice.innerText = "scissor";

  let value = Math.floor(Math.random() * (4 - 1) + 1);
  if (value == 1) {
    computerchoice.innerText = "rock";
  } else if (value == 2) {
    computerchoice.innerText = "paper";
  } else if (value == 3) {
    computerchoice.innerText = "scissor";
  }

  if (
    playerchoice.innerText == "scissor" &&
    computerchoice.innerText == "scissor"
  ) {
    document.getElementById("winner").innerText = "matchdraw !";
    document.getElementById("playerwinorlose").innerText = "DRAW";
    document.getElementById("computerwinorlose").innerText = "DRAW";
  } else if (
    playerchoice.innerText == "rock" &&
    computerchoice.innerText == "scissor"
  ) {
    document.getElementById("winner").innerText = `"player is the winner"`;
    document.getElementById("playerwinorlose").innerText = "WIN";
    document.getElementById("computerwinorlose").innerText = "LOSE";
  } else if (
    playerchoice.innerText == "scissor" &&
    computerchoice.innerText == "rock"
  ) {
    document.getElementById("winner").innerText = `"computer is the winner"`;
    document.getElementById("playerwinorlose").innerText = "LOSE";
    document.getElementById("computerwinorlose").innerText = "WIN";
  } else if (
    playerchoice.innerText == "scissor" &&
    computerchoice.innerText == "paper"
  ) {
    document.getElementById("winner").innerText = `"player is the winner"`;
    document.getElementById("playerwinorlose").innerText = "WIN";
    document.getElementById("computerwinorlose").innerText = "LOSE";
  } else if (
    playerchoice.innerText == "paper" &&
    computerchoice.innerText == "scissor"
  ) {
    document.getElementById("winner").innerText = `"computer is the winner"`;
    document.getElementById("playerwinorlose").innerText = "LOSE";
    document.getElementById("computerwinorlose").innerText = "WIN";
  }
}
