/* eslint-disable no-console */
let audioContext: AudioContext | null = null;

export const getAudioContext = (): AudioContext | null => {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      console.error('AudioContext not supported');
    }
  }
  return audioContext;
};

export const resumeAudioContext = async (): Promise<void> => {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    await ctx.resume();
  }
};

let currentOsc: OscillatorNode | null = null;

export const playBeep = (freq: number = 600, duration: number = 0.15, vol: number = 0.1): void => {
  const ctx = getAudioContext();
  if (!ctx) return;

  // Stop previous beep if it's still playing
  if (currentOsc) {
    try {
      currentOsc.stop();
      currentOsc.disconnect();
    } catch {
      // Ignore if already stopped
    }
    currentOsc = null;
  }

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.frequency.value = freq;
  gain.gain.value = vol;

  osc.onended = () => {
    if (currentOsc === osc) {
      currentOsc = null;
    }
    osc.disconnect();
  };

  currentOsc = osc;
  osc.start();
  osc.stop(ctx.currentTime + duration);
};

export const stopBeep = (): void => {
  if (currentOsc) {
    try {
      currentOsc.stop();
      currentOsc.disconnect();
    } catch {
      // Ignore
    }
    currentOsc = null;
  }
};
