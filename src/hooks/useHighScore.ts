'use client';

import { useState, useCallback } from 'react';

const HIGH_SCORE_KEY = 'snake-game-high-score';

function getStoredHighScore(): number {
  try {
    if (typeof localStorage === 'undefined') {
      return 0;
    }
    const stored = localStorage.getItem(HIGH_SCORE_KEY);
    return stored ? parseInt(stored, 10) || 0 : 0;
  } catch (e) {
    console.warn('Failed to access localStorage:', e);
    return 0;
  }
}

export function useHighScore() {
  const [highScore, setHighScore] = useState<number>(getStoredHighScore);

  const updateHighScore = useCallback((score: number) => {
    if (score > highScore) {
      const newHighScore = score;
      setHighScore(newHighScore);
      try {
        localStorage.setItem(HIGH_SCORE_KEY, newHighScore.toString());
      } catch (e) {
        console.warn('Failed to save to localStorage:', e);
      }
    }
  }, [highScore]);

  return { highScore, setHighScore: updateHighScore };
}
