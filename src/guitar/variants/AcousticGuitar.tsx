import React from 'react';
import { FRET_X, NECK, STRING_Y } from '../constants';

export const AcousticGuitar: React.FC = () => (
  <g>
    <path
      d="M18 120 C18 55, 58 25, 95 30 C126 35, 152 62, 154 94 C157 110, 168 114, 182 120 C168 126, 157 130, 154 146 C152 178, 126 205, 95 210 C58 215, 18 185, 18 120 Z"
      fill="#c8a060"
      stroke="#8b5e3c"
      strokeWidth="3"
    />
    <circle cx="50" cy="120" r="40" fill="#2a1a0a" stroke="#5c3317" strokeWidth="3" />
    <circle cx="50" cy="120" r="48" fill="none" stroke="#b08b52" strokeWidth="2" />
    <rect
      x={NECK.nutX}
      y={NECK.topY}
      width={NECK.spanX}
      height={NECK.spanY}
      fill="#7c5a2a"
      stroke="#5c3317"
      strokeWidth="1"
      rx="3"
    />
    <line x1={NECK.nutX} y1={NECK.topY} x2={NECK.nutX} y2={NECK.bottomY} stroke="#e0d5b0" strokeWidth="4" />
    {Object.entries(FRET_X)
      .filter(([key]) => key !== '0')
      .map(([key, x]) => (
        <line
          key={key}
          x1={x}
          y1={NECK.topY}
          x2={x}
          y2={NECK.bottomY}
          stroke="#c0a060"
          strokeWidth="2"
        />
      ))}
    {Object.entries(STRING_Y).map(([string, y], index) => (
      <line
        key={string}
        x1={NECK.nutX}
        y1={y}
        x2={NECK.endX}
        y2={y}
        stroke="#d0d0c0"
        strokeWidth={1 + index * 0.12}
      />
    ))}
    <rect x={NECK.endX} y={NECK.topY + 20} width={40} height={NECK.spanY - 40} fill="#5c3317" rx="4" />
  </g>
);
