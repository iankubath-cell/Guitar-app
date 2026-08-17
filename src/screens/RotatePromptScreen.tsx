import React from 'react';
import { theme } from '../app/theme';

export const RotatePromptScreen: React.FC = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: theme.colors.bg,
      color: theme.colors.text,
      fontFamily: theme.typography.fontFamily,
      gap: 16,
    }}
  >
    <div style={{ fontSize: 64 }}>📱</div>
    <div style={{ fontSize: 24, fontWeight: 700 }}>Rotate your device</div>
    <div style={{ color: theme.colors.textMuted, fontSize: 14 }}>
      The guitar player works best in landscape mode.
    </div>
  </div>
);
