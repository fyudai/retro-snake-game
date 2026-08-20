'use client';

import React, { useRef, useEffect, useState } from 'react';
import { GameState, Particle } from '@/game/types';
import { COLORS, GRID_SIZE } from '@/game/constants';

interface GameBoardProps {
  gameState: GameState;
  canvasRef?: React.RefObject<HTMLCanvasElement | null>;
}

function drawGrid(ctx: CanvasRenderingContext2D, cellSize: number, _time: number) {
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 1;

  for (let i = 0; i <= GRID_SIZE; i++) {
    const x = i * cellSize;
    const y = i * cellSize;

    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, GRID_SIZE * cellSize);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(GRID_SIZE * cellSize, y);
    ctx.stroke();
  }
}

function drawSnake(ctx: CanvasRenderingContext2D, snake: GameState['snake'], cellSize: number, _time: number) {
  const body = snake.body;
  if (body.length === 0) return;

  for (let i = body.length - 1; i >= 0; i--) {
    const segment = body[i];
    const x = segment.x * cellSize;
    const y = segment.y * cellSize;
    const padding = 1;

    const t = i / Math.max(body.length - 1, 1);
    const r = parseInt(COLORS.snakeHead.slice(1, 3), 16);
    const g = parseInt(COLORS.snakeHead.slice(3, 5), 16);
    const b = parseInt(COLORS.snakeHead.slice(5, 7), 16);
    const tailR = parseInt(COLORS.snakeTail.slice(1, 3), 16);
    const tailG = parseInt(COLORS.snakeTail.slice(3, 5), 16);
    const tailB = parseInt(COLORS.snakeTail.slice(5, 7), 16);

    const currentR = Math.round(r + (tailR - r) * t);
    const currentG = Math.round(g + (tailG - g) * t);
    const currentB = Math.round(b + (tailB - b) * t);

    ctx.fillStyle = `rgb(${currentR}, ${currentG}, ${currentB})`;

    if (i === 0) {
      ctx.shadowColor = COLORS.snakeHead;
      ctx.shadowBlur = 15;
    } else {
      ctx.shadowColor = `rgb(${currentR}, ${currentG}, ${currentB})`;
      ctx.shadowBlur = 8;
    }

    const radius = cellSize * 0.3;
    const sx = x + padding;
    const sy = y + padding;
    const sw = cellSize - padding * 2;
    const sh = cellSize - padding * 2;

    ctx.beginPath();
    ctx.moveTo(sx + radius, sy);
    ctx.lineTo(sx + sw - radius, sy);
    ctx.quadraticCurveTo(sx + sw, sy, sx + sw, sy + radius);
    ctx.lineTo(sx + sw, sy + sh - radius);
    ctx.quadraticCurveTo(sx + sw, sy + sh, sx + sw - radius, sy + sh);
    ctx.lineTo(sx + radius, sy + sh);
    ctx.quadraticCurveTo(sx, sy + sh, sx, sy + sh - radius);
    ctx.lineTo(sx, sy + radius);
    ctx.quadraticCurveTo(sx, sy, sx + radius, sy);
    ctx.closePath();
    ctx.fill();

    if (i === 0) {
      ctx.shadowBlur = 0;

      const eyeSize = cellSize * 0.15;

      ctx.fillStyle = '#0f0c29';

      let eye1X: number, eye1Y: number, eye2X: number, eye2Y: number;

      switch (snake.direction) {
        case 'RIGHT':
          eye1X = x + cellSize * 0.7;
          eye1Y = y + cellSize * 0.3;
          eye2X = x + cellSize * 0.7;
          eye2Y = y + cellSize * 0.7;
          break;
        case 'LEFT':
          eye1X = x + cellSize * 0.3;
          eye1Y = y + cellSize * 0.3;
          eye2X = x + cellSize * 0.3;
          eye2Y = y + cellSize * 0.7;
          break;
        case 'UP':
          eye1X = x + cellSize * 0.3;
          eye1Y = y + cellSize * 0.3;
          eye2X = x + cellSize * 0.7;
          eye2Y = y + cellSize * 0.3;
          break;
        case 'DOWN':
          eye1X = x + cellSize * 0.3;
          eye1Y = y + cellSize * 0.7;
          eye2X = x + cellSize * 0.7;
          eye2Y = y + cellSize * 0.7;
          break;
      }

      ctx.beginPath();
      ctx.arc(eye1X, eye1Y, eyeSize, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(eye2X, eye2Y, eyeSize, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.shadowBlur = 0;
}

function drawFood(ctx: CanvasRenderingContext2D, food: GameState['foods'][0], cellSize: number, time: number) {
  const x = food.position.x * cellSize + cellSize / 2;
  const y = food.position.y * cellSize + cellSize / 2;
  const baseRadius = cellSize * 0.4;

  let color: string;
  let glowColor: string;

  if (food.type === 'bonus') {
    color = COLORS.bonusFood;
    glowColor = COLORS.bonusFood;

    const age = time - food.spawnTime;
    const remaining = Math.max(0, food.lifetime - age);
    const pulse = Math.sin((remaining / food.lifetime) * Math.PI * 2) * 0.3 + 0.7;

    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 15 * pulse;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, baseRadius * (0.8 + 0.2 * pulse), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    ctx.arc(x - baseRadius * 0.2, y - baseRadius * 0.2, baseRadius * 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    color = COLORS.normalFood;
    glowColor = COLORS.normalFood;

    const pulse = Math.sin(time * 0.003) * 0.15 + 0.85;

    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 12 * pulse;

    const gradient = ctx.createRadialGradient(x, y, 0, x, y, baseRadius * pulse);
    gradient.addColorStop(0, '#ff6b9d');
    gradient.addColorStop(0.5, color);
    gradient.addColorStop(1, 'rgba(255, 0, 110, 0.3)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, baseRadius * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.beginPath();
    ctx.arc(x - baseRadius * 0.15, y - baseRadius * 0.15, baseRadius * 0.15, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0;
}

function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[], cellSize: number) {
  for (const particle of particles) {
    const alpha = particle.life / particle.maxLife;
    const x = particle.x * cellSize + cellSize / 2;
    const y = particle.y * cellSize + cellSize / 2;

    ctx.globalAlpha = alpha;
    ctx.fillStyle = particle.color;
    ctx.shadowColor = particle.color;
    ctx.shadowBlur = 6;

    ctx.beginPath();
    ctx.arc(x, y, particle.size * alpha, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

function drawCenterText(ctx: CanvasRenderingContext2D, text: string, subtext: string, canvasWidth: number, canvasHeight: number) {
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.font = `bold ${canvasWidth * 0.06}px var(--font-retro, "Press Start 2P")`;
  ctx.shadowColor = '#00ff87';
  ctx.shadowBlur = 10;
  ctx.fillText(text, canvasWidth / 2, canvasHeight / 2 - canvasWidth * 0.05);

  ctx.shadowBlur = 0;
  ctx.font = `${canvasWidth * 0.025}px var(--font-retro, "Press Start 2P")`;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.fillText(subtext, canvasWidth / 2, canvasHeight / 2 + canvasWidth * 0.04);
}

export function GameBoard({ gameState }: GameBoardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasSize, setCanvasSize] = useState(400);

  useEffect(() => {
    const handleResize = () => {
      const maxWidth = Math.min(window.innerWidth * 0.9, 480);
      const maxHeight = window.innerHeight * 0.55;
      const size = Math.floor(Math.min(maxWidth, maxHeight));
      setCanvasSize(size);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvasSize * dpr;
    canvas.height = canvasSize * dpr;
    ctx.scale(dpr, dpr);

    const cellSize = canvasSize / GRID_SIZE;

    ctx.fillStyle = 'rgba(15, 12, 41, 0.95)';
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    drawGrid(ctx, cellSize, performance.now());

    if (gameState.status === 'PLAYING' || gameState.status === 'PAUSED' || gameState.status === 'GAME_OVER') {
      for (const food of gameState.foods) {
        drawFood(ctx, food, cellSize, performance.now());
      }

      drawSnake(ctx, gameState.snake, cellSize, performance.now());

      drawParticles(ctx, gameState.particles, cellSize);
    }

    if (gameState.status === 'IDLE') {
      drawCenterText(ctx, '🐍 SNAKE', 'Tap to Start', canvasSize, canvasSize);
    } else if (gameState.status === 'GAME_OVER') {
      drawCenterText(ctx, 'GAME OVER', `Score: ${gameState.score}`, canvasSize, canvasSize);
    } else if (gameState.status === 'PAUSED') {
      drawCenterText(ctx, '⏸ PAUSED', 'Tap to Resume', canvasSize, canvasSize);
    }
  }, [gameState, canvasSize]);

  return (
    <canvas
      ref={canvasRef}
      className="rounded-lg"
      style={{ width: canvasSize, height: canvasSize }}
    />
  );
}
