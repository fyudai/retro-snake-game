export type Position = { x: number; y: number };

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export type GameStatus = 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export interface Snake {
  body: Position[];
  direction: Direction;
  nextDirection: Direction;
}

export type FoodType = 'normal' | 'bonus';

export interface Food {
  position: Position;
  type: FoodType;
  spawnTime: number;
  lifetime: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface GameState {
  snake: Snake;
  foods: Food[];
  particles: Particle[];
  score: number;
  highScore: number;
  level: number;
  status: GameStatus;
  speed: number;
  movesPerSecond: number;
}
