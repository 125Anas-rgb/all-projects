"use-strict";

const canvas = document.querySelector("canvas");
const won = document.querySelector(".won");

canvas.width = 1024;
canvas.height = 576;

//assigning a drawning context to variable c
let c = canvas.getContext("2d");

let gravity = 1;

//for win condition (calculate how much distance user have travelled)
let scrollOffSet = 0;

//loading all game assests(images)
const platformImage = new Image();
platformImage.src = "./platform.png";

const smallPlatform = new Image();
smallPlatform.src = "./platformSmallTall.png";

const bgImage = new Image();
bgImage.src = "./background.png";

const hillsImage = new Image();
hillsImage.src = "./hills.png";

const standRightSprite = new Image();
standRightSprite.src = "./spriteStandRight.png";

const standLeftSprite = new Image();
standLeftSprite.src = "./spriteStandLeft.png";

const runRightSprite = new Image();
runRightSprite.src = "./spriteRunRight.png";

const runLeftSprite = new Image();
runLeftSprite.src = "./spriteRunLeft.png";

//START Creating classes with speicifc properties
class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 1;
    this.vy = 1;
    this.width = 66;
    this.height = 150;
    this.frames = 0;
    this.sprite = {
      stand: {
        right: standRightSprite,
        left: standLeftSprite,
        cropWidth: 177,
        width: 66,
      },
      run: {
        right: runRightSprite,
        left: runLeftSprite,
        cropWidth: 341,
        width: 127.875,
      },
    };
    this.currentSprite = this.sprite.stand.right;
    this.currentCropWidth = 177;
  }

  draw() {
    c.drawImage(
      //first image that lods
      this.currentSprite,
      //cropping image
      //starting crop position
      this.currentCropWidth * this.frames,
      // y = 0
      0,
      //
      this.currentCropWidth,
      //height
      400,
      this.x,
      this.y,
      this.width,
      this.height,
    );
  }

  update() {
    this.frames++;
    if (
      (this.frames > 59 && this.currentSprite === this.sprite.stand.right) ||
      (this.frames > 59 && this.currentSprite === this.sprite.stand.left)
    )
      this.frames = 0;
    else if (
      (this.frames > 29 && this.currentSprite === this.sprite.run.right) ||
      (this.frames > 29 && this.currentSprite === this.sprite.run.left)
    )
      this.frames = 0;
    this.draw();
    //creating fall and gravity effects whenever player jumps
    //contorls postions (move 1 pixel every frame)
    this.y += this.vy;
    //cotrols speed (for every 1 velocity increase it with gravity 1 so it increases to 2 3 4 every for every velocity pixel)
    if (this.y + this.height + this.vy <= canvas.height) this.vy += gravity;
  }
}

class Platform {
  constructor(x, y, image) {
    ((this.x = x), (this.y = y), (this.image = image));
    ((this.width = image.width), (this.height = image.height));
  }

  draw() {
    c.drawImage(this.image, this.x, this.y);
  }
}

class GenericObject extends Platform {
  constructor(x, y, image) {
    super(x, y, image);
  }
  draw() {
    super.draw();
  }
}

//creting player
let player;

//for player horizontal movements
const keys = {
  right: {
    pressed: false,
  },
  left: {
    pressed: false,
  },
};

//creating platforms
let platforms = [];

//creating generic objects
let genericObjects = [];

//RESTART If player falls in death pits
function init() {
  //resetting player
  player = new Player(200, 100);

  //resetting platforms
  platforms = [
    new Platform(0, 460, platformImage),
    new Platform(platformImage.width + 100, 460, platformImage),
    new Platform(platformImage.width * 2 + 200, 360, platformImage),
    new Platform(platformImage.width * 3 + 300, 260, platformImage),
    new Platform(platformImage.width * 4 + 450, 360, smallPlatform),
    new Platform(platformImage.width * 5 + 400, 300, platformImage),
    new Platform(platformImage.width * 6 + 600, 460, platformImage),
    new Platform(platformImage.width * 7 + 750, 360, smallPlatform),
    new Platform(platformImage.width * 8 + 700, 300, smallPlatform),
    new Platform(platformImage.width * 9 + 750, 460, platformImage),
  ];

  //resetting generic objects
  genericObjects = [
    new GenericObject(-1, -1, bgImage),
    new GenericObject(0, 0, hillsImage),
  ];

  //resetting
  scrollOffSet = 0;
}

