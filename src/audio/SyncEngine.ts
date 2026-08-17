import type { ChartSegment } from '../data/tracks';
import { getCurrentBar, getLoopDuration, getLoopPosition, getLoopProgress } from './LoopMath';

export interface SyncState {
  loopProgress: number;
  currentBar: number;
  activeSegmentIndex: number;
}

export function resolveSyncState(
  currentTime: number,
  bpm: number,
  beatsPerBar: number,
  barsPerLoop: number,
  chart: ChartSegment[]
): SyncState {
  const loopDuration = getLoopDuration(bpm, beatsPerBar, barsPerLoop);
  const loopPos = getLoopPosition(currentTime, loopDuration);
  const currentBar = getCurrentBar(loopPos, bpm, beatsPerBar);
  const loopProgress = getLoopProgress(loopPos, loopDuration);

  let cumBars = 0;
  let activeSegmentIndex = chart.length - 1;
  for (let i = 0; i < chart.length; i++) {
    cumBars += chart[i].bars;
    if (currentBar < cumBars) {
      activeSegmentIndex = i;
      break;
    }
  }

  return { loopProgress, currentBar, activeSegmentIndex };
}
