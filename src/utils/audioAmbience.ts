// Web Audio API helper for cozy ambient cafe background sound

let audioCtx: AudioContext | null = null;
let gainNode: GainNode | null = null;
let isPlaying = false;

export function toggleAmbience(): boolean {
  if (isPlaying) {
    stopAmbience();
    return false;
  } else {
    startAmbience();
    return true;
  }
}

export function startAmbience() {
  if (isPlaying) return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // Soft low background volume
    gainNode.connect(audioCtx.destination);

    // Create warm brown noise filter for cozy room ambience
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02; // Brown noise formula
      lastOut = output[i];
      output[i] *= 3.5; // Gain boost
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter to sound like soft warm room resonance
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, audioCtx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gainNode);

    whiteNoise.start();
    isPlaying = true;
  } catch (err) {
    console.error('Audio Context Error:', err);
  }
}

export function stopAmbience() {
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
    gainNode = null;
  }
  isPlaying = false;
}

export function getAudioPlayingState(): boolean {
  return isPlaying;
}
