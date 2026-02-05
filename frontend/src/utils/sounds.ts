// Sound effects system for Kiddo Typer
// Uses Web Audio API for instant, lag-free sounds

class SoundManager {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  // Play a beep/tone at a specific frequency
  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3) {
    if (!this.enabled) return;
    
    const ctx = this.getContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }

  // Correct keypress - cheerful "ding"
  playCorrectKey() {
    this.playTone(880, 0.1, 'sine', 0.2); // A5
  }

  // Wrong keypress - soft "bonk"
  playWrongKey() {
    this.playTone(200, 0.15, 'triangle', 0.15);
  }

  // Word complete - rising chime
  playWordComplete() {
    this.playTone(523, 0.1, 'sine', 0.25); // C5
    setTimeout(() => this.playTone(659, 0.1, 'sine', 0.25), 80); // E5
    setTimeout(() => this.playTone(784, 0.15, 'sine', 0.25), 160); // G5
  }

  // Level complete - victory fanfare
  playLevelComplete() {
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.2, 'sine', 0.3), i * 120);
    });
  }

  // XP gain - coin-like sound
  playXPGain() {
    this.playTone(1200, 0.08, 'square', 0.1);
    setTimeout(() => this.playTone(1400, 0.08, 'square', 0.1), 60);
  }

  // Combo streak milestone
  playCombo(streak: number) {
    const baseFreq = 400 + (streak * 50);
    this.playTone(Math.min(baseFreq, 1000), 0.1, 'sine', 0.2);
  }

  // Evolution/level-up
  playEvolution() {
    const notes = [392, 523, 659, 784, 1047, 1319]; // G4 to E6
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.25, 'sine', 0.3), i * 100);
    });
  }
}

export const soundManager = new SoundManager();
