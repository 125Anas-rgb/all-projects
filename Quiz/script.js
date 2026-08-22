"use-strict";

const start = document.querySelector(".sec1");
const main = document.querySelector(".main");
const result = document.querySelector(".result");

const startBtn = document.querySelector(".start");
const nextBtn = document.querySelector(".next");
const againBtn = document.querySelector(".again");
const resultBtn = document.querySelector(".resultBtn");
const homeBtn = document.querySelector(".home");

let question = document.querySelector(".question");
const options = document.querySelectorAll(".options p");

const opt1 = document.getElementById("1");
const opt2 = document.getElementById("2");
const opt3 = document.getElementById("3");
const opt4 = document.getElementById("4");

const scr = document.querySelector(".scr");

let i = 0;
let correct = "";
let playing = true;
let score = 0;

const Quiz = [
  function () {
    return (
      (question.textContent =
        "Which planet in our solar system is known as the Red Planet?"),
      (opt1.textContent = "A) Venus"),
      (opt2.textContent = "B) Mars"),
      (opt3.textContent = "C) Jupiter"),
      (opt4.textContent = "D) Saturn"),
      (correct = "B) Mars")
    );
  },
  function () {
    return (
      (question.textContent = " What is the longest river in the world?"),
      (opt1.textContent = "A) Amazon River"),
      (opt2.textContent = "B) Yangtze River"),
      (opt3.textContent = "C) Nile River"),
      (opt4.textContent = "D) Mississppi River"),
      (correct = "C) Nile River")
    );
  },
  function () {
    return (
      (question.textContent =
        " Which country is the origin of the cocktail Mojito?"),
      (opt1.textContent = "A) Mexico"),
      (opt2.textContent = "B) Spain"),
      (opt3.textContent = "C) Cuba"),
      (opt4.textContent = "D) Brazil"),
      (correct = "C) Cuba")
    );
  },
  function () {
    return (
      (question.textContent = "Who painted the Mona Lisa?"),
      (opt1.textContent = "A) Vincent van Gogh"),
      (opt2.textContent = "B) Pablo Picasso"),
      (opt3.textContent = "C) Leonardo da Vinci"),
      (opt4.textContent = "D) Claude Monet"),
      (correct = "C) Leonardo da Vinci")
    );
  },
  function () {
    return (
      (question.textContent =
        " What is the standard boiling point of water in degrees Celsius?"),
      (opt1.textContent = "A) 90°C"),
      (opt2.textContent = "B) 100°C"),
      (opt3.textContent = "C) 110C"),
      (opt4.textContent = "D) 120°C"),
      (correct = "B) 100°C")
    );
  },
];

function resetOptionStyles() {
  options.forEach(function (option) {
    option.style.backgroundColor = "white";
  });
}

options.forEach(function (option) {
  option.addEventListener("click", function () {
    if (playing && option.textContent === correct) {
      option.style.backgroundColor = "Blue";
      playing = false;
      score++;
    } else if (playing && option.textContent !== correct) {
      option.style.backgroundColor = "Red";
      playing = false;
    }
  });
});

startBtn.addEventListener("click", function () {
  main.classList.remove("hidden");
  start.classList.add("hidden");
  resultBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
  playing = true;
  i = 0;
  resetOptionStyles();
  Quiz[i]();
});

nextBtn.addEventListener("click", function () {
  if (i < Quiz.length - 1) {
    i++;
    playing = true;
    resetOptionStyles();
    Quiz[i]();
  } else {
    resultBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");
  }
});

resultBtn.addEventListener("click", function () {
  main.classList.add("hidden");
  result.classList.remove("hidden");
  scr.textContent = `Score : ${score}`;
});

againBtn.addEventListener("click", function () {
  result.classList.add("hidden");
  main.classList.remove("hidden");
  resultBtn.classList.add("hidden");
  nextBtn.classList.remove("hidden");
  playing = true;
  i = 0;
  resetOptionStyles();
  Quiz[i]();
});

homeBtn.addEventListener("click", function () {
  result.classList.add("hidden");
  start.classList.remove("hidden");
  resetOptionStyles();
  Quiz[i]();
  i = 0;
  correct = "";
  playing = true;
  score = 0;
});
