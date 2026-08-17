import React from 'react';
import { theme } from '../app/theme';
import type { Track } from '../data/tracks';
import { TrackCard } from './TrackCard';

interface Props {
  queue: Track[];
  activeId: string;
  onSelect: (t: Track) => void;
}

export const UpNextList: React.FC<Props> = ({ queue, activeId, onSelect }) => {
  const upcoming = queue.filter((t) => t.id !== activeId).slice(0, 5);
  return (
    <div style={{ padding: `0 ${theme.spacing.md} ${theme.spacing.lg}` }}>
      <div
        style={{
          color: theme.colors.textMuted,
          fontSize: 12,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: 8,
        }}
      >
        Up Next
      </div>
      {upcoming.map((t) => (
        <TrackCard key={t.id} track={t} active={false} onClick={() => onSelect(t)} />
      ))}
    </div>
  );
};
