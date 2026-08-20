'use client';

import { GameState } from '@/game/types';

interface OverlayProps {
  gameState: GameState;
  onStart: () => void;
  onPauseResume: () => void;
}

export function Overlay({ gameState, onStart, onPauseResume }: OverlayProps) {
  if (gameState.status === 'IDLE') {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="text-center slide-in">
          <div className="mb-6">
            <span className="text-5xl float-animation">🐍</span>
          </div>
          <h2 className="text-3xl text-white neon-text mb-4">SNAKE</h2>
          <button
            onClick={onStart}
            className="neon-button pulse-animation text-base px-8 py-4"
          >
            START GAME
          </button>
          <div className="mt-6 space-y-2 text-[0.6rem] text-white/50">
            <p className="text-white/70 font-bold">HOW TO PLAY</p>
            <p>🎮 Move the snake to eat the food</p>
            <p>🍎 Pink food = 10 points</p>
            <p>⭐ Gold food = 30 points (catch it fast!)</p>
            <p>⬆️⬇️⬅️➡️ Arrow keys or swipe to guide the snake</p>
            <p className="mt-2 text-neon-gold/60">⚠️ Don't bite yourself!</p>
          </div>
          {gameState.highScore > 0 && (
            <div className="mt-6 p-3 neon-border rounded-lg bg-black/30">
              <p className="text-[0.5rem] text-neon-cyan/70">HIGH SCORE</p>
              <p className="text-xl text-neon-cyan neon-text">{gameState.highScore}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (gameState.status === 'GAME_OVER') {
    const isNewHighScore = gameState.score === gameState.highScore && gameState.score > 0;

    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
        <div className="text-center slide-in shake-animation">
          <div className="mb-2">
            <span className="text-4xl">😵</span>
          </div>
          <h2 className="text-2xl text-red-500 neon-text mb-2">GAME OVER!</h2>
          <p className="text-[0.6rem] text-white/60 mb-4">Oh no! The snake bit itself!</p>
          
          <div className="mb-4 p-4 neon-border rounded-lg bg-black/30">
            <p className="text-[0.5rem] text-white/70 mb-1">YOUR SCORE</p>
            <p className="text-3xl text-white neon-text mb-2">{gameState.score}</p>
            <p className="text-[0.5rem] text-neon-blue/70">LEVEL {gameState.level}</p>
          </div>

          {isNewHighScore && (
            <div className="mb-4 p-3 border border-neon-gold rounded-lg bg-yellow-500/10">
              <p className="text-sm text-neon-gold neon-text pulse-animation">🏆 NEW HIGH SCORE! 🏆</p>
            </div>
          )}

          <div className="mb-4 p-3 neon-border rounded-lg bg-black/30">
            <p className="text-[0.5rem] text-neon-cyan/70">BEST SCORE EVER</p>
            <p className="text-xl text-neon-cyan neon-text">{gameState.highScore}</p>
          </div>

          <div className="mb-4 text-[0.6rem] text-white/50">
            <p>💡 Tip: Go slower and watch where the snake's tail is!</p>
            <p>🔄 Tap below to try again</p>
          </div>

          <button
            onClick={onStart}
            className="neon-button pulse-animation text-base px-8 py-4"
          >
            PLAY AGAIN
          </button>
        </div>
      </div>
    );
  }

  if (gameState.status === 'PAUSED') {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="text-center slide-in">
          <div className="mb-4">
            <span className="text-4xl">⏸</span>
          </div>
          <h2 className="text-2xl text-white neon-text mb-6">PAUSED</h2>
          
          <button
            onClick={onPauseResume}
            className="neon-button pulse-animation text-base px-8 py-4 mb-3"
          >
            RESUME
          </button>
          
          <p className="text-[0.5rem] text-white/40 mt-4">
            Press Space to resume
          </p>
        </div>
      </div>
    );
  }

  return null;
}
