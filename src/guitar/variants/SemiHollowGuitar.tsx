import React from 'react';
import { FRET_X, NECK, STRING_Y } from '../constants';

export const SemiHollowGuitar: React.FC = () => (
  <g>
    <path
      d="M18 120 C18 66, 46 34, 86 36 C124 38, 150 62, 154 92 L154 148 C150 178, 124 202, 86 204 C46 206, 18 174, 18 120 Z"
      fill="#c2410c"
      stroke="#7c2d12"
      strokeWidth="3"
    />
    <path d="M48 78 C36 90, 38 106, 52 116 C42 126, 42 140, 54 150" fill="none" stroke="#2a1a0a" strokeWidth="4" strokeLinecap="round" />
    <path d="M78 94 C66 106, 68 122, 82 132 C72 142, 72 156, 84 166" fill="none" stroke="#2a1a0a" strokeWidth="4" strokeLinecap="round" />
    <rect
      x={NECK.nutX}
      y={NECK.topY}
      width={NECK.spanX}
      height={NECK.spanY}
      fill="#7c5a2a"
      stroke="#5c3317"
      strokeWidth="1"
      rx="2"
    />
    <line x1={NECK.nutX} y1={NECK.topY} x2={NECK.nutX} y2={NECK.bottomY} stroke="#f8fafc" strokeWidth="4" />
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
        stroke="#e7e5e4"
        strokeWidth={1 + index * 0.12}
      />
    ))}
    <rect x={NECK.endX} y={NECK.topY + 18} width={44} height={NECK.spanY - 36} fill="#4a2c14" rx="5" />
  </g>
);
