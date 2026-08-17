import React from 'react';
import { theme } from '../app/theme';
import type { ChartSegment } from '../data/tracks';
import { getDotCoords } from '../guitar/coordinateMap';
import { MUTE_OPEN_X, STRING_Y } from '../guitar/constants';

interface Props {
  segment: ChartSegment;
  animKey: number;
}

export const FretOverlay: React.FC<Props> = ({ segment, animKey }) => {
  const { fingering } = segment;
  return (
    <g key={animKey}>
      {fingering.positions.map((pos, i) => {
        const { x, y } = getDotCoords(pos.string, pos.fret);
        const color = i % 2 === 0 ? theme.colors.dot1 : theme.colors.dot2;
        return (
          <circle
            key={`dot-${i}`}
            cx={x}
            cy={y}
            r={10}
            fill={color}
            style={{ animation: 'fadeIn 0.18s ease-in' }}
          />
        );
      })}
      {fingering.mutedStrings.map((s) => (
        <text
          key={`mute-${s}`}
          x={MUTE_OPEN_X}
          y={STRING_Y[s] + 5}
          textAnchor="middle"
          fontSize="16"
          fill={theme.colors.mute}
          fontWeight="bold"
        >
          ✕
        </text>
      ))}
      {fingering.openStrings.map((s) => (
        <circle
          key={`open-${s}`}
          cx={MUTE_OPEN_X}
          cy={STRING_Y[s]}
          r={8}
          fill="none"
          stroke={theme.colors.open}
          strokeWidth="2"
        />
      ))}
    </g>
  );
};
