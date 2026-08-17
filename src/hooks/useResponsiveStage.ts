import { useEffect, useState } from 'react';

export function useResponsiveStage(): { width: number; height: number } {
  const [size, setSize] = useState({ width: Math.min(window.innerWidth - 32, 900), height: 0 });

  useEffect(() => {
    const update = () => {
      const w = Math.max(280, Math.min(window.innerWidth - 32, 900));
      setSize({ width: w, height: w * (240 / 900) });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return size;
}
