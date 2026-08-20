import { Direction, Position, Snake } from './types';
import { INITIAL_SNAKE_LENGTH, GRID_SIZE } from './constants';

export function createSnake(): Snake {
  const startX = Math.floor(GRID_SIZE / 2);
  const startY = Math.floor(GRID_SIZE / 2);

  const body: Position[] = [];
  for (let i = 0; i < INITIAL_SNAKE_LENGTH; i++) {
    body.push({ x: startX - i, y: startY });
  }

  return {
    body,
    direction: 'RIGHT',
    nextDirection: 'RIGHT',
  };
}

export function moveSnake(snake: Snake, gridWidth: number, gridHeight: number, grow = false): Snake {
  const direction = snake.nextDirection;
  const head = snake.body[0];

  let newHead: Position;
  switch (direction) {
    case 'UP':
      newHead = { x: head.x, y: head.y - 1 };
      break;
    case 'DOWN':
      newHead = { x: head.x, y: head.y + 1 };
      break;
    case 'LEFT':
      newHead = { x: head.x - 1, y: head.y };
      break;
    case 'RIGHT':
      newHead = { x: head.x + 1, y: head.y };
      break;
  }

  if (newHead.x < 0) newHead.x = gridWidth - 1;
  if (newHead.x >= gridWidth) newHead.x = 0;
  if (newHead.y < 0) newHead.y = gridHeight - 1;
  if (newHead.y >= gridHeight) newHead.y = 0;

  const newBody = [newHead, ...snake.body];

  if (!grow) {
    newBody.pop();
  }

  return {
    body: newBody,
    direction,
    nextDirection: direction,
  };
}

export function changeDirection(snake: Snake, newDirection: Direction): Snake | null {
  const opposites: Record<Direction, Direction> = {
    UP: 'DOWN',
    DOWN: 'UP',
    LEFT: 'RIGHT',
    RIGHT: 'LEFT',
  };

  if (opposites[newDirection] === snake.direction) {
    return null;
  }

  return {
    ...snake,
    nextDirection: newDirection,
  };
}
