// gameLogic.test.js
const { moveSnake, checkCollision, checkFoodCollision } = require('./gameLogic');

test('snake moves correctly', () => {
  const snake = [{ x: 5, y: 5 }, { x: 4, y: 5 }];
  const direction = { x: 1, y: 0 };
  const newSnake = moveSnake(snake, direction);
  expect(newSnake[0]).toEqual({ x: 6, y: 5 });
});

test('detects self-collision', () => {
  const snake = [{ x: 5, y: 5 }, { x: 5, y: 6 }, { x: 5, y: 5 }];
  expect(checkCollision(snake)).toBe(true);
});

test('detects food collision', () => {
  const snake = [{ x: 3, y: 3 }];
  const food = { x: 3, y: 3 };
  expect(checkFoodCollision(snake, food)).toBe(true);
});