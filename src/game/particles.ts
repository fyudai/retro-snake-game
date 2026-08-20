import { Position, Particle } from './types';
import { COLORS } from './constants';

export function createExplosion(position: Position, count: number = 12): Particle[] {
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const speed = 1 + Math.random() * 3;
    const color = COLORS.particles[Math.floor(Math.random() * COLORS.particles.length)];

    particles.push({
      x: position.x,
      y: position.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      maxLife: 1,
      color,
      size: 2 + Math.random() * 3,
    });
  }

  return particles;
}

export function updateParticles(particles: Particle[]): Particle[] {
  const updated: Particle[] = [];

  for (const particle of particles) {
    const newParticle: Particle = {
      ...particle,
      x: particle.x + particle.vx,
      y: particle.y + particle.vy,
      vx: particle.vx * 0.98,
      vy: particle.vy * 0.98,
      life: particle.life - 0.02,
    };

    if (newParticle.life > 0) {
      updated.push(newParticle);
    }
  }

  return updated;
}
