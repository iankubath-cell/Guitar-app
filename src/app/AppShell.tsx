import React, { useEffect, useState } from 'react';
import { validateTracks } from '../utils/validation';
import { LibraryScreen } from '../screens/LibraryScreen';
import { PlayerScreen } from '../screens/PlayerScreen';

type Screen = 'library' | 'player';

export const AppShell: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('library');

  useEffect(() => {
    const errors = validateTracks();
    if (errors.length > 0) {
      // eslint-disable-next-line no-console
      console.error(errors.join('\n'));
    }
  }, []);

  return screen === 'library' ? (
    <LibraryScreen onSelectTrack={() => setScreen('player')} />
  ) : (
    <PlayerScreen onBack={() => setScreen('library')} />
  );
};
