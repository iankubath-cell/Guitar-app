export const VIEWBOX_WIDTH = 900;
export const VIEWBOX_HEIGHT = 240;

export const NECK = {
  nutX: 100,
  endX: 860,
  topY: 60,
  bottomY: 180,
  get spanX() {
    return this.endX - this.nutX;
  },
  get spanY() {
    return this.bottomY - this.topY;
  },
};

export const STRING_Y: Record<number, number> = {
  1: 68,
  2: 92,
  3: 116,
  4: 140,
  5: 164,
  6: 188,
};

export const FRET_X: Record<number, number> = {
  0: NECK.nutX,
  1: 212,
  2: 324,
  3: 436,
  4: 548,
  5: 660,
  6: 772,
  7: NECK.endX,
};

export const FRET_MID_X: Record<number, number> = {
  1: (NECK.nutX + 212) / 2,
  2: (212 + 324) / 2,
  3: (324 + 436) / 2,
  4: (436 + 548) / 2,
  5: (548 + 660) / 2,
};

export const MUTE_OPEN_X = 70;
