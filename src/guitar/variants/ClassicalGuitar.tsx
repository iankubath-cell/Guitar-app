import React from 'react';
import { FRET_X, NECK, STRING_Y } from '../constants';

export const ClassicalGuitar: React.FC = () => (
  <g>
    <path
      d="M20 120 C20 62, 52 28, 84 34 C118 40, 142 70, 138 96 C136 107, 148 111, 166 120 C148 129, 136 133, 138 144 C142 170, 118 200, 84 206 C52 212, 20 178, 20 120 Z"
      fill="#d7b278"
      stroke="#8b5e3c"
      strokeWidth="3"
    />
    <circle cx="50" cy="120" r="45" fill="#2a1a0a" stroke="#7c4a1f" strokeWidth="3" />
    <circle cx="50" cy="120" r="54" fill="none" stroke="#b88946" strokeWidth="2" />
    <rect
      x={NECK.nutX}
      y={NECK.topY}
      width={NECK.spanX}
      height={NECK.spanY}
      fill="#8b6a35"
      stroke="#5c3317"
      strokeWidth="1"
      rx="2"
    />
    <line x1={NECK.nutX} y1={NECK.topY} x2={NECK.nutX} y2={NECK.bottomY} stroke="#f3e8c8" strokeWidth="4" />
    {Object.entries(FRET_X)
      .filter(([key]) => key !== '0')
      .map(([key, x]) => (
        <line key={key} x1={x} y1={NECK.topY} x2={x} y2={NECK.bottomY} stroke="#d6b57b" strokeWidth="2" />
      ))}
    {Object.entries(STRING_Y).map(([string, y], index) => (
      <line
        key={string}
        x1={NECK.nutX}
        y1={y}
        x2={NECK.endX}
        y2={y}
        stroke="#f5deb3"
        strokeWidth={1.5 + index * 0.18}
      />
    ))}
    <rect x={NECK.endX} y={NECK.topY + 18} width={42} height={NECK.spanY - 36} fill="#6f431c" rx="4" />
  </g>
);
