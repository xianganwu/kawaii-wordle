let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

export type SoundName =
  | 'keyPress'
  | 'correctReveal'
  | 'presentReveal'
  | 'absentReveal'
  | 'winJingle'
  | 'invalidWord';

export function playSound(name: SoundName): void {
  const ac = getCtx();

  const play = () => {
    switch (name) {
      case 'keyPress':
        playSine(ac, 800, 0.04, 0.15);
        break;
      case 'correctReveal':
        playSweep(ac, 400, 800, 0.15, 0.2);
        break;
      case 'presentReveal':
        playSine(ac, 500, 0.1, 0.15);
        break;
      case 'absentReveal':
        playSine(ac, 200, 0.08, 0.1);
        break;
      case 'winJingle':
        playArpeggio(ac);
        break;
      case 'invalidWord':
        playTriangle(ac, 150, 0.2, 0.15);
        break;
    }
  };

  if (ac.state === 'suspended') {
    void ac.resume().then(play);
  } else {
    play();
  }
}

function playSine(ac: AudioContext, freq: number, dur: number, vol: number): void {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}

function playSweep(ac: AudioContext, from: number, to: number, dur: number, vol: number): void {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(from, ac.currentTime);
  osc.frequency.linearRampToValueAtTime(to, ac.currentTime + dur);
  gain.gain.setValueAtTime(vol, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}

function playTriangle(ac: AudioContext, freq: number, dur: number, vol: number): void {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}

function playArpeggio(ac: AudioContext): void {
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
  const noteDur = 0.12;
  notes.forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const start = ac.currentTime + i * noteDur;
    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + noteDur + 0.05);
    osc.connect(gain).connect(ac.destination);
    osc.start(start);
    osc.stop(start + noteDur + 0.05);
  });
}
