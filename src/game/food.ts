import { Position, Food, FoodType } from './types';
import { GRID_SIZE, BONUS_SPAWN_CHANCE, BONUS_LIFETIME } from './constants';

export function spawnFood(snakeBody: Position[], existingFoods: Food[]): Food {
  let position: Position;
  let isOccupied: boolean;

  do {
    isOccupied = false;
    position = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };

    for (const segment of snakeBody) {
      if (segment.x === position.x && segment.y === position.y) {
        isOccupied = true;
        break;
      }
    }

    if (!isOccupied) {
      for (const food of existingFoods) {
        if (food.position.x === position.x && food.position.y === position.y) {
          isOccupied = true;
          break;
        }
      }
    }
  } while (isOccupied);

  const isBonus = Math.random() < BONUS_SPAWN_CHANCE;
  const type: FoodType = isBonus ? 'bonus' : 'normal';
  const lifetime = isBonus ? BONUS_LIFETIME : 0;

  return {
    position,
    type,
    spawnTime: Date.now(),
    lifetime,
  };
}

export function removeExpiredFoods(foods: Food[]): Food[] {
  const now = Date.now();
  return foods.filter(food => {
    if (food.type === 'normal') return true;
    return now - food.spawnTime < food.lifetime;
  });
}

export function getBonusFood(foods: Food[]): Food | null {
  return foods.find(food => food.type === 'bonus') || null;
}
