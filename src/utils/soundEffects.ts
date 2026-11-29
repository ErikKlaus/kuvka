export type SoundEffectName =
  'tap' | 'primary' | 'select' | 'toggle' | 'success' | 'back' | 'danger';

type WaveType = 'sine' | 'triangle' | 'square' | 'sawtooth';

interface AudioParamLike {
  setValueAtTime: (value: number, startTime: number) => void;
  linearRampToValueAtTime: (value: number, endTime: number) => void;
  exponentialRampToValueAtTime: (value: number, endTime: number) => void;
}

interface AudioNodeLike {
  connect?: (destination: AudioNodeLike) => void;
}

interface OscillatorNodeLike extends AudioNodeLike {
  type: WaveType;
  frequency: AudioParamLike;
  connect: (destination: AudioNodeLike) => void;
  start: (when?: number) => void;
  stop: (when?: number) => void;
}

interface GainNodeLike extends AudioNodeLike {
  gain: AudioParamLike;
  connect: (destination: AudioNodeLike) => void;
}

interface AudioContextLike {
  readonly currentTime: number;
  readonly state: string;
  readonly destination: AudioNodeLike;
  resume?: () => Promise<void> | void;
  createOscillator: () => OscillatorNodeLike;
  createGain: () => GainNodeLike;
}

type AudioContextConstructor = new () => AudioContextLike;

interface AudioGlobalScope {
  AudioContext?: AudioContextConstructor;
  webkitAudioContext?: AudioContextConstructor;
}

interface ToneStep {
  readonly wave: WaveType;
  readonly startHz: number;
  readonly endHz: number;
  readonly offsetSec: number;
  readonly durationSec: number;
  readonly peakGain: number;
}

const MIN_GAIN = 0.0001;
const STOP_TAIL_SEC = 0.005;

const SOUND_PROFILES: Record<SoundEffectName, readonly ToneStep[]> = {
  tap: [
    { wave: 'sine', startHz: 520, endHz: 380, offsetSec: 0, durationSec: 0.055, peakGain: 0.06 },
  ],
  primary: [
    {
      wave: 'triangle',
      startHz: 523,
      endHz: 523,
      offsetSec: 0,
      durationSec: 0.055,
      peakGain: 0.065,
    },
    {
      wave: 'triangle',
      startHz: 587,
      endHz: 659,
      offsetSec: 0.045,
      durationSec: 0.065,
      peakGain: 0.07,
    },
  ],
  select: [
    { wave: 'sine', startHz: 440, endHz: 587, offsetSec: 0, durationSec: 0.07, peakGain: 0.065 },
  ],
  toggle: [
    {
      wave: 'triangle',
      startHz: 760,
      endHz: 620,
      offsetSec: 0,
      durationSec: 0.035,
      peakGain: 0.055,
    },
  ],
  success: [
    {
      wave: 'sine',
      startHz: 523.25,
      endHz: 523.25,
      offsetSec: 0,
      durationSec: 0.07,
      peakGain: 0.06,
    },
    {
      wave: 'sine',
      startHz: 659.25,
      endHz: 659.25,
      offsetSec: 0.055,
      durationSec: 0.07,
      peakGain: 0.065,
    },
    {
      wave: 'sine',
      startHz: 783.99,
      endHz: 783.99,
      offsetSec: 0.11,
      durationSec: 0.07,
      peakGain: 0.07,
    },
  ],
  back: [
    { wave: 'sine', startHz: 420, endHz: 300, offsetSec: 0, durationSec: 0.075, peakGain: 0.055 },
  ],
  danger: [
    {
      wave: 'triangle',
      startHz: 240,
      endHz: 150,
      offsetSec: 0,
      durationSec: 0.095,
      peakGain: 0.075,
    },
  ],
};

let soundEnabled = true;
let cachedContext: AudioContextLike | null = null;
let cachedConstructor: AudioContextConstructor | null = null;

// Ambil konstruktor Web Audio API dari lingkup global bila tersedia.
function getAudioContextConstructor(): AudioContextConstructor | null {
  const scope = globalThis as unknown as AudioGlobalScope;
  return scope.AudioContext ?? scope.webkitAudioContext ?? null;
}

// Ambil atau buat AudioContext tunggal yang siap dipakai untuk sintesis suara.
function getAudioContext(): AudioContextLike | null {
  const Ctor = getAudioContextConstructor();
  if (!Ctor) {
    cachedContext = null;
    cachedConstructor = null;
    return null;
  }
  if (!cachedContext || cachedConstructor !== Ctor || cachedContext.state === 'closed') {
    cachedContext = new Ctor();
    cachedConstructor = Ctor;
  }
  if (cachedContext.state === 'suspended' && typeof cachedContext.resume === 'function') {
    void cachedContext.resume();
  }
  return cachedContext;
}

// Jadwalkan satu nada osilator dengan amplop lembut agar bebas bunyi klik.
function scheduleTone(ctx: AudioContextLike, baseTime: number, step: ToneStep): void {
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();
  const startTime = baseTime + step.offsetSec;
  const endTime = startTime + step.durationSec;
  const attackTime = startTime + Math.min(0.006, step.durationSec * 0.25);

  osc.type = step.wave;
  osc.frequency.setValueAtTime(step.startHz, startTime);
  if (step.endHz !== step.startHz) {
    osc.frequency.exponentialRampToValueAtTime(step.endHz, endTime);
  }

  gainNode.gain.setValueAtTime(MIN_GAIN, startTime);
  gainNode.gain.linearRampToValueAtTime(step.peakGain, attackTime);
  gainNode.gain.exponentialRampToValueAtTime(MIN_GAIN, endTime);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(endTime + STOP_TAIL_SEC);
}

// Aktifkan atau matikan efek suara tombol secara global.
export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

// Kembalikan status apakah efek suara tombol sedang aktif.
export function isSoundEnabled(): boolean {
  return soundEnabled;
}

// Mainkan efek suara taktil Web Audio sesuai jenis aksi tombol.
export function playSound(name: SoundEffectName): void {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const baseTime = ctx.currentTime;
    for (const step of SOUND_PROFILES[name]) {
      scheduleTone(ctx, baseTime, step);
    }
  } catch {
    // Abaikan galat audio agar interaksi antarmuka tetap berjalan lancar.
  }
}
