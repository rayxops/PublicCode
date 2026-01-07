// gameLogic.js

function moveSnake(snake, direction) {
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
  return [head, ...snake.slice(0, -1)];
}

function checkCollision(snake) {
  const [head, ...body] = snake;
  return body.some(segment => segment.x === head.x && segment.y === head.y);
}

function checkFoodCollision(snake, food) {
  return snake[0].x === food.x && snake[0].y === food.y;
}

export { moveSnake, checkCollision, checkFoodCollision };