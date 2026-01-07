import { moveSnake, checkCollision, checkFoodCollision } from './gameLogic.js';

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [{ x: 10, y: 10 }];
let direction = { x: 0, y: 0 };
let food = { x: 5, y: 5 };
let score = 0;
let gameStarted = false;
let gameInterval;

function drawTile(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * gridSize, y * gridSize, gridSize - 2, gridSize - 2);
}

function drawStartMenu() {
  ctx.fillStyle = "#222";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#fff";
  ctx.font = "24px Arial";
  ctx.textAlign = "center";
  ctx.fillText("🐍 Classic Snake", canvas.width / 2, canvas.height / 2 - 40);
  ctx.fillText("Click to Start", canvas.width / 2, canvas.height / 2);
}

function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  snake = moveSnake(snake, direction);

  if (checkFoodCollision(snake, food)) {
    score++;
    scoreDisplay.textContent = score;
    food = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount),
    };
    snake.push({}); // grow snake
  }

  if (
    snake[0].x < 0 || snake[0].x >= tileCount ||
    snake[0].y < 0 || snake[0].y >= tileCount ||
    checkCollision(snake)
  ) {
    clearInterval(gameInterval);
    alert("Game Over! Final Score: " + score);
    resetGame();
    return;
  }

  drawTile(food.x, food.y, "red");
  snake.forEach((s, i) => drawTile(s.x, s.y, i === 0 ? "lime" : "green"));
}

function resetGame() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 0, y: 0 };
  score = 0;
  scoreDisplay.textContent = score;
  gameStarted = false;
  drawStartMenu();
}

canvas.addEventListener("click", () => {
  if (!gameStarted) {
    gameStarted = true;
    gameInterval = setInterval(drawGame, 100);
  }
});

document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp": if (direction.y === 0) direction = { x: 0, y: -1 }; break;
    case "ArrowDown": if (direction.y === 0) direction = { x: 0, y: 1 }; break;
    case "ArrowLeft": if (direction.x === 0) direction = { x: -1, y: 0 }; break;
    case "ArrowRight": if (direction.x === 0) direction = { x: 1, y: 0 }; break;
  }
});

drawStartMenu();