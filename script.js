let userscore = 0;
let compscore = 0;

const firstdiv = document.querySelectorAll(".secdiv");
const msg = document.querySelector("#msg");
const sc1para = document.querySelector("#scor1");
const sc2para = document.querySelector("#score2");


function compchoice() {
  const option = ["rock", "paper", "scissor"];
  const random = Math.floor(Math.random() * 3);
  return option[random];
}

const drawgame = () => {
  msg.innerText = "Game Was Draw";
  msg.style.color = "white";
};

const winner = (userwin) => {
  if (userwin) {
    userscore++;
    sc1para.innerText = userscore;
    msg.innerText = "you win";
    msg.style.color = "orange";
  } else {
    compscore++;
    sc2para.innerText = compscore;
    msg.innerText = "You Lose!";
    msg.style.color = "red";
  }
};

const playgame = (userid) => {
  const compch = compchoice();

  if (userid === compch) {
    // draw game
    drawgame();
  } else {
    let userwin = true;
    if (userid === "rock") {
      userwin = compch === "paper" ? false : true;
    } else if (userid === "paper") {
      userwin = compch === "scissor" ? false : true;
    } else {
      userwin = compch === "rock" ? false : true;
    }
    winner(userwin);
  }
};

firstdiv.forEach((secdiv) => {
  secdiv.addEventListener("click", () => {
    const userid = secdiv.getAttribute("id");
    playgame(userid);
  });
});
