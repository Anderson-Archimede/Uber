// Lightweight Web Audio API utility for demo notification sounds.
// No external assets required, works offline.

let ctxInstance = null;
const getCtx = () => {
  if (typeof window === 'undefined') return null;
  if (!ctxInstance) {
    try {
      ctxInstance = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return null;
    }
  }
  return ctxInstance;
};

const tone = ({ freq = 880, duration = 0.12, type = 'sine', gain = 0.08, when = 0 }) => {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.value = 0;
  osc.connect(g);
  g.connect(ctx.destination);
  const t0 = ctx.currentTime + when;
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
};

// Incoming message — soft two-note chirp
export const playIncoming = () => {
  tone({ freq: 740, duration: 0.10, gain: 0.06 });
  tone({ freq: 988, duration: 0.14, gain: 0.06, when: 0.09 });
};

// Outgoing message — quick high tap
export const playOutgoing = () => {
  tone({ freq: 1200, duration: 0.06, gain: 0.04, type: 'triangle' });
};

// Escalation / system event — descending alert
export const playEscalate = () => {
  tone({ freq: 880, duration: 0.12, gain: 0.07 });
  tone({ freq: 660, duration: 0.16, gain: 0.07, when: 0.11 });
  tone({ freq: 440, duration: 0.20, gain: 0.07, when: 0.25 });
};

// New ticket / urgent
export const playUrgent = () => {
  tone({ freq: 1320, duration: 0.10, gain: 0.08, type: 'square' });
  tone({ freq: 1320, duration: 0.10, gain: 0.08, type: 'square', when: 0.16 });
};
