'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { GameState, Direction } from '@/game/types';
import { createInitialState, startGame, pauseGame, gameOver as gameOverFn } from '@/game/engine';
import { useHighScore } from '@/hooks/useHighScore';
import { useGameLoop } from '@/hooks/useGameLoop';
import { useSwipe } from '@/hooks/useSwipe';
import { useAudio } from '@/sound/useAudio';
import { GameBoard } from '@/components/GameBoard';
import { HUD } from '@/components/HUD';
import { Controls } from '@/components/Controls';
import { Overlay } from '@/components/Overlay';

export default function Home() {
  const { highScore: storedHighScore, setHighScore: updateHighScore } = useHighScore();
  const [gameState, setGameState] = useState<GameState>(() =>
    createInitialState(storedHighScore)
  );
  const [isMuted, setIsMuted] = useState(false);
  
  const lastScoreRef = useRef(gameState.score);
  const lastLevelRef = useRef(gameState.level);
  const gameStatusRef = useRef(gameState.status);

  useEffect(() => {
    gameStatusRef.current = gameState.status;
  }, [gameState.status]);

  const { playFoodCollect, playGameOver, playMove, playLevelUp, initAudio } = useAudio();

  const { changeDirection } = useGameLoop({
    gameState,
    setGameState,
  });

  useSwipe({
    onSwipe: changeDirection,
    threshold: 30,
  });

  const handleDirection = useCallback((direction: Direction) => {
    initAudio();
    changeDirection(direction);
    if (gameStatusRef.current === 'PLAYING') {
      playMove();
    }
  }, [changeDirection, playMove, initAudio]);

  const handleStart = useCallback(() => {
    initAudio();
    const newState = startGame(createInitialState(storedHighScore));
    setGameState(newState);
  }, [storedHighScore, initAudio]);

  const handlePauseResume = useCallback(() => {
    const newState = pauseGame(gameState);
    setGameState(newState);
  }, [gameState]);

  const handleGameOver = useCallback(() => {
    const newState = gameOverFn(gameState);
    setGameState(newState);
    updateHighScore(newState.score);
    if (!isMuted) {
      playGameOver();
    }
  }, [gameState, updateHighScore, playGameOver, isMuted]);

  useEffect(() => {
    if (gameState.status === 'GAME_OVER' && lastScoreRef.current !== gameState.score) {
      handleGameOver();
    }
  }, [gameState.status, gameState.score, handleGameOver]);

  useEffect(() => {
    if (gameState.status === 'PLAYING') {
      if (gameState.score !== lastScoreRef.current) {
        lastScoreRef.current = gameState.score;
        const newLevel = Math.floor(gameState.score / 50) + 1;
        if (newLevel > lastLevelRef.current && !isMuted) {
          playLevelUp();
        }
        lastLevelRef.current = newLevel;
        if (!isMuted) {
          playFoodCollect(gameState.foods.some(f => f.type === 'bonus'));
        }
      }
    }
  }, [gameState.score, gameState.status, gameState.foods, isMuted, playFoodCollect, playLevelUp]);

  const toggleMuteHandler = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      
      if (gameState.status === 'IDLE' && (key === 'enter' || key === ' ')) {
        handleStart();
        return;
      }

      if ((key === ' ' || key === 'escape') && (gameState.status === 'PLAYING' || gameState.status === 'PAUSED')) {
        handlePauseResume();
        e.preventDefault();
        return;
      }

      if (gameState.status !== 'PLAYING') return;

      let direction: Direction | null = null;

      switch (key) {
        case 'arrowup':
        case 'w':
          direction = 'UP';
          break;
        case 'arrowdown':
        case 's':
          direction = 'DOWN';
          break;
        case 'arrowleft':
        case 'a':
          direction = 'LEFT';
          break;
        case 'arrowright':
        case 'd':
          direction = 'RIGHT';
          break;
      }

      if (direction) {
        handleDirection(direction);
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.status, handleStart, handlePauseResume, handleDirection]);

  return (
    <div className="game-container">
      <div className="w-full max-w-[500px] flex flex-col items-center gap-4 z-10">
        <HUD 
          gameState={gameState} 
          onToggleMute={toggleMuteHandler}
          isMuted={isMuted}
        />

        <div className="relative w-full aspect-square max-h-[60vh] neon-border rounded-lg overflow-hidden bg-black/40 backdrop-blur-sm">
          <GameBoard gameState={gameState} />
          <Overlay
            gameState={gameState}
            onStart={handleStart}
            onPauseResume={handlePauseResume}
          />
        </div>

        <Controls onDirection={handleDirection} />
      </div>
    </div>
  );
}
