import { tracks } from '../data/tracks';
import { FRET_MID_X } from '../guitar/constants';

const MAX_VISIBLE_FRET = Math.max(...Object.keys(FRET_MID_X).map(Number));

export function validateTracks(): string[] {
  const errors: string[] = [];
  for (const t of tracks) {
    const total = t.chart.reduce((s, seg) => s + seg.bars, 0);
    if (total !== t.barsPerLoop) {
      errors.push(`Track "${t.title}": chart bars ${total} !== barsPerLoop ${t.barsPerLoop}`);
    }
    for (const seg of t.chart) {
      for (const pos of seg.fingering.positions) {
        if (pos.string < 1 || pos.string > 6) {
          errors.push(`Track "${t.title}" chord "${seg.chord}": invalid string ${pos.string}`);
        }
        if (pos.fret < 1 || pos.fret > MAX_VISIBLE_FRET) {
          errors.push(`Track "${t.title}" chord "${seg.chord}": fret ${pos.fret} out of visible range`);
        }
      }
    }
  }
  return errors;
}
