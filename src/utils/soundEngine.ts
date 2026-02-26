/**
 * Opt-in sound engine using Web Audio API.
 * Chiptune beeps for dopamine feedback + ambient loop on deep scroll.
 */

let audioContext: AudioContext | null = null;
let isMuted = true;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

/**
 * Play a short chiptune beep (dopamine feedback)
 */
export function playBeep(
  frequency: number = 440,
  duration: number = 0.08,
  type: OscillatorType = 'square'
): void {
  if (isMuted) return;

  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Silently fail if audio isn't available
  }
}

/**
 * Play a reveal sound (ascending arpeggio)
 */
export function playRevealSound(): void {
  if (isMuted) return;
  const notes = [523, 659, 784]; // C5, E5, G5
  notes.forEach((freq, i) => {
    setTimeout(() => playBeep(freq, 0.06, 'square'), i * 50);
  });
}

/**
 * Play a click/interact beep
 */
export function playClickSound(): void {
  playBeep(880, 0.04, 'square');
}

/**
 * Toggle sound on/off
 */
export function toggleSound(): boolean {
  isMuted = !isMuted;
  if (!isMuted && audioContext?.state === 'suspended') {
    audioContext.resume();
  }
  return !isMuted;
}

export function isSoundEnabled(): boolean {
  return !isMuted;
}

/**
 * Trigger haptic feedback on mobile (if supported)
 */
export function triggerHaptic(duration: number = 10): void {
  if ('vibrate' in navigator) {
    navigator.vibrate(duration);
  }
}
