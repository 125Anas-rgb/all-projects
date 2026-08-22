"use-strict";

const canvas = document.querySelector("canvas");
const button = document.querySelector("button");
const container = document.querySelector(".container");
const scoreEL = document.querySelector(".sc");

let scoreC = document.querySelector(".scoreC");
let scoreE = document.querySelector(".score");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

//assigning a drawning context to variable c
let c = canvas.getContext("2d");

//to get player in middle of screen
let x = canvas.width / 2;
let y = canvas.height / 2;

let friction = 0.99;
let score = 0;

//first we create class and think of properties it can have

class Person {
  constructor(x, y, radius, color) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
  }

  draw() {
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.fillStyle = this.color;
    c.fill();
  }
}

// combining same properties by inheritance

class Projectile extends Person {
  constructor(x, y, radius, color, velocity) {
    super(x, y, radius, color);
    this.velocity = velocity;
  }

  draw() {
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.fillStyle = this.color;
    c.fill();
  }

  update() {
    this.draw();
    this.x += this.velocity.x;
    this.y += this.velocity.y;
  }
}

class Enemy extends Projectile {
  constructor(x, y, radius, color, velocity) {
    super(x, y, radius, color, velocity);
  }
}

class Particle extends Person {
  constructor(x, y, radius, color, velocity) {
    super(x, y, radius, color);
    this.velocity = velocity;
    this.alpha = 1;
  }

  draw() {
    c.save();
    c.globalAlpha = this.alpha;
    c.beginPath();
    c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    c.fillStyle = this.color;
    c.fill();
    c.restore();
  }

  update() {
    this.draw();
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.alpha -= 0.01;
    this.velocity.x *= friction;
    this.velocity.y *= friction;
  }
}

//just 1 player needed

let player = new Person(x, y, 10, "white");

//creating empty arrays for each that are filled and emptied continousuly

let projectiles = [];

let enemies = [];

let particles = [];

let spawnInterval = null;

let animateState;

//game start and end state
function init() {
  player = new Person(x, y, 10, "white");
  score = 0;
  scoreE.textContent = score;
  scoreC.textContent = score;
  spawnInterval = null;
  projectiles = [];
  enemies = [];
  particles = [];
}

//NOTE IMP FUNCTION UPDATING EVERYTHING PER FRAME
function animate() {
  cancelAnimationFrame(animateState);
  animateState = requestAnimationFrame(animate);
  c.fillStyle = "rgba(0,0,0,0.1)";
  c.fillRect(0, 0, innerWidth, innerHeight);

  //drawing 1 player
  player.draw();

  //updating projectiles in each frame
  projectiles.forEach((projectile, index) => {
    projectile.update();
    //removing projectile from array once gone outside window
    if (
      projectile.x - projectile.radius < 0 ||
      projectile.x + projectile.radius > canvas.width ||
      projectile.y - projectile.radius < 0 ||
      projectile.y + projectile.radius > canvas.height
    ) {
      projectiles.splice(index, 1);
    }
  });

  //  updating enemies in each frame
  enemies.forEach((enemy, index) => {
    enemy.update();

    //NOTE COLLISIONS

    //Between player and enemy
    //caclulating distance between player and enemy
    let distanceP = Math.hypot(player.x - enemy.x, player.y - enemy.y);
    //if it is less then 1...stopping the frames
    if (distanceP - player.radius - enemy.radius < 1) {
      cancelAnimationFrame(animateState);
      container.classList.remove("hidden");
      scoreEL.classList.add("hidden");
      button.textContent = "Restart";
      scoreC.textContent = score;
      stopGame();
    }

    //between projectiles and enemies
    projectiles.forEach((projectile, projectileIndex) => {
      //calcultaing distance between each projectile and  each enemy
      const distance = Math.hypot(
        projectile.x - enemy.x,
        projectile.y - enemy.y,
      );

      //if it is less then 1...removing both from arrays
      if (distance - projectile.radius - enemy.radius < 1) {
        //1.forming a no. of particles
        for (let i = 0; i < enemy.radius * 2; i++) {
          particles.push(
            new Particle(
              projectile.x,
              projectile.y,
              Math.random() * 2,
              enemy.color,
              {
                x: (Math.random() - 0.5) * (Math.random() * 5),
                y: (Math.random() - 0.5) * (Math.random() * 5),
              },
            ),
          );
        }
        //2. reducing enemy size gradually
        if (enemy.radius - 10 > 5) {
          score += 100;
          scoreE.textContent = score;
          gsap.to(enemy, {
            radius: enemy.radius - 10,
          });
          setTimeout(() => {
            projectiles.splice(projectileIndex, 1);
          }, 0);
        }
        //3. removing both of them completely from arrays and screen
        else {
          setTimeout(() => {
            score += 250;
            scoreE.textContent = score;
            enemies.splice(index, 1);
            projectiles.splice(projectileIndex, 1);
          });
        }
      }
    });
  });

  //updating particles per frame
  particles.forEach((particle, index) => {
    if (particle.alpha <= 0) {
      particles.splice(index, 1);
    } else {
      particle.update();
    }
  });
}

button.addEventListener("click", () => {
  init();
  stopGame();
  scoreEL.classList.remove("hidden");
  container.classList.add("hidden");
  gameState = true;
  spawnEnemies();
  animate();
});

//NOTE TO HIT THE PROJECTILE IN A SPECIFIC DIRECTION
addEventListener("click", (event) => {
  //first we calculate distance from mouse click to the center for both (dx,dy) (return values in radians) (distination always first)
  //then we get there angel(direction) by using atan2
  const angle = Math.atan2(event.clientY - y, event.clientX - x);
  //Convert that direction into X and Y movement (provides exact direction)
  //cos for x and sin for y
  const velocity = {
    x: Math.cos(angle) * 5,
    y: Math.sin(angle) * 5,
  };
  projectiles.push(new Projectile(x, y, 5, "white", velocity));
});

//NOTE TO SPAWN ENEMIES
function spawnEnemies() {
  //EVERY SECOND 1 ENEMY IS SPAWNED
  spawnInterval = setInterval(() => {
    const radius = Math.random() * (30 - 4) + 4;

    let x;
    let y;

    // FIRST IT CHOOSES either left/right side or top/bottom side
    if (Math.random() < 0.5) {
      //THEN random left and right sides (horizontal)
      x = Math.random() < 0.5 ? 0 - radius : canvas.width + radius;
      //AND random height on left and right sides
      y = Math.random() * canvas.height;
    } else {
      //AND random width on top and bottom side
      x = Math.random() * canvas.width;
      //OR random bottom and top sides (vertical)
      y = Math.random() < 0.5 ? 0 - radius : canvas.height + radius;
    }
    const color = `hsl(${Math.random() * 360},50%,50%)`;
    const angle = Math.atan2(canvas.height / 2 - y, canvas.height / 2 - x);
    //Convert that direction into X and Y movement (provides exact direction)
    //cos for x and sin for y
    const velocity = {
      x: Math.cos(angle),
      y: Math.sin(angle),
    };
    enemies.push(new Enemy(x, y, radius, color, velocity));
  }, 1000);
}

function stopGame() {
  if (animateState) cancelAnimationFrame(animateState);
  if (spawnInterval) clearInterval(spawnInterval);
}
