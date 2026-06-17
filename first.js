let btn = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newGame = document.querySelector(".newGame");
let message = document.querySelector(".msg");
let count = 0;

let turn = true;
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

let disableBox = () => {
  for (box of btn) {
    box.disabled = true;
  }
};

let resetGame = () => {
  turn = true;
  count = 0;
  for (box of btn) {
    box.innerText = "";
    box.disabled = false;
    box.classList.remove("player-x");
  }
  newGame.classList.add("hide");
  message.classList.add("hide");
};

btn.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn === true) {
      box.innerText = "o";
      turn = false;
    } else {
      box.innerText = "x";
      box.classList.add("player-x");
      turn = true;
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      draw();
    }
  });
});

const draw = () => {
  message.innerHTML = "Draw......";
  message.classList.remove("hide");
  newGame.classList.remove("hide");
  disableBox();
};

const showWinner = (val1) => {
  message.innerHTML = "Congrats , Winner is " + val1;
  message.classList.remove("hide");
  newGame.classList.remove("hide");
  disableBox();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let val1 = btn[pattern[0]].innerText;
    let val2 = btn[pattern[1]].innerText;
    let val3 = btn[pattern[2]].innerText;

    if (val1 != "" && val2 != "" && val3 != "") {
      if (val1 === val2 && val2 === val3) {
        showWinner(val2);
      }
    }
  }
};

reset.addEventListener("click", resetGame);
newGame.addEventListener("click", resetGame);
