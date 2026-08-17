import { useEffect, useRef, useState } from 'react';
import { resolveSyncState, type SyncState } from '../audio/SyncEngine';
import type { Track } from '../data/tracks';

export function usePlaybackSync(track: Track, playing: boolean, currentTime: number): SyncState {
  const [syncState, setSyncState] = useState<SyncState>({
    loopProgress: 0,
    currentBar: 0,
    activeSegmentIndex: 0,
  });
  const rafRef = useRef<number>(0);
  const prevLoopProgress = useRef(0);

  useEffect(() => {
    const tick = () => {
      const state = resolveSyncState(
        currentTime,
        track.bpm,
        track.beatsPerBar,
        track.barsPerLoop,
        track.chart
      );
      if (state.loopProgress < prevLoopProgress.current - 0.5) {
        // loop wrapped — snap (intentional teleport behavior)
        prevLoopProgress.current = state.loopProgress;
      } else {
        prevLoopProgress.current = state.loopProgress;
      }
      setSyncState(state);
      if (playing) rafRef.current = requestAnimationFrame(tick);
    };

    if (playing) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      const state = resolveSyncState(
        currentTime,
        track.bpm,
        track.beatsPerBar,
        track.barsPerLoop,
        track.chart
      );
      setSyncState(state);
    }

    return () => cancelAnimationFrame(rafRef.current);
  }, [track, playing, currentTime]);

  return syncState;
}
