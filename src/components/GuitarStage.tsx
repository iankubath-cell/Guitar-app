import React from 'react';
import type { SyncState } from '../audio/SyncEngine';
import type { Track } from '../data/tracks';
import { VIEWBOX_HEIGHT, VIEWBOX_WIDTH } from '../guitar/constants';
import { FretOverlay } from './FretOverlay';
import { GuitarVisual } from './GuitarVisual';
import { PlayheadOverlay } from './PlayheadOverlay';

interface Props {
  track: Track;
  syncState: SyncState;
  stageWidth: number;
}

export const GuitarStage: React.FC<Props> = ({ track, syncState, stageWidth }) => {
  const stageHeight = stageWidth * (VIEWBOX_HEIGHT / VIEWBOX_WIDTH);
  return (
    <div
      style={{
        width: stageWidth,
        height: stageHeight,
        borderRadius: 12,
        overflow: 'hidden',
        background: '#0a0a1a',
        boxShadow: '0 8px 32px rgba(124,58,237,0.3)',
      }}
    >
      <svg viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`} width={stageWidth} height={stageHeight}>
        <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
        <GuitarVisual guitarType={track.guitarType} />
        <FretOverlay segment={track.chart[syncState.activeSegmentIndex]} animKey={syncState.activeSegmentIndex} />
        <PlayheadOverlay loopProgress={syncState.loopProgress} />
      </svg>
    </div>
  );
};
