'use client';

import { GameState } from '@/game/types';

interface HUDProps {
  gameState: GameState;
  onToggleMute: () => void;
  isMuted: boolean;
}

export function HUD({ gameState, onToggleMute, isMuted }: HUDProps) {
  return (
    <div className="w-full flex items-center justify-between px-4 py-3 neon-border rounded-lg bg-black/30 backdrop-blur-sm">
      <div className="flex flex-col items-start gap-1">
        <span className="text-[0.5rem] text-neon-green/70 tracking-wider">SCORE</span>
        <span className="text-xl text-neon-green neon-text font-bold">{gameState.score}</span>
      </div>

      <div className="flex flex-col items-center">
        <h1 className="text-lg md:text-xl text-white neon-text tracking-widest">SNAKE</h1>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[0.5rem] text-neon-blue/70">LVL {gameState.level}</span>
          <button
            onClick={onToggleMute}
            className="text-[0.5rem] text-white/50 hover:text-white/80 transition-colors px-2 py-1 rounded"
            aria-label={isMuted ? 'Enable sound' : 'Mute sound'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-end gap-1">
        <span className="text-[0.5rem] text-neon-cyan/70 tracking-wider">HIGH</span>
        <span className="text-xl text-neon-cyan neon-text font-bold">{gameState.highScore}</span>
      </div>
    </div>
  );
}
