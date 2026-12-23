import { MovementPattern, SectionId, midiToFrequency } from '../data/orchestraData';

export type MuteState = Record<SectionId, boolean>;

export interface SchedulerSnapshot {
  step: number;
  bar: number;
  activeSections: SectionId[];
}

/**
 * Browser-native Web Audio synthesizer & lookahead scheduler for BUGAPP-004.
 * Runs 100% locally in the browser with zero external audio assets or API calls.
 */
class OrchestraEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private isPlaying = false;
  private timerId: number | null = null;
  private currentStep = 0;
  private nextNoteTime = 0;
  private totalStepsPlayed = 0;

  private bpm = 98;
  private steps = 16;
  private beatsPerBar = 4;
  private volume = 0.72;
  private mutes: MuteState = {
    strings: false,
    woodwinds: false,
    brass: false,
    percussion: false,
  };
  private pattern: MovementPattern = {
    strings: [],
    woodwinds: [],
    brass: [],
    percussion: [],
  };

  private onStepCallback: ((snapshot: SchedulerSnapshot) => void) | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.01, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.18, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume * 0.55, this.ctx.currentTime);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.78;

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Build short white noise buffer for woodblock clicks & flute breath
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.25);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setOnStep(cb: (snapshot: SchedulerSnapshot) => void) {
    this.onStepCallback = cb;
  }

  public setPattern(pattern: MovementPattern, steps: number, beatsPerBar: number) {
    this.pattern = pattern;
    this.steps = steps;
    this.beatsPerBar = beatsPerBar;
    if (this.currentStep >= steps) {
      this.currentStep = 0;
    }
  }

  public setBpm(bpm: number) {
    this.bpm = Math.max(60, Math.min(180, bpm));
  }

  public setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.55, this.ctx.currentTime, 0.03);
    }
  }

  public setMutes(mutes: MuteState) {
    this.mutes = { ...mutes };
  }

  public start() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.nextNoteTime = ctx.currentTime + 0.04;
    this.timerId = window.setInterval(() => this.scheduler(), 25);
  }

  public pause() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public stop() {
    this.pause();
    this.currentStep = 0;
    this.totalStepsPlayed = 0;
    if (this.onStepCallback) {
      this.onStepCallback({ step: -1, bar: 1, activeSections: [] });
    }
  }

  public getWaveformSamples(targetCount = 72): number[] {
    if (!this.analyser || !this.isPlaying) {
      return Array.from({ length: targetCount }, () => 0);
    }
    const buf = new Uint8Array(this.analyser.fftSize);
    this.analyser.getByteTimeDomainData(buf);
    const out: number[] = [];
    const stride = buf.length / targetCount;
    for (let i = 0; i < targetCount; i++) {
      const sample = buf[Math.floor(i * stride)] ?? 128;
      out.push((sample - 128) / 128);
    }
    return out;
  }

  private scheduler() {
    if (!this.ctx || !this.isPlaying) return;
    const lookahead = 0.1; // seconds
    while (this.nextNoteTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.currentStep, this.nextNoteTime);
      const stepDuration = 60.0 / this.bpm / 2; // eighth-note feel for 4/4, quarter for 3/4
      this.nextNoteTime += this.beatsPerBar === 3 ? 60.0 / this.bpm : stepDuration;
      this.currentStep = (this.currentStep + 1) % this.steps;
      this.totalStepsPlayed += 1;
    }
  }

  private scheduleStep(step: number, time: number) {
    const activeSections: SectionId[] = [];
    const stepDur = this.beatsPerBar === 3 ? 60.0 / this.bpm : 60.0 / this.bpm / 2;

    const strNote = this.pattern.strings[step];
    if (strNote !== null && strNote !== undefined && !this.mutes.strings) {
      this.playStrings(midiToFrequency(strNote), time, stepDur * 1.45, 0.34);
      activeSections.push('strings');
    }

    const wwNote = this.pattern.woodwinds[step];
    if (wwNote !== null && wwNote !== undefined && !this.mutes.woodwinds) {
      this.playWoodwind(midiToFrequency(wwNote), time, stepDur * 1.2, 0.28);
      activeSections.push('woodwinds');
    }

    const brNote = this.pattern.brass[step];
    if (brNote !== null && brNote !== undefined && !this.mutes.brass) {
      this.playBrass(midiToFrequency(brNote), time, stepDur * 1.75, 0.36);
      activeSections.push('brass');
    }

    const pcHit = this.pattern.percussion[step];
    if (pcHit && !this.mutes.percussion) {
      if (pcHit === 'timpani') {
        this.playTimpani(time, this.beatsPerBar === 3 ? 92 : 98, 0.42);
      } else if (pcHit === 'chime') {
        this.playChime(time, step % 2 === 0 ? 1567.98 : 1318.51, 0.22);
      } else {
        this.playWoodblock(time, 0.22);
      }
      activeSections.push('percussion');
    }

    const bar = (Math.floor((this.totalStepsPlayed) / (this.beatsPerBar === 3 ? 3 : 4)) % 8) + 1;
    const delayMs = Math.max(0, (time - (this.ctx?.currentTime ?? time)) * 1000);
    window.setTimeout(() => {
      if (this.isPlaying && this.onStepCallback) {
        this.onStepCallback({ step, bar, activeSections });
      }
    }, delayMs);
  }

  public playTuningFork() {
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    harm.type = 'sine';
    harm.frequency.setValueAtTime(880, now);
    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.32, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    harm.start(now);
    osc.stop(now + 1.4);
    harm.stop(now + 1.4);
  }

  public auditionMusician(section: SectionId, midiNotes: number[], percussionKind?: 'timpani' | 'chime' | 'click') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + 0.01;
    if (section === 'percussion') {
      midiNotes.forEach((midi, idx) => {
        const t = start + idx * 0.16;
        if (percussionKind === 'timpani') {
          this.playTimpani(t, midiToFrequency(midi), 0.44);
        } else if (percussionKind === 'click') {
          this.playWoodblock(t, 0.28);
        } else {
          this.playChime(t, midiToFrequency(midi), 0.24);
        }
      });
      return;
    }

    midiNotes.forEach((midi, idx) => {
      const t = start + idx * 0.15;
      const freq = midiToFrequency(midi);
      if (section === 'strings') {
        this.playStrings(freq, t, 0.42, 0.36);
      } else if (section === 'woodwinds') {
        this.playWoodwind(freq, t, 0.34, 0.3);
      } else {
        this.playBrass(freq, t, 0.46, 0.36);
      }
    });
  }

  private playStrings(freq: number, time: number, duration: number, peak: number) {
    if (!this.ctx || !this.compressor) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 1.004, time); // subtle chorus shimmer

    lfo.frequency.setValueAtTime(5.4, time);
    lfoGain.gain.setValueAtTime(freq * 0.004, time);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);
    filter.Q.setValueAtTime(1.1, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak * 0.52, time + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.12);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc1.start(time);
    osc2.start(time);
    lfo.start(time);
    osc1.stop(time + duration + 0.16);
    osc2.stop(time + duration + 0.16);
    lfo.stop(time + duration + 0.16);
  }

  private playWoodwind(freq: number, time: number, duration: number, peak: number) {
    if (!this.ctx || !this.compressor) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, time);
    overtoneGain.gain.setValueAtTime(0.08, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak * 0.72, time + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.09);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);

    // Subtle flute breath puff
    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(freq * 1.5, time);
      bp.Q.setValueAtTime(3.2, time);
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.04, time);
      nGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.07);
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(this.compressor);
      noise.start(time);
      noise.stop(time + 0.08);
    }

    gain.connect(this.compressor);
    osc.start(time);
    overtone.start(time);
    osc.stop(time + duration + 0.12);
    overtone.stop(time + duration + 0.12);
  }

  private playBrass(freq: number, time: number, duration: number, peak: number) {
    if (!this.ctx || !this.compressor) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, time);
    filter.frequency.exponentialRampToValueAtTime(980, time + 0.06);
    filter.frequency.exponentialRampToValueAtTime(340, time + duration);
    filter.Q.setValueAtTime(1.4, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak * 0.65, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.1);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(time);
    osc.stop(time + duration + 0.14);
  }

  private playTimpani(time: number, freq: number, peak: number) {
    if (!this.ctx || !this.compressor) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.45, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.85, time + 0.18);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(peak * 0.85, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.34);

    osc.connect(gain);
    gain.connect(this.compressor);
    osc.start(time);
    osc.stop(time + 0.36);
  }

  private playChime(time: number, freq: number, peak: number) {
    if (!this.ctx || !this.compressor) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.756, time); // metallic bell partial

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.18, time);
    g2.gain.exponentialRampToValueAtTime(0.0001, time + 0.25);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(peak * 0.55, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.65);

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(this.compressor);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 0.68);
    osc2.stop(time + 0.68);
  }

  private playWoodblock(time: number, peak: number) {
    if (!this.ctx || !this.compressor || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1180, time);
    filter.Q.setValueAtTime(8, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak * 0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);
    src.start(time);
    src.stop(time + 0.06);
  }
}

export const orchestraEngine = new OrchestraEngine();
