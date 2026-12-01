interface ChordStep {
  bass: number;
  pad: number[];
  melody: Array<number | null>; // 8 eighth-notes per bar
}

// Nostalgic C major / A minor progression (~72 BPM, 8th note = 416ms)
const PROGRESSION: ChordStep[] = [
  {
    bass: 87.31, // F2
    pad: [174.61, 220.0, 261.63, 329.63], // Fmaj7
    melody: [523.25, 659.25, 587.33, 523.25, 440.0, 523.25, 659.25, null]
  },
  {
    bass: 98.0, // G2
    pad: [196.0, 246.94, 293.66, 329.63], // G6
    melody: [587.33, 659.25, 783.99, 659.25, 587.33, 493.88, 587.33, null]
  },
  {
    bass: 82.41, // E2
    pad: [164.81, 196.0, 246.94, 293.66], // Em7
    melody: [493.88, 587.33, 659.25, 783.99, 659.25, 587.33, 493.88, null]
  },
  {
    bass: 110.0, // A2
    pad: [220.0, 261.63, 329.63, 392.0], // Am7
    melody: [523.25, 659.25, 880.0, 783.99, 659.25, 523.25, 440.0, null]
  },
  {
    bass: 73.42, // D2
    pad: [146.83, 220.0, 261.63, 329.63], // Dm9
    melody: [440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, null]
  },
  {
    bass: 98.0, // G2
    pad: [196.0, 246.94, 293.66, 349.23], // G7
    melody: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 392.0]
  },
  {
    bass: 65.41, // C2
    pad: [130.81, 196.0, 246.94, 293.66], // Cmaj9
    melody: [329.63, 392.0, 493.88, 523.25, 659.25, 587.33, 523.25, null]
  },
  {
    bass: 65.41, // C2
    pad: [130.81, 196.0, 261.63, 329.63], // Cmaj7
    melody: [523.25, 392.0, 329.63, 392.0, 523.25, null, null, null]
  }
];

const EIGHTH_NOTE_MS = 415;

export class AmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private padOscs: OscillatorNode[] = [];
  private padGain: GainNode | null = null;
  private stepTimer: number | null = null;

  private active = false;
  private userMuted = false;
  private barIndex = 0;
  private stepIndex = 0;

  isEnabled(): boolean {
    return this.active;
  }

  isUserMuted(): boolean {
    return this.userMuted;
  }

  toggle(): boolean {
    if (this.active) {
      this.userMuted = true;
      this.stop();
    } else {
      this.userMuted = false;
      this.start();
    }
    return this.active;
  }

  tryAutoStart(): boolean {
    if (this.userMuted || this.active) return this.active;
    this.start();
    return this.active;
  }

  start(): void {
    if (this.active) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.32, now + 1.4);
    master.connect(this.ctx.destination);

    const dryBus = this.ctx.createGain();
    dryBus.gain.setValueAtTime(0.85, now);
    dryBus.connect(master);

    // Warm stereo-like feedback delay for cinematic reverb feel
    const delayL = this.ctx.createDelay(1.0);
    delayL.delayTime.setValueAtTime(0.36, now);
    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1600, now);
    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.38, now);
    const wetGain = this.ctx.createGain();
    wetGain.gain.setValueAtTime(0.45, now);

    const delaySend = this.ctx.createGain();
    delaySend.gain.setValueAtTime(1.0, now);

    delaySend.connect(delayL);
    delayL.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delayL);
    delayFilter.connect(wetGain);
    wetGain.connect(master);

    this.masterGain = master;
    this.dryBus = dryBus;
    this.delaySend = delaySend;
    this.active = true;
    this.barIndex = 0;
    this.stepIndex = 0;

    this.triggerChordPad(PROGRESSION[0]);
    this.scheduleNextNote();
  }

  private scheduleNextNote(): void {
    if (!this.active || !this.ctx) return;

    const chord = PROGRESSION[this.barIndex];
    if (this.stepIndex === 0) {
      this.triggerChordPad(chord);
      this.triggerBassNote(chord.bass);
    }

    const freq = chord.melody[this.stepIndex];
    if (freq !== null) {
      this.triggerPianoNote(freq, this.stepIndex === 0 ? 0.24 : 0.17);
    }

    this.stepIndex++;
    if (this.stepIndex >= chord.melody.length) {
      this.stepIndex = 0;
      this.barIndex = (this.barIndex + 1) % PROGRESSION.length;
    }

    this.stepTimer = window.setTimeout(() => {
      this.scheduleNextNote();
    }, EIGHTH_NOTE_MS);
  }

  private triggerPianoNote(freq: number, velocity: number): void {
    if (!this.ctx || !this.dryBus || !this.delaySend) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.14, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(620, now + 1.6);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.022);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(this.dryBus);
    env.connect(this.delaySend);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.2);
    osc2.stop(now + 2.2);
  }

  private triggerBassNote(freq: number): void {
    if (!this.ctx || !this.dryBus) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc.connect(env);
    env.connect(this.dryBus);
    osc.start(now);
    osc.stop(now + 3.3);
  }

  private triggerChordPad(chord: ChordStep): void {
    if (!this.ctx || !this.dryBus || !this.delaySend) return;
    const now = this.ctx.currentTime;

    // Fade out previous chord pad smoothly
    if (this.padGain && this.padOscs.length > 0) {
      const oldGain = this.padGain;
      const oldOscs = this.padOscs;
      oldGain.gain.cancelScheduledValues(now);
      oldGain.gain.setValueAtTime(Math.max(oldGain.gain.value, 0.0001), now);
      oldGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      window.setTimeout(() => {
        for (const o of oldOscs) {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // Ignore
          }
        }
        oldGain.disconnect();
      }, 950);
    }

    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(680, now);

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.11, now + 1.1);

    padFilter.connect(padGain);
    padGain.connect(this.dryBus);
    padGain.connect(this.delaySend);

    const newOscs = chord.pad.map((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 1.5) * 4, now);
      const voiceGain = this.ctx!.createGain();
      voiceGain.gain.setValueAtTime(1 / chord.pad.length, now);
      osc.connect(voiceGain);
      voiceGain.connect(padFilter);
      osc.start(now);
      return osc;
    });

    this.padGain = padGain;
    this.padOscs = newOscs;
  }

  stop(): void {
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (!this.active || !this.ctx || !this.masterGain) {
      this.active = false;
      return;
    }

    const now = this.ctx.currentTime;
    const master = this.masterGain;
    const oldOscs = this.padOscs;
    const oldPadGain = this.padGain;

    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    window.setTimeout(() => {
      for (const osc of oldOscs) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore
        }
      }
      oldPadGain?.disconnect();
      master.disconnect();
    }, 650);

    this.padOscs = [];
    this.padGain = null;
    this.masterGain = null;
    this.dryBus = null;
    this.delaySend = null;
    this.active = false;
  }
}
