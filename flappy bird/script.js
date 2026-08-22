"use-strict";

const canvas = document.querySelector("canvas");
const container = document.querySelector(".container");
const button = document.querySelector("button");
const won = document.querySelector(".won");
const score = document.querySelector(".scoreC");
let scoreLive = document.querySelector(".score");

canvas.width = 576;
canvas.height = 500;

const bg = new Image();
bg.src = "./bg.png";

const birdImg = new Image();
birdImg.src = "./bird.png";

const pipeUp = new Image();
pipeUp.src = "./upPipe.png";

const pipeDown = new Image();
pipeDown.src = "./downPipe.png";

//assigning a drawning context to variable c
let c = canvas.getContext("2d");

let gravity = 0.2;

class Bird {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 50;
    this.height = 40;
    this.vx = 1;
    this.vy = 0.2;
    this.jump = false;

    window.addEventListener("keydown", (event) => {
      if (event.code === "Space" && !event.repeat) {
        this.jump = true;
      }
    });
  }

  draw() {
    c.drawImage(birdImg, this.x, this.y, this.width, this.height);
  }

  update() {
    //PLAYER FALL VELOCITY
    this.y += this.vy;

    if (this.jump) {
      this.vy = -5;
      this.jump = false;
    }

    //INCREASES FALL SPEED
    if (this.y + this.height + this.vy <= canvas.height) this.vy += gravity;


    if (this.y + this.height >= canvas.height) init();

    // if (this.y <= this.height + canvas.height) {
    //   this.vy = 0;
    // }
  }
}

class Pipe {
  constructor(x, y, Image) {
    this.x = x;
    this.y = y;
    this.vx = 2;
    this.Image = Image;
    this.height = Image.height;
    this.width = Image.width;
    this.passed = false;
  }

  draw() {
    c.drawImage(this.Image, this.x, this.y);
  }

  update() {
    //PIPE MOVING TOWARDS BIRD AT 2 SPEED VELOCITY
    this.x -= this.vx;
  }
}

let bird;
let upPipe = [];
let downPipe = [];

function init() {
  //TO RESET for every init
  upPipe = [];
  downPipe = [];

  bird = new Bird(100, 100);
  // upPipe = [new Pipe(100, 400, pipeUp), new Pipe(200, 300, pipeUp)];
  // downPipe = [new Pipe(100, -100, pipeDown), new Pipe(200, -100, pipeDown)];

  //starting pipe position
  let positionX = 300;

  for (let i = 0; i < 200; i++) {
    upPipe.push(
      new Pipe(
        positionX,
        Math.floor(Math.random() * (400 - 300 + 1)) + 300,
        pipeUp,
      ),
    );
    downPipe.push(
      new Pipe(
        positionX,
        Math.floor(Math.random() * (-100 - -50 + 1)) + -50,
        pipeDown,
      ),
    );
    //each pipe position increases 100px 
    positionX += 100;
  }
}

let animateState;
let currentScore = 0;

function animate() {
  if (gameStarted) {
    animateState = requestAnimationFrame(animate);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.drawImage(bg, 0, 0, canvas.width, canvas.height);

    bird.draw();
    bird.update();
    upPipe.forEach((pipe) => {
      pipe.draw();
      pipe.update();
    });

    //COLLIOIOSN DETECTION
    upPipe.forEach((pipe) => {
      if (
        bird.x < pipe.x + pipe.width - 10 &&
        bird.x + bird.width - 15 > pipe.x &&
        bird.y - 10 < pipe.y + pipe.height &&
        bird.y + bird.height - 10 > pipe.y
      ) {
        stopGame();
      }
    });

    //SCORE COUNT
    upPipe.forEach((pipe) => {
      if (!pipe.passed && pipe.x < bird.x) {
        pipe.passed = true;
        currentScore++;
        scoreLive.textContent = currentScore;
      }
    });

    downPipe.forEach((pipe) => {
      pipe.draw();
      pipe.update();
    });

    downPipe.forEach((pipe) => {
      if (
        bird.x - 15 < pipe.x + pipe.width &&
        bird.x + bird.width - 15 > pipe.x &&
        bird.y + 16 < pipe.y + pipe.height &&
        bird.y + bird.height + 16 > pipe.y
      ) {
        stopGame();
      }
    });
  }
}

let gameStarted = false;

button.addEventListener("click", () => {
  if (gameStarted) return;
  gameStarted = true;
  container.classList.add("hidden");
  scoreLive.classList.remove("hidden");
  scoreLive.textContent = currentScore;
  init();
  animate();
});

function stopGame() {
  container.classList.remove("hidden");
  gameStarted = false;
  button.textContent = "Restart";
  score.textContent = scoreLive.textContent;
  currentScore = 0;
  if (animateState) cancelAnimationFrame(animateState);
}
