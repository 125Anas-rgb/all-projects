let paragraph = document.querySelector(".para");
let secret = document.querySelector(".secret");
let play = document.querySelector(".play");
let game = document.querySelector(".game");
let card = document.querySelector(".card");
let fruit = ["Apple", "Banana", "Strawberry"];
let i = 0;
let person = {
  name: "Anas",
  Age: 18,
  year: 2005,
};
let keys = Object.keys(person);

play.addEventListener("click", function () {
  //start
  game.classList.remove("hidden");
  play.classList.add("hidden");
  paragraph.textContent = `Guess a number between ${min} and ${max}`;
  //image
  secret.style.backgroundImage = "url(number.jpg)";
  secret.style.backgroundSize = "cover";
  secret.style.backgroundPosition = "center";
});

//random range
let min = Math.trunc(Math.random() * 50);
let max = Math.trunc(Math.random() * 50) + min;
//number from random range
let secretNumber = Math.floor(Math.random() * (max - min) + 1) + min;

const name = "ANAS";
const sname = [...name];
//array of function types
let types = [
  function () {
    return (
      (secret.textContent = secretNumber),
      (secret.style.backgroundImage = "none")
    );
  },
  function () {
    return (
      (secret.textContent = ""),
      (paragraph.textContent = `The Number was`),
      (paragraph.textContent = "Guess a Fruit"),
      (secret.style.backgroundImage = "url(fruits.png)"),
      (secret.style.backgroundSize = "cover"),
      (secret.style.backgroundPosition = "center")
    );
  },
  function () {
    return (
      (paragraph.textContent = `The Fruit was`),
      (secret.textContent = fruit[Math.floor(Math.random() * fruit.length)]),
      (secret.style.backgroundImage = "none")
    );
  },
  function () {
    return (
      (secret.textContent = "?"),
      (secret.style.backgroundImage = "none"),
      (paragraph.textContent = `Guess a person attribute ${keys}`)
    );
  },
  function () {
    return (secret.textContent = keys[Math.floor(Math.random() * keys.length)]);
  },

  function () {
    return (
      (secret.textContent = "?"),
      (secret.style.backgroundImage = "none"),
      (paragraph.textContent = `Guess a person letter ${sname}`)
    );
    s;
  },
  function () {
    return (secret.textContent =
      sname[Math.trunc(Math.random() * sname.length)])(
      (paragraph.textContent = "The Letter was..."),
    );
  },
];

//to run each array index ( like loop )

document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    types[i]();
    i++;
  }
});
