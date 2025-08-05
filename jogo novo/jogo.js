const activities = [
  "PLAYERS DIGITAIS",
  "JOGOS FAMOSOS",
  "FUNDAMENTOS DE HARDWARE",
  "CRIANDO JOGOS INTERATIVOS",
  "LINHA DO TEMPO DA TECNOLOGIA",
  "CRIAÇÃO DE PIXEL ART"
];

const motivationalPhrases = [
  ["Você domina o mundo dos jogadores!", "Entender perfis é seu superpoder!"],
  ["Se inspirar nos clássicos te faz melhor!", "Você conhece os maiores jogos!"],
  ["Você entende de hardware como ninguém!", "Seu setup é imbatível!"],
  ["Criar jogos é transformar ideias em diversão!", "Você é um desenvolvedor em ação!"],
  ["Conhecer a história te dá visão futurista!", "Você constrói seu próprio caminho!"],
  ["Sua arte digital é pura magia!", "Cada pixel conta uma história!"]
];

const failPhrases = [
  "Não desista! Aprenda com o erro e siga firme.",
  "Erros são degraus para o sucesso!",
  "Persistência é a chave, tente novamente!",
  "Cada queda é um aprendizado, levante-se!",
  "Você está quase lá, continue lutando!",
  "Fracassar é parte da jornada do campeão!"
];

const backgrounds = [
  "#d0f0f0",
  "#f0d0d0",
  "#d0f0d0",
  "#f0f0d0",
  "#d0d0f0",
  "#f0f0f0"
];

const game = document.getElementById("game");
const player = document.getElementById("player");
const message = document.getElementById("message");
const activityName = document.getElementById("activity-name");
const phraseBox = document.getElementById("motivational-phrase");

let playerBottom = 0;
let isJumping = false;
const jumpSpeed = 45; // Pulo mais alto
const gravity = 5;
let velocity = 0;
let obstacles = [];
let gameSpeed = 7;
let activityIndex = 0;
let obstaclesPassed = 0;

const obstaclesPerActivity = 6;
const obstaclesAtOnce = 3;
const obstacleSpacing = 400;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function createObstacle(x) {
  const ob = document.createElement("div");
  ob.classList.add("obstacle");
  ob.style.left = x + "px";
  game.appendChild(ob);
  obstacles.push(ob);
}

function jump() {
  if (isJumping) return;
  isJumping = true;
  velocity = jumpSpeed;

  const frases = motivationalPhrases[activityIndex] || ["Continue! Você está indo bem!"];
  const frase = frases[randomInt(0, frases.length - 1)];
  phraseBox.innerText = frase;
  phraseBox.style.opacity = 1;

  setTimeout(() => {
    phraseBox.style.opacity = 0;
  }, 1500);
}

function updatePlayer() {
  if (isJumping) {
    playerBottom += velocity;
    velocity -= gravity;
    if (playerBottom <= 0) {
      playerBottom = 0;
      isJumping = false;
    }
    player.style.bottom = playerBottom + "px";
  }
}

function checkCollision(obstacle) {
  const playerRect = player.getBoundingClientRect();
  const obRect = obstacle.getBoundingClientRect();

  return !(
    playerRect.right < obRect.left ||
    playerRect.left > obRect.right ||
    playerRect.bottom < obRect.top ||
    playerRect.top > obRect.bottom
  );
}

function resetGame() {
  message.innerText = "❌ " + failPhrases[activityIndex];
  obstacles.forEach(ob => ob.remove());
  obstacles = [];
  setTimeout(() => {
    message.innerText = "";
    startGame();
  }, 1800);
}

function gameLoop() {
  for (let i = 0; i < obstacles.length; i++) {
    let x = parseInt(obstacles[i].style.left);
    x -= gameSpeed;
    obstacles[i].style.left = x + "px";

    if (checkCollision(obstacles[i])) {
      resetGame();
      return;
    }

    if (x < -30) {
      obstacles[i].remove();
      obstacles.splice(i, 1);
      i--;

      obstaclesPassed++;

      if (obstaclesPassed % obstaclesPerActivity === 0) {
        activityIndex++;
        if (activityIndex >= activities.length) {
          activityIndex = activities.length - 1;
          message.innerText = "🎉 Parabéns! Você concluiu todas as atividades!";
        } else {
          game.style.backgroundColor = backgrounds[randomInt(0, backgrounds.length - 1)];
          message.innerText = "✔️ Você avançou para: " + activities[activityIndex];
          activityName.innerText = "Atividade: " + activities[activityIndex];
          gameSpeed += 1;
          setTimeout(() => message.innerText = "", 2000);
        }
      }

      createObstacle(900 + obstacleSpacing * (obstaclesAtOnce - 1));
    }
  }

  updatePlayer();
  window.requestAnimationFrame(gameLoop);
}

function startGame() {
  activityIndex = 0;
  obstaclesPassed = 0;
  gameSpeed = 7;
  playerBottom = 0;
  player.style.bottom = playerBottom + "px";
  isJumping = false;
  message.innerText = "";
  activityName.innerText = "Atividade: " + activities[activityIndex];
  phraseBox.style.opacity = 0;

  obstacles.forEach(ob => ob.remove());
  obstacles = [];

  for (let i = 0; i < obstaclesAtOnce; i++) {
    createObstacle(900 + i * obstacleSpacing);
  }

  game.style.backgroundColor = backgrounds[randomInt(0, backgrounds.length - 1)];
  window.requestAnimationFrame(gameLoop);
}

// Eventos para pular
window.addEventListener("keydown", e => {
  if (e.code === "Space") {
    e.preventDefault();
    jump();
  }
});
window.addEventListener("touchstart", () => {
  jump();
});

startGame();
