import { useEffect, useState } from 'react';

export function useOrientation(): 'portrait' | 'landscape' {
  const getOrientation = () =>
    window.innerWidth < window.innerHeight ? 'portrait' : 'landscape';

  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>(getOrientation);

  useEffect(() => {
    const handler = () => {
      setOrientation(getOrientation());
    };
    window.addEventListener('resize', handler);
    window.addEventListener('orientationchange', handler);
    return () => {
      window.removeEventListener('resize', handler);
      window.removeEventListener('orientationchange', handler);
    };
  }, []);

  return orientation;
}
