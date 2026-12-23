import type { ConcertPiece, DrumHit, InstrumentId } from '../data/bandstandData';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Pure client-side Web Audio API synthesizer for The Beetle Bandstand.
 * Zero external audio assets, zero network calls, zero cost.
 */
class BandstandAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private nextNoteTime = 0;
  private currentStep = 0;
  private isPlaying = false;
  private bpm = 112;
  private volume = 0.65;
  private piece: ConcertPiece | null = null;
  private enabledVoices: Set<InstrumentId> = new Set([
    'brass',
    'fiddle',
    'chime',
    'drum',
    'reed',
    'flute',
  ]);
  private onStepCallback: ((step: number, activeVoices: InstrumentId[]) => void) | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const bufferSize = ctx.sampleRate * 0.25;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
    }
  }

  public setBpm(bpm: number) {
    this.bpm = Math.max(70, Math.min(150, bpm));
  }

  public setPiece(piece: ConcertPiece) {
    this.piece = piece;
    this.currentStep = 0;
  }

  public setEnabledVoices(voices: Set<InstrumentId>) {
    this.enabledVoices = new Set(voices);
  }

  public setOnStep(cb: (step: number, activeVoices: InstrumentId[]) => void) {
    this.onStepCallback = cb;
  }

  public start(piece: ConcertPiece, bpm: number, voices: Set<InstrumentId>, volume: number) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.piece = piece;
    this.bpm = bpm;
    this.enabledVoices = new Set(voices);
    this.setVolume(volume);
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = ctx.currentTime + 0.04;
    this.timerId = window.setInterval(() => this.scheduler(), 25);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  /**
   * Gentle chime triggered when the user taps the matte #0080FF Bug Ball
   * or clicks a musician to preview their voice.
   */
  public playBugBallChime() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    oscOver.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, now); // C5
    oscOver.frequency.setValueAtTime(1046.5, now); // C6 subtle overtone
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.06, now);
    osc.connect(gain);
    oscOver.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + 0.45);
    oscOver.stop(now + 0.45);
  }

  public previewInstrument(id: InstrumentId) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    if (id === 'brass') this.playBrass(48, now, 0.28);
    if (id === 'fiddle') this.playFiddle(67, now, 0.26);
    if (id === 'chime') this.playChime(76, now);
    if (id === 'drum') this.playDrum('K', now);
    if (id === 'reed') this.playReed(64, now, 0.24);
    if (id === 'flute') this.playFlute(79, now, 0.24);
  }

  private scheduler() {
    if (!this.ctx || !this.isPlaying || !this.piece) return;
    const scheduleAheadTime = 0.1;
    while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadTime) {
      this.scheduleStep(this.currentStep, this.nextNoteTime);
      // Eighth-note step duration: 60 / bpm / 2
      const secondsPerStep = 60.0 / this.bpm / 2;
      this.nextNoteTime += secondsPerStep;
      this.currentStep = (this.currentStep + 1) % this.piece.totalSteps;
    }
  }

  private scheduleStep(step: number, time: number) {
    if (!this.piece || !this.ctx || !this.masterGain) return;
    const p = this.piece.patterns;
    const stepDur = 60.0 / this.bpm / 2;
    const activeVoices: InstrumentId[] = [];

    const brassNote = p.brass[step];
    if (brassNote !== null && this.enabledVoices.has('brass')) {
      this.playBrass(brassNote, time, stepDur * 1.4);
      activeVoices.push('brass');
    }

    const fiddleNote = p.fiddle[step];
    if (fiddleNote !== null && this.enabledVoices.has('fiddle')) {
      this.playFiddle(fiddleNote, time, stepDur * 1.25);
      activeVoices.push('fiddle');
    }

    const chimeNote = p.chime[step];
    if (chimeNote !== null && this.enabledVoices.has('chime')) {
      this.playChime(chimeNote, time);
      activeVoices.push('chime');
    }

    const drumHit = p.drum[step];
    if (drumHit !== null && this.enabledVoices.has('drum')) {
      this.playDrum(drumHit, time);
      activeVoices.push('drum');
    }

    const reedNote = p.reed[step];
    if (reedNote !== null && this.enabledVoices.has('reed')) {
      this.playReed(reedNote, time, stepDur * 1.1);
      activeVoices.push('reed');
    }

    const fluteNote = p.flute[step];
    if (fluteNote !== null && this.enabledVoices.has('flute')) {
      this.playFlute(fluteNote, time, stepDur * 0.95);
      activeVoices.push('flute');
    }

    if (this.onStepCallback) {
      const delayMs = Math.max(0, (time - this.ctx.currentTime) * 1000);
      const cb = this.onStepCallback;
      window.setTimeout(() => {
        if (this.isPlaying) {
          cb(step, activeVoices);
        }
      }, delayMs);
    }
  }

  private playBrass(midi: number, time: number, dur: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(360, time);
    filter.frequency.exponentialRampToValueAtTime(190, time + dur);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(0.26, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  private playFiddle(midi: number, time: number, dur: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1250, time);
    filter.Q.setValueAtTime(1.4, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.14, time + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  private playChime(midi: number, time: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(0.13, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + 0.36);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.38);
  }

  private playReed(midi: number, time: number, dur: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(980, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.16, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  private playFlute(midi: number, time: number, dur: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.1, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  private playDrum(hit: DrumHit, time: number) {
    if (!this.ctx || !this.masterGain) return;
    if (hit === 'K') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, time);
      osc.frequency.exponentialRampToValueAtTime(52, time + 0.11);
      gain.gain.setValueAtTime(0.28, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.15);
    } else if (hit === 'B') {
      // Soft wooden block
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(720, time);
      osc.frequency.exponentialRampToValueAtTime(520, time + 0.045);
      gain.gain.setValueAtTime(0.14, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.06);
    } else if (this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      filter.type = hit === 'S' ? 'bandpass' : 'highpass';
      filter.frequency.setValueAtTime(hit === 'S' ? 1850 : 6200, time);
      const peak = hit === 'S' ? 0.14 : 0.05;
      const decay = hit === 'S' ? 0.095 : 0.035;
      gain.gain.setValueAtTime(peak, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + decay);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(time);
      src.stop(time + decay + 0.01);
    }
  }
}

export const bandstandAudio = new BandstandAudioEngine();
