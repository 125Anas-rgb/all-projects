'use strict';

const play = document.querySelector('.play');

const check = document.querySelector('.check');

const game = document.querySelector('.game');

const again = document.querySelector('.again');

function playGame() {
  play.classList.add('hidden');
  game.classList.remove('hidden');
}

function dis(info) {
  document.querySelector('.info').textContent = info;
}

function disTry(tries) {
  document.querySelector('.tries').textContent = tries;
}
function checkNo(check) {
  const guess = Number(document.querySelector('.guess').value);

  if (!guess) {
    dis('Please enter Number');
  } else if (guess === secretNumber) {
    dis('Correct Number');
  } else if (guess !== secretNumber) {
    if (tries > 1) {
      guess > secretNumber
        ? dis('Your Number is high')
        : dis('Your Number is low');
      tries--;
      disTry(tries);
    } else {
      tries = 0;
      disTry(tries);
      dis('You lost');
      again.classList.remove('hidden');
    }
  }
}
play.addEventListener('click', playGame);

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let tries = 5;

check.addEventListener('click', checkNo);

again.addEventListener('click', function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  tries = 5;
  disTry(tries);
  dis('Guess Number');
  document.querySelector('.guess').value = '';
  again.classList.add('hidden');
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'enter' && !game.classList.contains('hidden')) checkNo();
});
