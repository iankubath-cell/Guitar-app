import React from 'react';
import { GENRE_COLORS } from '../data/genres';
import { theme } from '../app/theme';

interface Props {
  genre: string;
}

export const GenrePill: React.FC<Props> = ({ genre }) => (
  <span
    style={{
      fontSize: 11,
      fontWeight: 600,
      padding: '2px 10px',
      borderRadius: 20,
      background: GENRE_COLORS[genre] ?? theme.colors.accent,
      color: '#fff',
      display: 'inline-block',
    }}
  >
    {genre}
  </span>
);
