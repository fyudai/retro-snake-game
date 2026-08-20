import { GameState, Snake, Food, Direction } from './types';
import { moveSnake, changeDirection, createSnake } from './snake';
import { spawnFood, removeExpiredFoods } from './food';
import { createExplosion, updateParticles } from './particles';
import {
  GRID_SIZE,
  INITIAL_SPEED,
  SPEED_INCREMENT,
  LEVEL_THRESHOLD,
} from './constants';

export function createInitialState(highScore: number = 0): GameState {
  return {
    snake: createSnake(),
    foods: [],
    particles: [],
    score: 0,
    highScore,
    level: 1,
    status: 'IDLE' as const,
    speed: INITIAL_SPEED,
    movesPerSecond: INITIAL_SPEED,
  };
}

export function startGame(state: GameState): GameState {
  const snake = createSnake();
  const foods = [spawnFood(snake.body, [])];

  return {
    ...state,
    snake,
    foods,
    score: 0,
    level: 1,
    speed: INITIAL_SPEED,
    movesPerSecond: INITIAL_SPEED,
    status: 'PLAYING',
  };
}

export function pauseGame(state: GameState): GameState {
  if (state.status === 'PLAYING') {
    return { ...state, status: 'PAUSED' };
  }
  if (state.status === 'PAUSED') {
    return { ...state, status: 'PLAYING' };
  }
  return state;
}

export function gameOver(state: GameState): GameState {
  const newHighScore = Math.max(state.score, state.highScore);
  return {
    ...state,
    status: 'GAME_OVER',
    highScore: newHighScore,
  };
}

export function tick(state: GameState): GameState {
  if (state.status !== 'PLAYING') {
    return state;
  }

  let newState = { ...state };
  newState.particles = updateParticles(newState.particles);

  const oldHead = newState.snake.body[0];
  let foodEaten: Food | null = null;

  const foodsToRemove: Set<number> = new Set();
  for (let i = 0; i < newState.foods.length; i++) {
    const food = newState.foods[i];
    if (oldHead.x === food.position.x && oldHead.y === food.position.y) {
      foodsToRemove.add(i);
      foodEaten = food;
    }
  }

  const grow = foodsToRemove.size > 0;

  if (grow) {
    newState.foods = newState.foods.filter((_, i) => !foodsToRemove.has(i));
  }

  newState.snake = moveSnake(newState.snake, GRID_SIZE, GRID_SIZE, grow);

  if (grow && foodEaten) {
    if (foodEaten.type === 'normal') {
      newState.score += 10;
    } else {
      newState.score += 30;
    }

    const head = newState.snake.body[0];
    newState.particles = [
      ...newState.particles,
      ...createExplosion(head, foodEaten.type === 'bonus' ? 20 : 12),
    ];

    const newLevel = Math.floor(newState.score / LEVEL_THRESHOLD) + 1;
    if (newLevel > newState.level) {
      newState.level = newLevel;
      newState.movesPerSecond = INITIAL_SPEED + (newLevel - 1) * SPEED_INCREMENT;
    }

    const newFood = spawnFood(newState.snake.body, newState.foods);
    newState.foods = [...newState.foods, newFood];
  }

  newState.foods = removeExpiredFoods(newState.foods);

  if (newState.foods.length === 0) {
    const newFood = spawnFood(newState.snake.body, newState.foods);
    newState.foods = [newFood];
  }

  if (checkCollision(newState.snake.body)) {
    newState = gameOver(newState);
  }

  return newState;
}

export function changePlayerDirection(state: GameState, newDirection: Direction): GameState {
  if (state.status !== 'PLAYING') {
    return state;
  }

  const newSnake = changeDirection(state.snake, newDirection);
  if (!newSnake) {
    return state;
  }

  return {
    ...state,
    snake: newSnake,
  };
}

function checkCollision(body: Snake['body']): boolean {
  const head = body[0];

  for (let i = 1; i < body.length; i++) {
    if (head.x === body[i].x && head.y === body[i].y) {
      return true;
    }
  }

  return false;
}

export function getMoveInterval(speed: number): number {
  return 1000 / speed;
}
