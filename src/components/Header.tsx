import React from 'react';
import { theme } from '../app/theme';

interface Props {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
}

export const Header: React.FC<Props> = ({ title, showBack, onBack }) => (
  <header
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      borderBottom: `1px solid ${theme.colors.surface}`,
    }}
  >
    {showBack && (
      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: 'none',
          color: theme.colors.accentLight,
          cursor: 'pointer',
          fontSize: 20,
        }}
      >
        ←
      </button>
    )}
    <span
      style={{
        color: theme.colors.text,
        fontFamily: theme.typography.fontFamily,
        fontSize: theme.typography.sizes.xl,
        fontWeight: 700,
      }}
    >
      {title}
    </span>
  </header>
);
