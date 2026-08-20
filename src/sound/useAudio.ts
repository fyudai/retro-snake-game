'use client';

import { useCallback, useEffect } from 'react';

class AudioEngine {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  playTone(frequency: number, duration: number, type: OscillatorType = 'square', volume: number = 0.1) {
    if (!this.enabled || !this.ctx) return;

    const oscillator = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, this.ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    oscillator.start(this.ctx.currentTime);
    oscillator.stop(this.ctx.currentTime + duration);
  }

  playFoodCollect(isBonus: boolean = false) {
    this.init();
    if (isBonus) {
      this.playTone(880, 0.08, 'square', 0.12);
      setTimeout(() => this.playTone(1100, 0.12, 'square', 0.12), 50);
    } else {
      this.playTone(660, 0.06, 'square', 0.1);
      setTimeout(() => this.playTone(880, 0.08, 'square', 0.1), 40);
    }
  }

  playGameOver() {
    this.init();
    this.playTone(440, 0.15, 'sawtooth', 0.12);
    setTimeout(() => this.playTone(330, 0.15, 'sawtooth', 0.12), 150);
    setTimeout(() => this.playTone(220, 0.3, 'sawtooth', 0.12), 300);
  }

  playMove() {
    this.init();
    this.playTone(200, 0.02, 'sine', 0.03);
  }

  playLevelUp() {
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.12, 'square', 0.1), i * 80);
    });
  }
}

let audioEngine: AudioEngine | null = null;

export function useAudio() {
  useEffect(() => {
    if (!audioEngine) {
      audioEngine = new AudioEngine();
    }
  }, []);

  const playFoodCollect = useCallback((isBonus: boolean = false) => {
    audioEngine?.playFoodCollect(isBonus);
  }, []);

  const playGameOver = useCallback(() => {
    audioEngine?.playGameOver();
  }, []);

  const playMove = useCallback(() => {
    audioEngine?.playMove();
  }, []);

  const playLevelUp = useCallback(() => {
    audioEngine?.playLevelUp();
  }, []);

  const toggleMute = useCallback(() => {
    if (!audioEngine) {
      audioEngine = new AudioEngine();
    }
    const isEnabled = !audioEngine.enabled;
    audioEngine.setEnabled(isEnabled);
    return isEnabled;
  }, []);

  const initAudio = useCallback(() => {
    if (!audioEngine) {
      audioEngine = new AudioEngine();
    }
    audioEngine.init();
  }, []);

  return {
    playFoodCollect,
    playGameOver,
    playMove,
    playLevelUp,
    toggleMute,
    initAudio,
  };
}
