'use client';

import { useRef, useCallback, useEffect } from 'react';
import { Direction } from '@/game/types';

interface UseSwipeProps {
  onSwipe: (direction: Direction) => void;
  threshold?: number;
}

export function useSwipe({ onSwipe, threshold = 30 }: UseSwipeProps) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    const touch = e.touches[0];
    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }, []);

  const handleTouchEnd = useCallback((e: TouchEvent) => {
    if (!touchStart.current) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;

    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (Math.max(absX, absY) < threshold) {
      return;
    }

    if (absX > absY) {
      if (deltaX > 0) {
        onSwipe('RIGHT');
      } else {
        onSwipe('LEFT');
      }
    } else {
      if (deltaY > 0) {
        onSwipe('DOWN');
      } else {
        onSwipe('UP');
      }
    }

    touchStart.current = null;
  }, [onSwipe, threshold]);

  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchEnd]);

  return { handleTouchStart, handleTouchEnd };
}
