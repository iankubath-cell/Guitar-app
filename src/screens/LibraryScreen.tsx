import React from 'react';
import { theme } from '../app/theme';
import { Header } from '../components/Header';
import { TrackCard } from '../components/TrackCard';
import { tracks } from '../data/tracks';
import { usePlayerStore } from '../state/playerStore';

interface Props {
  onSelectTrack: () => void;
}

export const LibraryScreen: React.FC<Props> = ({ onSelectTrack }) => {
  const { activeTrack, setActiveTrack } = usePlayerStore();

  return (
    <div style={{ minHeight: '100vh', background: theme.colors.bg, fontFamily: theme.typography.fontFamily }}>
      <Header title="🎸 Guitar Library" />
      <div style={{ maxWidth: 600, margin: '0 auto', padding: theme.spacing.md }}>
        <div
          style={{
            color: theme.colors.textMuted,
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 12,
          }}
        >
          {tracks.length} Tracks
        </div>
        {tracks.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            active={activeTrack.id === track.id}
            onClick={() => {
              setActiveTrack(track);
              onSelectTrack();
            }}
          />
        ))}
      </div>
    </div>
  );
};
