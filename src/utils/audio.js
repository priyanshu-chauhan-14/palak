// Romantic Music Manager
// Plays the embedded song (music/music.mp4) with a Web Audio music-box fallback.

const DEFAULT_TRACK_SRC = 'music/music.mp4';

class RomanticAudioPlayer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.audio = null;
    this.useSynthFallback = false;
    this.listeners = new Set();
  }

  initAudio() {
    if (!this.audio && typeof window !== 'undefined') {
      const audio = new Audio(DEFAULT_TRACK_SRC);
      audio.loop = true;
      audio.preload = 'auto';
      audio.addEventListener('error', () => {
        this.useSynthFallback = true;
      });
      this.audio = audio;
    }
  }

  initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(fn => fn({ isPlaying: this.isPlaying }));
  }

  playNote(freq, startTime, duration = 1.2) {
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.2, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  startSynthMelody() {
    this.initCtx();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isPlaying = true;
    this.notify();

    const melody = [
      { note: 523.25, d: 0.5 }, { note: 659.25, d: 0.5 }, { note: 783.99, d: 0.5 }, { note: 1046.50, d: 0.5 },
      { note: 392.00, d: 0.5 }, { note: 493.88, d: 0.5 }, { note: 587.33, d: 0.5 }, { note: 783.99, d: 0.5 },
      { note: 440.00, d: 0.5 }, { note: 523.25, d: 0.5 }, { note: 659.25, d: 0.5 }, { note: 880.00, d: 0.5 },
      { note: 329.63, d: 0.5 }, { note: 392.00, d: 0.5 }, { note: 493.88, d: 0.5 }, { note: 659.25, d: 0.5 },
      { note: 349.23, d: 0.5 }, { note: 440.00, d: 0.5 }, { note: 523.25, d: 0.5 }, { note: 698.46, d: 0.5 },
      { note: 261.63, d: 0.5 }, { note: 329.63, d: 0.5 }, { note: 392.00, d: 0.5 }, { note: 523.25, d: 0.5 },
      { note: 349.23, d: 0.5 }, { note: 440.00, d: 0.5 }, { note: 523.25, d: 0.5 }, { note: 659.25, d: 0.5 },
      { note: 392.00, d: 0.5 }, { note: 493.88, d: 0.5 }, { note: 587.33, d: 0.5 }, { note: 783.99, d: 0.5 },
    ];

    let noteIdx = 0;
    const stepDurationMs = 450;

    const loop = () => {
      if (!this.isPlaying || !this.useSynthFallback) return;

      const current = melody[noteIdx];
      const now = this.ctx.currentTime;
      this.playNote(current.note, now, current.d * 1.8);

      if (noteIdx % 4 === 0) {
        this.playNote(current.note / 2, now, 2.2);
      }

      noteIdx = (noteIdx + 1) % melody.length;
      this.timer = setTimeout(loop, stepDurationMs);
    };

    loop();
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.audio) {
      this.audio.pause();
    }
    this.notify();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return;
    }

    this.initAudio();
    if (this.audio && !this.useSynthFallback) {
      this.audio.play().then(() => {
        this.isPlaying = true;
        this.notify();
      }).catch((err) => {
        console.warn('Audio playback error, falling back to synth melody', err);
        this.useSynthFallback = true;
        this.startSynthMelody();
      });
    } else {
      this.useSynthFallback = true;
      this.startSynthMelody();
    }
  }
}

export const romanticPlayer = new RomanticAudioPlayer();
