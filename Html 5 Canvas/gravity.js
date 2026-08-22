const canvas = document.querySelector("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//assigning a drawning context to variable c
let c = canvas.getContext("2d");

let colorArray = ["#003752", "#265574", "#F3F7F0", "#43AA8B", "#005E4D"];

function randomColor(colorArray) {
  return colorArray[Math.floor(Math.random() * colorArray.length)];
}
randomColor(colorArray);

function getDistance(x1, y1, x2, y2) {
  let xDis = x2 - x1;
  let yDis = y2 - y1;
  return Math.sqrt(Math.pow(xDis, 2) + Math.pow(xDis, 2));
}

window.addEventListener("resize", function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  form();
});

let gravity = 1;
let friction = 0.95;

function Circle(x, y, vx, vy, radius) {
  this.x = x;
  this.y = y;
  this.vx = vx;
  this.vy = vy;
  this.radius = radius;
  this.color = randomColor(colorArray);

  this.draw = function () {
    c.beginPath();
    c.fillStyle = this.color;
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.stroke();
    c.fill();
  };

  this.update = function () {
    if (this.x + this.radius > innerWidth || this.x - this.radius < 0) {
      this.vx = -this.vx;
    }
    // reducing upward velocity jump by jump by mulipying with friction
    if (this.y + this.radius > innerHeight) {
      this.vy = -this.vy * friction;
      console.log(this.vy);
      //again increasing veloctiy until vy becomes 0 then it automatically falls
      // reversing velocity position creating gravity effect
    } else {
      this.vy += gravity;
    }

    this.x += this.vx;
    this.y += this.vy;

    this.draw();
  };
}

let circleArray = [];

function form() {
  circleArray = [];
  for (let i = 0; i < 20; i++) {
    let radius = 30;
    let x = Math.random() * (innerWidth - radius * 2) + radius;
    let y = Math.random() * (innerHeight - radius * 2) + radius;
    let vx = 2;
    let vy = 2;
    circleArray.push(new Circle(x, y, vx, vy, radius));
  }
}

form();

function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = 0; i < circleArray.length; i++) {
    circleArray[i].update();
  }
}

animate();
