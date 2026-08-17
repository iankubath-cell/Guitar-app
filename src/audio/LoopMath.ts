export function getLoopDuration(bpm: number, beatsPerBar: number, barsPerLoop: number): number {
  const beatsPerMinute = bpm;
  const secondsPerBeat = 60 / beatsPerMinute;
  return secondsPerBeat * beatsPerBar * barsPerLoop;
}

export function getLoopPosition(currentTime: number, loopDuration: number): number {
  if (loopDuration <= 0) return 0;
  return currentTime % loopDuration;
}

export function getCurrentBar(loopPos: number, bpm: number, beatsPerBar: number): number {
  const secondsPerBeat = 60 / bpm;
  const secondsPerBar = secondsPerBeat * beatsPerBar;
  return Math.floor(loopPos / secondsPerBar);
}

export function getLoopProgress(loopPos: number, loopDuration: number): number {
  if (loopDuration <= 0) return 0;
  return loopPos / loopDuration;
}
