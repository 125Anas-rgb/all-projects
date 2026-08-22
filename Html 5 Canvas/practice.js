const canvas = document.querySelector("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//assigning a drawning context to variable c
let c = canvas.getContext("2d");

let colorArray = ["#003752", "#265574", "#F3F7F0", "#43AA8B", "#005E4D"];

function randomColor(colorArray) {
  return colorArray[Math.floor(Math.random() * colorArray.length)];
}

let x = 100;
let y = 200;
let x2 = 400;
let y2 = 200;
let cx = 300;
let cy = 50;
let radiuss = 30;
let velocity = {
  x: 4,
  y: 4,
  x2: 0,
  cxv: 3,
  cyv: 3,
};

let sqr1;
let sqr2;

let circleArr = [];

function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, innerWidth, innerHeight);

  if (x + 100 > innerWidth || x < 0) {
    velocity.x = -velocity.x;
  }
  if (x2 + 100 > innerWidth || x2 + 100 < 0) {
    velocity.x2 = -velocity.x2;
  }
  if (x + 100 >= x2) {
    velocity.x = -velocity.x;
    document.querySelector("body").style.backgroundColor =
      randomColor(colorArray);

    //first  make circle object
    let circle = {
      radiuss: radiuss,
      cx: cx,
      cy: cy,
      cxv: velocity.cxv,
      cyv: velocity.cyv,
      //draw function inside object
      circleform: function () {
        c.beginPath();
        c.fillStyle = "purple";
        c.arc(this.cx, this.cy, this.radiuss, 0, Math.PI * 2);
        c.fill();
      },
      //then update functoin inide obect
      circleUpdate: function () {
        this.circleform();
        if (this.cx + this.radiuss > innerWidth || this.cx - this.radiuss < 0) {
          this.cxv = -this.cxv;
        }
        if (
          this.cy + this.radiuss > innerHeight ||
          this.cy - this.radiuss < 0
        ) {
          this.cyv = -this.cyv;
        }
        circle.cx += circle.cxv;
        circle.cy += circle.cyv;
      },
    };
    //add to circle array henever 2 blocks hits
    circleArr.push(circle);
  }
  if (x2 <= x + 100) {
    velocity.x2 = 4;
  }

  c.fillStyle = "Blue";
  sqr1 = c.fillRect(x, y, 100, 100);
  c.fillStyle = "Red";
  sqr2 = c.fillRect(x2, y2, 100, 100);

  x += velocity.x;
  x2 += velocity.x2;

  circleArr.forEach((circle) => {
    circle.circleUpdate();
  });
}
animate();
