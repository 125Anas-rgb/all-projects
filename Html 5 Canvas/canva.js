const canvas = document.querySelector("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//assigning a drawning context to variable c
let c = canvas.getContext("2d");

function randomColor(colorArray) {
  return colorArray[Math.floor(Math.random() * colorArray.length)];
}
randomColor(colorArray);

let colorArray = ["#003752", "#265574", "#F3F7F0", "#43AA8B", "#005E4D"];

//NOTE #4 for hovering
let mouse = {
  x: undefined,
  y: undefined,
};
window.addEventListener("mousemove", function (event) {
  mouse.x = event.x;
  mouse.y = event.y;
});
window.addEventListener("resize", function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  form();
});

let minRadius = 4;
let maxRadius = 30;

//NOTE#2 Creating object for a no. of circles that are in array , Capital C indicating object
function Circle(x, y, vx, vy, radius, minRadius) {
  //from form() function inside loop
  this.x = x;
  this.y = y;
  this.vx = vx;
  this.vy = vy;
  this.radius = radius;
  this.minRadius = minRadius;
  this.color = randomColor(colorArray);

  //method to draw circles
  this.draw = function () {
    c.beginPath();
    c.fillStyle = this.color;
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.stroke();
    c.fill();
  };
  // movement of circles
  this.update = function () {
    // to avoid going out of window..and let be completely in
    if (this.x + this.radius > innerWidth || this.x - this.radius < 0) {
      this.vx = -this.vx;
    }
    if (this.y + this.radius > innerHeight || this.y - this.radius < 0) {
      this.vy = -this.vy;
    }
    //animating moving object , adds veloctiy to the object frame by frame from animate () looking like moving continously
    this.x += this.vx;
    this.y += this.vy;

    //interactivity hovering
    // 50 is distace from circle to start growing
    if (
      mouse.x - this.x < this.radius + 50 &&
      mouse.x - this.x > -this.radius &&
      mouse.y - this.y < this.radius + 50 &&
      mouse.y - this.y > -this.radius
    ) {
      if (this.radius < maxRadius) this.radius += 5;
    } else if (this.radius > this.minRadius) {
      this.radius -= 1;
    }

    this.draw();
  };
}

// NOTE#1 formation of NUMBER of circles and pushed into circle array;

let circleArray = [];

function form() {
  for (let i = 0; i < 905; i++) {
    //setting random positions of a no of circles
    let radius = Math.random() * 3 + 1;
    //We want the available space for the center.cannot go into the first 30 pixels or the last 30 pixels
    //(innerWidth - radius * 2) setting safe zone center,
    //center cannot be at 0 so we add radius(half) to move into screen.
    let x = Math.random() * (innerWidth - radius * 2) + radius;
    let y = Math.random() * (innerHeight - radius * 2) + radius;
    // velocity is rate at which object moves in particular direction
    // if 1 then 1-0.5 = 0.5 , if 0.2 then 0.2 - 0.5 = negative , to allow obj move in both direction not only one direction
    let vx = (Math.random() - 0.5) * 2;
    let vy = (Math.random() - 0.5) * 2;
    // NOTE creating new 905 circle objects and pushing into circlearray togetherly to animate each of them in animate() function
    circleArray.push(new Circle(x, y, vx, vy, radius, minRadius));
  }
}
form();

//NOTE#3 Animmating all circle array objects
//continous movement of objects animation
function animate() {
  //creating loop , raf calls animate as an argument again and again
  requestAnimationFrame(animate);
  //clearing entire canva (not producing multi circles)
  c.clearRect(0, 0, innerWidth, innerHeight);
  //NOTEupdating circle array objects using update + requestanimationframe ...frame by frame
  for (let i = 0; i < circleArray.length; i++) {
    circleArray[i].update();
  }
}
animate();

// for (let i = 0; i < 4; i++) {
//   let x = Math.random() * window.innerWidth;
//   let y = Math.random() * window.innerHeight;

//   // drawing squares
//   c.fillStyle = randomColor();
//   c.fillRect(x, y, 100, 100);

//   //drawing circles
//   c.beginPath();
//   c.strokeStyle = randomColor();
//   c.arc(x, y, 30, 0, Math.PI * 2, false);
//   c.stroke();
// }

// c.beginPath();
// c.moveTo(40, 80);
// c.strokeStyle = randomColor();
// c.lineTo(80, 120);
// c.lineTo(150, 300);
// c.lineTo(200, 400);
// c.lineTo(400, 400);
// c.stroke();
