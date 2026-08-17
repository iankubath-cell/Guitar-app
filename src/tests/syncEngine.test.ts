import { getLoopDuration } from '../audio/LoopMath';
import { resolveSyncState } from '../audio/SyncEngine';

const chart = [
  { chord: 'C', bars: 4, fingering: { positions: [], mutedStrings: [], openStrings: [] } },
  { chord: 'G', bars: 4, fingering: { positions: [], mutedStrings: [], openStrings: [] } },
];

describe('SyncEngine', () => {
  test('resolves first segment at t=0', () => {
    const s = resolveSyncState(0, 120, 4, 8, chart);
    expect(s.activeSegmentIndex).toBe(0);
    expect(s.currentBar).toBe(0);
  });

  test('resolves second segment at bar 5', () => {
    const s = resolveSyncState(10, 120, 4, 8, chart);
    expect(s.activeSegmentIndex).toBe(1);
  });

  test('loopProgress reaches ~1 near end', () => {
    const duration = getLoopDuration(120, 4, 8);
    const s = resolveSyncState(duration - 0.01, 120, 4, 8, chart);
    expect(s.loopProgress).toBeGreaterThan(0.99);
  });

  test('loopProgress wraps on loop boundary', () => {
    const duration = getLoopDuration(120, 4, 8);
    const s = resolveSyncState(duration + 0.5, 120, 4, 8, chart);
    expect(s.loopProgress).toBeGreaterThanOrEqual(0);
    expect(s.loopProgress).toBeLessThan(1);
  });

  test('3/4 time signature resolves correctly', () => {
    const chart34 = [
      { chord: 'Am', bars: 4, fingering: { positions: [], mutedStrings: [], openStrings: [] } },
      { chord: 'E', bars: 4, fingering: { positions: [], mutedStrings: [], openStrings: [] } },
    ];
    const duration = getLoopDuration(120, 3, 8);
    expect(duration).toBe(12);
    const s = resolveSyncState(0, 120, 3, 8, chart34);
    expect(s.activeSegmentIndex).toBe(0);
  });
});
