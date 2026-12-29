// Real Anime Dragon Ball Transformation SFX Player (public/sfx/*.mp3)
// with instant Web Audio API Synthesizer fallback if an audio file is unavailable.

import sfxManifest from 'virtual:sfx-manifest';

let activeCtx = null;
let activeNodes = [];
let activeAudio = null;
const audioCache = new Map();

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!activeCtx || activeCtx.state === 'closed') {
    activeCtx = new AudioCtx();
  }
  if (activeCtx.state === 'suspended') {
    activeCtx.resume().catch(() => {});
  }
  return activeCtx;
}

export function stopKiSound() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudio = null;
  }

  activeNodes.forEach((n) => {
    try {
      if (typeof n.stop === 'function') n.stop();
      if (typeof n.disconnect === 'function') n.disconnect();
    } catch {
      // ignore already-stopped nodes
    }
  });
  activeNodes = [];
}

/**
 * Fallback Web Audio Synthesizer when no real MP3 exists for a tier.
 */
function playSynthKiSound(formId = 'ssj') {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.32, now + 0.12);
  master.gain.setValueAtTime(0.34, now + 1.55);
  master.gain.linearRampToValueAtTime(0.42, now + 1.72);
  master.gain.exponentialRampToValueAtTime(0.001, now + 3.6);
  master.connect(ctx.destination);
  activeNodes.push(master);

  const isUltraEgo = formId === 'ultra_ego';
  const isGod = formId === 'ssg' || formId === 'ssb' || formId === 'ssbe';

  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  subOsc.type = 'sawtooth';
  subOsc.frequency.setValueAtTime(isUltraEgo ? 46 : 58, now);
  subOsc.frequency.exponentialRampToValueAtTime(isUltraEgo ? 92 : 128, now + 1.55);

  const subFilter = ctx.createBiquadFilter();
  subFilter.type = 'lowpass';
  subFilter.frequency.setValueAtTime(160, now);
  subFilter.frequency.exponentialRampToValueAtTime(680, now + 1.55);

  subGain.gain.setValueAtTime(0.05, now);
  subGain.gain.linearRampToValueAtTime(0.42, now + 1.45);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.85);

  subOsc.connect(subFilter);
  subFilter.connect(subGain);
  subGain.connect(master);
  subOsc.start(now);
  subOsc.stop(now + 1.9);
  activeNodes.push(subOsc, subFilter, subGain);

  const boomT = now + 1.6;
  const boomOsc = ctx.createOscillator();
  const boomGain = ctx.createGain();
  boomOsc.type = 'sine';
  boomOsc.frequency.setValueAtTime(160, boomT);
  boomOsc.frequency.exponentialRampToValueAtTime(34, boomT + 0.55);

  boomGain.gain.setValueAtTime(0.001, boomT);
  boomGain.gain.linearRampToValueAtTime(0.95, boomT + 0.03);
  boomGain.gain.exponentialRampToValueAtTime(0.001, boomT + 0.72);

  boomOsc.connect(boomGain);
  boomGain.connect(master);
  boomOsc.start(boomT);
  boomOsc.stop(boomT + 0.75);
  activeNodes.push(boomOsc, boomGain);

  const chordFreqs = isUltraEgo
    ? [110, 164.8, 207.6, 311.1]
    : isGod
      ? [220, 329.6, 440, 659.2]
      : [196, 293.7, 392, 587.3];

  chordFreqs.forEach((freq) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = isUltraEgo ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(freq, boomT + 0.02);
    g.gain.setValueAtTime(0.001, boomT + 0.02);
    g.gain.linearRampToValueAtTime(0.11, boomT + 0.22);
    g.gain.exponentialRampToValueAtTime(0.001, now + 3.5);
    osc.connect(g);
    g.connect(master);
    osc.start(boomT + 0.02);
    osc.stop(now + 3.55);
    activeNodes.push(osc, g);
  });
}

/**
 * Play real extracted Dragon Ball anime SFX MP3 for the target form (synced to 1.6s burst),
 * falling back seamlessly to synthesized Ki sound if missing or blocked.
 */
export function playKiTransformSound(formId = 'ssj') {
  stopKiSound();

  const file = sfxManifest?.[formId];
  if (typeof window !== 'undefined' && file) {
    const url = `${import.meta.env.BASE_URL || '/'}sfx/${file}`;
    let audio = audioCache.get(url);
    if (!audio) {
      audio = new Audio(url);
      audio.preload = 'auto';
      audioCache.set(url, audio);
    }
    audio.volume = 0.88;
    audio.currentTime = 0;
    activeAudio = audio;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback to Web Audio if Audio element was blocked or failed
        if (activeAudio === audio) {
          activeAudio = null;
          playSynthKiSound(formId);
        }
      });
    }
    return;
  }

  playSynthKiSound(formId);
}
