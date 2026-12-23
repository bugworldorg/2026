// Lightweight Web Audio API synthesizer for optional race chimes (zero external assets)

let audioCtx: AudioContext | null = null;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    audioCtx = new AudioCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  freq: number,
  duration = 0.08,
  type: OscillatorType = 'triangle',
  volume = 0.04,
  endFreq?: number
): void {
  const ctx = ensureContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playBoostSound(): void {
  playTone(220, 0.19, 'sine', 0.05, 580);
}

export function playLapChime(isRecord = false): void {
  if (isRecord) {
    playTone(587.33, 0.12, 'triangle', 0.05);
    window.setTimeout(() => playTone(880, 0.22, 'triangle', 0.05), 80);
  } else {
    playTone(523.25, 0.09, 'sine', 0.035);
  }
}

export function playLaneTick(): void {
  playTone(340, 0.045, 'sine', 0.025, 420);
}

export function playStartBeep(): void {
  playTone(440, 0.1, 'triangle', 0.045);
  window.setTimeout(() => playTone(659.25, 0.18, 'triangle', 0.05), 140);
}
