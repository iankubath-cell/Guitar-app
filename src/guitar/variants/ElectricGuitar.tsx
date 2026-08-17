import React from 'react';
import { FRET_X, NECK, STRING_Y } from '../constants';

export const ElectricGuitar: React.FC = () => (
  <g>
    <path
      d="M22 78 C18 52, 40 34, 74 34 L110 34 L120 56 L105 82 L118 110 L102 138 L118 188 L84 206 L62 186 L38 190 L24 168 L34 138 L22 78 Z"
      fill="#5b21b6"
      stroke="#c4b5fd"
      strokeWidth="3"
    />
    <path d="M88 34 C122 40, 142 54, 162 88" fill="none" stroke="#c4b5fd" strokeWidth="3" />
    <rect
      x={NECK.nutX}
      y={NECK.topY}
      width={NECK.spanX}
      height={NECK.spanY}
      fill="#6b4f2a"
      stroke="#3f2a14"
      strokeWidth="1"
      rx="2"
    />
    <line x1={NECK.nutX} y1={NECK.topY} x2={NECK.nutX} y2={NECK.bottomY} stroke="#f8fafc" strokeWidth="4" />
    {Object.entries(FRET_X)
      .filter(([key]) => key !== '0')
      .map(([key, x]) => (
        <line key={key} x1={x} y1={NECK.topY} x2={x} y2={NECK.bottomY} stroke="#d4d4d8" strokeWidth="2" />
      ))}
    <rect x="222" y="88" width="82" height="28" rx="4" fill="#d6d3d1" stroke="#44403c" strokeWidth="2" />
    <rect x="446" y="124" width="82" height="28" rx="4" fill="#d6d3d1" stroke="#44403c" strokeWidth="2" />
    {Object.entries(STRING_Y).map(([string, y], index) => (
      <line
        key={string}
        x1={NECK.nutX}
        y1={y}
        x2={NECK.endX}
        y2={y}
        stroke="#e5e7eb"
        strokeWidth={1 + index * 0.12}
      />
    ))}
    <rect x={NECK.endX} y={NECK.topY + 18} width={44} height={NECK.spanY - 36} fill="#2f1b0c" rx="5" />
  </g>
);
