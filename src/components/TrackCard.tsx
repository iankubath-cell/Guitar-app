import React from 'react';
import { GENRE_COLORS } from '../data/genres';
import { theme } from '../app/theme';
import type { Track } from '../data/tracks';

interface Props {
  track: Track;
  active: boolean;
  onClick: () => void;
}

export const TrackCard: React.FC<Props> = ({ track, active, onClick }) => (
  <div
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '12px 16px',
      background: active ? theme.colors.card : 'transparent',
      borderRadius: 10,
      cursor: 'pointer',
      border: active ? `1px solid ${theme.colors.accent}` : '1px solid transparent',
      transition: 'all 0.15s',
      marginBottom: 8,
    }}
  >
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 8,
        background: GENRE_COLORS[track.genre] ?? theme.colors.accent,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 20,
      }}
    >
      🎸
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ color: theme.colors.text, fontWeight: 600, fontSize: 14 }}>{track.title}</div>
      <div style={{ color: theme.colors.textMuted, fontSize: 12 }}>
        {track.artist} · {track.genre}
      </div>
    </div>
    <div
      style={{
        color: theme.colors.textMuted,
        fontSize: 11,
        padding: '2px 8px',
        border: `1px solid ${theme.colors.accent}`,
        borderRadius: 20,
      }}
    >
      {track.key} {track.bpm}bpm
    </div>
  </div>
);
