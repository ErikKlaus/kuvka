import { isSoundEnabled, playSound, setSoundEnabled } from './soundEffects';
import type { SoundEffectName } from './soundEffects';

interface MockOscillatorRecord {
  type: string;
  frequencySet: [number, number][];
  frequencyRamp: [number, number][];
  startedAt: number[];
  stoppedAt: number[];
}

interface MockGainRecord {
  gainSet: [number, number][];
  gainLinearRamp: [number, number][];
  gainExpRamp: [number, number][];
}

interface MockAudioEnv {
  oscillators: MockOscillatorRecord[];
  gains: MockGainRecord[];
  resume: jest.Mock;
  MockAudioContext: jest.Mock;
}

// Bangun tiruan AudioContext untuk menguji frekuensi dan amplop suara.
function createMockAudioEnv(initialState = 'running'): MockAudioEnv {
  const oscillators: MockOscillatorRecord[] = [];
  const gains: MockGainRecord[] = [];
  const resume = jest.fn();

  const MockAudioContext = jest.fn(() => ({
    currentTime: 1,
    state: initialState,
    destination: {},
    resume,
    createOscillator: () => {
      const record: MockOscillatorRecord = {
        type: 'sine',
        frequencySet: [],
        frequencyRamp: [],
        startedAt: [],
        stoppedAt: [],
      };
      oscillators.push(record);
      return {
        get type() {
          return record.type;
        },
        set type(value: string) {
          record.type = value;
        },
        frequency: {
          setValueAtTime: (value: number, time: number) => {
            record.frequencySet.push([value, time]);
          },
          linearRampToValueAtTime: (value: number, time: number) => {
            record.frequencyRamp.push([value, time]);
          },
          exponentialRampToValueAtTime: (value: number, time: number) => {
            record.frequencyRamp.push([value, time]);
          },
        },
        connect: jest.fn(),
        start: (when = 0) => {
          record.startedAt.push(when);
        },
        stop: (when = 0) => {
          record.stoppedAt.push(when);
        },
      };
    },
    createGain: () => {
      const record: MockGainRecord = {
        gainSet: [],
        gainLinearRamp: [],
        gainExpRamp: [],
      };
      gains.push(record);
      return {
        gain: {
          setValueAtTime: (value: number, time: number) => {
            record.gainSet.push([value, time]);
          },
          linearRampToValueAtTime: (value: number, time: number) => {
            record.gainLinearRamp.push([value, time]);
          },
          exponentialRampToValueAtTime: (value: number, time: number) => {
            record.gainExpRamp.push([value, time]);
          },
        },
        connect: jest.fn(),
      };
    },
  }));

  return { oscillators, gains, resume, MockAudioContext };
}

interface AudioGlobals {
  AudioContext?: unknown;
  webkitAudioContext?: unknown;
}

describe('soundEffects', () => {
  const audioGlobals = globalThis as unknown as AudioGlobals;
  const originalAudioContext = audioGlobals.AudioContext;
  const originalWebkitAudioContext = audioGlobals.webkitAudioContext;

  afterEach(() => {
    setSoundEnabled(true);
    audioGlobals.AudioContext = originalAudioContext;
    audioGlobals.webkitAudioContext = originalWebkitAudioContext;
  });

  it('produces distinct oscillator frequencies and gentle gain for every SoundEffectName', () => {
    const names: SoundEffectName[] = [
      'tap',
      'primary',
      'select',
      'toggle',
      'success',
      'back',
      'danger',
    ];
    const signatures = new Set<string>();

    for (const name of names) {
      const env = createMockAudioEnv();
      audioGlobals.AudioContext = env.MockAudioContext;
      audioGlobals.webkitAudioContext = undefined;

      playSound(name);

      expect(env.oscillators.length).toBeGreaterThan(0);
      expect(env.gains.length).toBe(env.oscillators.length);

      for (const gainRecord of env.gains) {
        const peaks = gainRecord.gainLinearRamp.map(([value]) => value);
        expect(peaks.length).toBeGreaterThan(0);
        for (const peak of peaks) {
          expect(peak).toBeGreaterThan(0);
          expect(peak).toBeLessThanOrEqual(0.08);
        }
      }

      const signature = env.oscillators
        .map(
          (osc) =>
            `${osc.type}:${osc.frequencySet.map(([f]) => f).join(',')}->${osc.frequencyRamp.map(([f]) => f).join(',')}`,
        )
        .join('|');
      signatures.add(signature);
    }

    expect(signatures.size).toBe(names.length);
  });

  it('plays a 3-note major triad arpeggio for success and two-tone chime for primary', () => {
    const successEnv = createMockAudioEnv();
    audioGlobals.AudioContext = successEnv.MockAudioContext;
    playSound('success');
    expect(successEnv.oscillators).toHaveLength(3);

    const primaryEnv = createMockAudioEnv();
    audioGlobals.AudioContext = primaryEnv.MockAudioContext;
    playSound('primary');
    expect(primaryEnv.oscillators).toHaveLength(2);
  });

  it('respects setSoundEnabled(false) and restores playback when re-enabled', () => {
    const env = createMockAudioEnv();
    audioGlobals.AudioContext = env.MockAudioContext;

    expect(isSoundEnabled()).toBe(true);
    setSoundEnabled(false);
    expect(isSoundEnabled()).toBe(false);

    playSound('tap');
    expect(env.oscillators).toHaveLength(0);

    setSoundEnabled(true);
    expect(isSoundEnabled()).toBe(true);
    playSound('tap');
    expect(env.oscillators.length).toBeGreaterThan(0);
  });

  it('is a safe no-op when AudioContext and webkitAudioContext are unavailable', () => {
    audioGlobals.AudioContext = undefined;
    audioGlobals.webkitAudioContext = undefined;

    expect(() => {
      playSound('tap');
      playSound('primary');
      playSound('success');
    }).not.toThrow();
  });

  it('falls back to webkitAudioContext and resumes a suspended context', () => {
    const env = createMockAudioEnv('suspended');
    audioGlobals.AudioContext = undefined;
    audioGlobals.webkitAudioContext = env.MockAudioContext;

    playSound('toggle');
    expect(env.resume).toHaveBeenCalledTimes(1);
    expect(env.oscillators).toHaveLength(1);
  });
});
