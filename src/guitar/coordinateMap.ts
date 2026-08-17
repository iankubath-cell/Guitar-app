import { FRET_MID_X, STRING_Y } from './constants';

export function getDotCoords(string: number, fret: number): { x: number; y: number } {
  const x = FRET_MID_X[fret] ?? 150;
  const y = STRING_Y[string] ?? 120;
  return { x, y };
}
