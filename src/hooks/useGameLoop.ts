'use client';

import { useRef, useEffect, useCallback } from 'react';
import { GameState, Direction } from '@/game/types';
import { tick, changePlayerDirection } from '@/game/engine';
import { getMoveInterval } from '@/game/engine';

interface UseGameLoopProps {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function useGameLoop({ gameState, setGameState }: UseGameLoopProps) {
  const gameStateRef = useRef(gameState);
  const animationFrameRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    lastTickRef.current = performance.now();
  }, [gameState.status]);

  useEffect(() => {
    const gameLoop = (timestamp: number) => {
      const state = gameStateRef.current;

      if (state.status === 'PLAYING') {
        const moveInterval = getMoveInterval(state.movesPerSecond);

        if (timestamp - lastTickRef.current >= moveInterval) {
          const newState = tick(state);
          setGameState(newState);
          lastTickRef.current = timestamp;
        }
      }

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [setGameState]);

  const changeDirection = useCallback((direction: Direction) => {
    const state = gameStateRef.current;
    const newState = changePlayerDirection(state, direction);
    if (newState !== state) {
      setGameState(newState);
    }
  }, [setGameState]);

  return { changeDirection };
}
