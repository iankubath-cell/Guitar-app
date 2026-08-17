import React from 'react';
import { theme } from '../app/theme';
import type { SyncState } from '../audio/SyncEngine';
import type { Track } from '../data/tracks';

interface Props {
  track: Track;
  syncState: SyncState;
  width: number;
}

export const ScrubberBar: React.FC<Props> = ({ track, syncState, width }) => {
  const h = 8;
  const handleR = 10;
  const handleX = syncState.loopProgress * (width - handleR * 2) + handleR;

  let cumBars = 0;
  const markers: { x: number; chord: string; active: boolean }[] = [];
  for (let i = 0; i < track.chart.length; i++) {
    const frac = cumBars / track.barsPerLoop;
    markers.push({
      x: frac * (width - handleR * 2) + handleR,
      chord: track.chart[i].chord,
      active: syncState.activeSegmentIndex === i,
    });
    cumBars += track.chart[i].bars;
  }

  return (
    <div style={{ width, paddingTop: 8 }}>
      <svg width={width} height={44}>
        <rect x={handleR} y={16} width={width - handleR * 2} height={h} rx={4} fill={theme.colors.surface} />
        <rect x={handleR} y={16} width={handleX - handleR} height={h} rx={4} fill={theme.colors.scrubber} />
        {markers.map((marker, i) => (
          <g key={i}>
            <line
              x1={marker.x}
              y1={12}
              x2={marker.x}
              y2={28}
              stroke={marker.active ? theme.colors.accentLight : theme.colors.textMuted}
              strokeWidth="2"
            />
            <text
              x={marker.x}
              y={42}
              textAnchor="middle"
              fontSize="10"
              fill={marker.active ? theme.colors.accentLight : theme.colors.textMuted}
              fontWeight={marker.active ? 'bold' : 'normal'}
            >
              {marker.chord}
            </text>
          </g>
        ))}
        <circle cx={handleX} cy={20} r={handleR} fill={theme.colors.scrubber} />
      </svg>
    </div>
  );
};
