const gameArea = document.getElementById('game-area');
const timeDisplay = document.getElementById('time');
const scoreDisplay = document.getElementById('score');
const startBtn = document.getElementById('start-btn');
const difficultySelect = document.getElementById('difficulty');

let score = 0;
let timeLeft = 30;
let gameRunning = false;
let countdownTimerId;
let targets = [];
let correctTargetId = null;
let moveInterval = 1000;
let moveTimerId;

let minInterval = 600;
let step = 100;

const difficultySettings = {
  easy:    { startInterval: 1500, minInterval: 800, step: 100 },
  medium:  { startInterval: 1000, minInterval: 600, step: 100 },
  hard:    { startInterval: 800,  minInterval: 400, step: 150 },
};

function createTargets(quantity = 5) {
  gameArea.innerHTML = '';
  targets = [];

  for (let i = 0; i < quantity; i++) {
    const btn = document.createElement('button');
    btn.classList.add('target', 'incorrect');
    btn.dataset.index = i;
    btn.style.display = 'none';

    btn.addEventListener('click', () => {
      if (!gameRunning) return;

      if (parseInt(btn.dataset.index) === correctTargetId) {
        score++;
        moveInterval = Math.max(minInterval, moveInterval - step);
      } else {
        score = Math.max(0, score - 1);
        moveInterval = Math.min(2000, moveInterval + step);
      }

      scoreDisplay.textContent = score;
      moveTargets();
    });

    gameArea.appendChild(btn);
    targets.push(btn);
  }
}

// ✅ AQUI ESTÁ A FUNÇÃO CORRIGIDA
function randomPosition(btn) {
  const areaRect = gameArea.getBoundingClientRect();
  const size = 60;
  const headerHeight = 130; // altura do cabeçalho

  const maxX = areaRect.width - size;
  const maxY = areaRect.height - size;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * (maxY - headerHeight)) + headerHeight;

  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
}

function moveTargets() {
  correctTargetId = Math.floor(Math.random() * targets.length);

  targets.forEach((btn, i) => {
    btn.classList.remove('correct', 'incorrect');
    randomPosition(btn);
    btn.style.display = 'block';

    if (i === correctTargetId) {
      btn.classList.add('correct');
    } else {
      btn.classList.add('incorrect');
    }
  });

  clearInterval(moveTimerId);
  moveTimerId = setInterval(moveTargets, moveInterval);
}

function updateTime() {
  if (timeLeft <= 0) {
    clearInterval(countdownTimerId);
    clearInterval(moveTimerId);
    gameRunning = false;
    gameArea.innerHTML = '';
    alert(`⏰ Fim de jogo! Sua pontuação foi: ${score}`);
    startBtn.style.display = 'inline-block';
  } else {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
  }
}

function startGame() {
  if (gameRunning) return;

  const selected = difficultySelect.value;
  const settings = difficultySettings[selected];
  moveInterval = settings.startInterval;
  minInterval = settings.minInterval;
  step = settings.step;

  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  gameRunning = true;

  startBtn.style.display = 'none';
  createTargets(5);
  moveTargets();

  countdownTimerId = setInterval(updateTime, 1000);
}

startBtn.addEventListener('click', startGame);
