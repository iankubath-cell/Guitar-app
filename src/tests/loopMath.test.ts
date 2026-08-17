import { getCurrentBar, getLoopDuration, getLoopPosition, getLoopProgress } from '../audio/LoopMath';

describe('LoopMath', () => {
  test('4/4 8-bar loop duration at 120bpm', () => {
    expect(getLoopDuration(120, 4, 8)).toBe(16);
  });

  test('3/4 12-bar loop duration at 120bpm', () => {
    expect(getLoopDuration(120, 3, 12)).toBe(18);
  });

  test('loopPosition wraps correctly', () => {
    expect(getLoopPosition(17, 16)).toBeCloseTo(1);
  });

  test('currentBar 0 at t=0', () => {
    expect(getCurrentBar(0, 120, 4)).toBe(0);
  });

  test('currentBar 1 at t=2', () => {
    expect(getCurrentBar(2, 120, 4)).toBe(1);
  });

  test('loopProgress 0 at start', () => {
    expect(getLoopProgress(0, 16)).toBe(0);
  });

  test('loopProgress 0.5 at midpoint', () => {
    expect(getLoopProgress(8, 16)).toBe(0.5);
  });
});
