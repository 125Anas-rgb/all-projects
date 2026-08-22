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

function Distance(x1, y1, x2, y2) {
  let xDis = x2 - x1;
  let yDis = y2 - y1;
  return Math.sqrt(Math.pow(xDis, 2) + Math.pow(yDis, 2));
}

const mouse = {
  x: 10,
  y: 10,
};

addEventListener("mousemove", function (event) {
  mouse.x = event.clientX;
  mouse.y = event.clientY;
});

// let circle1;
// let circle2;
function rotate(velocity, angle) {
  return {
    x: velocity.x * Math.cos(angle) - velocity.y * Math.sin(angle),

    y: velocity.x * Math.sin(angle) + velocity.y * Math.cos(angle),
  };
}

function resolveCollision(circle, anotherCircle) {
  // difference of velocity
  const xVDif = circle.velocity.x - anotherCircle.velocity.x;
  const yVDif = circle.velocity.y - anotherCircle.velocity.y;

  // calculating distance between 2 points
  const xDis = anotherCircle.x - circle.x;
  const yDis = anotherCircle.y - circle.y;

  //to prevent overlap of
  if (xVDif * xDis + yVDif * yDis >= 0) {
    const angle = -Math.atan2(
      anotherCircle.y - circle.y,
      anotherCircle.x - circle.x,
    );

    const m1 = circle.mass;
    const m2 = anotherCircle.mass;

    // rotating angel of circles to convert into 1 dimension (x-axis)
    const u1 = rotate(circle.velocity, angle);
    const u2 = rotate(anotherCircle.velocity, angle);

    //computing formula of 1 dimesnsion
    const v1 = {
      x: (u1.x * (m1 - m2)) / (m1 + m2) + (u2.x * 2 * m2) / (m1 + m2),
      y: u1.y,
    };
    const v2 = {
      x: (u2.x * (m2 - m1)) / (m1 + m2) + (u1.x * 2 * m1) / (m1 + m2),
      y: u2.y,
    };

    //rotating back circles to its original angel
    const vFinal1 = rotate(v1, -angle);
    const vFinal2 = rotate(v2, -angle);

    // updating initial velocities for realistic bounce effects
    circle.velocity.x = vFinal1.x;
    circle.velocity.y = vFinal1.y;

    anotherCircle.velocity.x = vFinal2.x;
    anotherCircle.velocity.y = vFinal2.y;
  }
}

function Circle(x, y, mass, opacity, radius, color) {
  //from form() function inside loop
  this.x = x;
  this.y = y;
  this.velocity = {
    x: (Math.random() - 0.5) * 4,
    y: (Math.random() - 0.5) * 4,
  };
  this.radius = radius;
  this.mass = mass;
  this.opacity = opacity;
  this.color = randomColor(colorArray);

  //method to draw circles
  this.draw = function () {
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.save();
    c.globalAlpha = this.opacity;
    c.fillStyle = this.color;
    c.fill();
    c.restore();
    c.strokeStyle = this.color;
    c.stroke();
  };
  // movement of circles
  this.update = function (circles) {
    this.draw();

    //collision effect
    for (let i = 0; i < circles.length; i++) {
      if (this === circles[i]) continue;
      if (
        Distance(this.x, this.y, circles[i].x, circles[i].y) - this.radius * 2 <
        0
      ) {
        resolveCollision(this, circles[i]);
      }
    }

    //same out of window avoidance
    if (this.x + this.radius >= innerWidth || this.x - this.radius <= 0)
      this.velocity.x = -this.velocity.x;
    if (this.y + this.radius >= innerHeight || this.y - this.radius <= 0)
      this.velocity.y = -this.velocity.y;

    // hovering effect
    if (
      Distance(mouse.x, mouse.y, this.x, this.y) < this.radius + 30 &&
      this.opacity < 0.8
    ) {
      this.opacity += 0.05;
    } else if (this.opacity > 0) {
      this.opacity -= 0.02;
      this.opacity = Math.max(0, this.opacity);
    }
    this.x += this.velocity.x;
    this.y += this.velocity.y;
  };
}

let circleArray = [];
function form() {
  // circle1 = new Circle(100, 100, 30, "black");
  // circle2 = new Circle(undefined,
  //  undefined, 20, "red");
  for (let i = 0; i < 200; i++) {
    let radius = 15;
    let x = Math.random() * (innerWidth - radius * 2) + radius;
    let y = Math.random() * (innerHeight - radius * 2) + radius;
    let color = randomColor(colorArray);
    let mass = 1;
    let opacity = 0;

    //Enabling circles to form in difeerent position(not same overlap)
    if (i !== 0) {
      for (let j = 0; j < circleArray.length; j++) {
        if (
          Distance(x, y, circleArray[j].x, circleArray[j].y) - radius * 2 <
          0
        ) {
          x = Math.random() * (innerWidth - radius * 2) + radius;
          y = Math.random() * (innerHeight - radius * 2) + radius;
          j = -1;
        }
      }
    }
    circleArray.push(new Circle(x, y, mass, opacity, radius, color));
    // console.log(circleArray);
  }
}
form();

function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, innerWidth, innerHeight);
  circleArray.forEach((circle) => {
    circle.update(circleArray);
  });
}
animate();

// circle1.update();
// circle2.x = mouse.x;
// circle2.y = mouse.y;
// circle2.update();

//   if (
//     Distance(circle1.x, circle1.y, circle2.x, circle2.y) <
//     circle1.radius + circle2.radius
//   ) {
//     circle1.color = "red";
//   } else {
//     circle1.color = "black";
//   }
// }

// for (let j = i + 1; j < circleArray.length; j++)
//   if (getDistance()) {
//     circleArray[i].color = "Red";
//   } else {
//     circleArray[i].color = "Black";
//   }