//NOTE Main function
function animate() {
  requestAnimationFrame(animate);
  c.fillStyle = "white";
  c.fillRect(0, 0, innerWidth, innerHeight);

  //drawing generic objects first
  genericObjects.forEach((genericObject) => {
    genericObject.draw();
  });

  //drawing platforms
  platforms.forEach((platform) => {
    platform.draw();
  });

  //updating player
  player.update();

  //moving player left adn right with keys
  //WITHIN LIMITS nothing else moving exceps player
  if (keys.right.pressed && player.x < 400) {
    player.x += player.vx * 7;
  } else if (
    (keys.left.pressed && player.x > 200) ||
    //prevents player from moving only when its position is greater then 0 while screen already stops moving when scrollOffset is 0 (from default)
    (keys.left.pressed && scrollOffSet === 0 && player.x > 0)
  ) {
    player.x -= player.vx * 7;
    //else if keys pressed out of screen limits then platform starts moving in and out of screen
    //OUTSIDE LIMITS
  } else {
    if (keys.right.pressed) {
      scrollOffSet += 7;
      //moving all platforms
      platforms.forEach((platform) => {
        platform.x -= 7;
      });
      //moving all generic objects
      genericObjects.forEach((genericObject) => {
        genericObject.x -= 3;
      });
      //prevents the screen from moving outside
    } else if (keys.left.pressed && scrollOffSet > 0) {
      scrollOffSet -= 7;
      //moving all platforms
      platforms.forEach((platform) => {
        platform.x += 7;
      });
      //moving all generic objects
      genericObjects.forEach((genericObject) => {
        genericObject.x += 3;
      });
    }
  }

  //CHECKS COLLISION of player with platforms
  platforms.forEach((platform) => {
    if (
      //check if player bottom is currently above platform
      player.y + player.height <= platform.y &&
      //checks for the player bottom every frame (if vy + y === platform y..then we stops)
      player.y + player.height + player.vy >= platform.y &&
      // for side ways
      player.x + player.width >= platform.x &&
      player.x <= platform.x + platform.width
    ) {
      //stopping it right away
      player.vy = 0;
    }
  });
  //RESTARTING if falls below
  if (player.y > canvas.height) init();

  if (scrollOffSet > platformImage.width * 9 + 700) {
    c.font = "50px Arial";
    c.fillText("YOU WON", 400, 200);
  }
}

init();
animate();

addEventListener("keydown", ({ keyCode }) => {
  console.log(keyCode);

  switch (keyCode) {
    case 68:
      keys.right.pressed = true;
      player.currentSprite = player.sprite.run.right;
      player.currentCropWidth = player.sprite.run.cropWidth;
      player.width = player.sprite.run.width;
      break;
    case 65:
      keys.left.pressed = true;
      player.currentSprite = player.sprite.run.left;
      player.currentCropWidth = player.sprite.run.cropWidth;
      player.width = player.sprite.run.width;
      break;
    //jumping (making velocity upwards for 15 then due to gravity effect in update it falls back)
    case 87:
      player.vy -= 20;
      break;
    case 83:
      break;
  }
});

addEventListener("keyup", ({ keyCode }) => {
  switch (keyCode) {
    case 68:
      keys.right.pressed = false;
      player.currentSprite = player.sprite.stand.right;
      player.currentCropWidth = player.sprite.stand.cropWidth;
      player.width = player.sprite.stand.width;

      break;
    case 65:
      keys.left.pressed = false;
      player.currentSprite = player.sprite.stand.left;
      player.currentCropWidth = player.sprite.stand.cropWidth;
      player.width = player.sprite.stand.width;
      break;
    case 87:
      break;
    case 83:
      break;
  }
});
