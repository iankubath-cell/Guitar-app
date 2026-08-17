import React from 'react';
import { theme } from '../app/theme';
import { NECK } from '../guitar/constants';

interface Props {
  loopProgress: number;
}

export const PlayheadOverlay: React.FC<Props> = ({ loopProgress }) => {
  const x = NECK.nutX + loopProgress * NECK.spanX;
  return (
    <g>
      <line
        x1={x}
        y1={NECK.topY}
        x2={x}
        y2={NECK.bottomY}
        stroke={theme.colors.playhead}
        strokeWidth="2"
      />
      <circle cx={x} cy={NECK.topY} r={5} fill={theme.colors.playhead} />
      <circle cx={x} cy={NECK.bottomY} r={5} fill="none" stroke={theme.colors.playhead} strokeWidth="2" />
    </g>
  );
};
