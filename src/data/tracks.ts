export type GuitarType = 'acoustic' | 'electric' | 'classical' | 'semiHollow';

export interface FingeringPosition {
  string: number;
  fret: number;
  finger?: number;
}

export interface Fingering {
  positions: FingeringPosition[];
  mutedStrings: number[];
  openStrings: number[];
}

export interface ChartSegment {
  chord: string;
  bars: number;
  fingering: Fingering;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  genre: string;
  guitarType: GuitarType;
  key: string;
  bpm: number;
  timeSignature: string;
  beatsPerBar: 3 | 4;
  barsPerLoop: number;
  audioUrl: string;
  chart: ChartSegment[];
}

const shape = (
  positions: FingeringPosition[],
  mutedStrings: number[] = [],
  openStrings: number[] = []
): Fingering => ({ positions, mutedStrings, openStrings });

const chords = {
  E: shape(
    [
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 1, finger: 3 },
    ],
    [],
    [1, 2, 6]
  ),
  A: shape(
    [
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 2, finger: 3 },
    ],
    [6],
    [1, 5]
  ),
  B7: shape(
    [
      { string: 5, fret: 2, finger: 1 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 3 },
      { string: 1, fret: 2, finger: 4 },
    ],
    [6],
    [4]
  ),
  G: shape(
    [
      { string: 6, fret: 3, finger: 2 },
      { string: 5, fret: 2, finger: 1 },
      { string: 1, fret: 3, finger: 3 },
    ],
    [],
    [2, 3, 4]
  ),
  D: shape(
    [
      { string: 3, fret: 2, finger: 1 },
      { string: 1, fret: 2, finger: 2 },
      { string: 2, fret: 3, finger: 3 },
    ],
    [5, 6],
    [4]
  ),
  C: shape(
    [
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
    ],
    [6],
    [1, 3]
  ),
  Em: shape(
    [
      { string: 5, fret: 2, finger: 1 },
      { string: 4, fret: 2, finger: 2 },
    ],
    [],
    [1, 2, 3, 6]
  ),
  Am: shape(
    [
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 2, finger: 3 },
      { string: 2, fret: 1, finger: 1 },
    ],
    [6],
    [1, 5]
  ),
  Dm: shape(
    [
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 1, finger: 1 },
    ],
    [5, 6],
    [4]
  ),
  F: shape(
    [
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 1, fret: 1, finger: 1 },
    ],
    [5, 6],
    []
  ),
  E7: shape(
    [
      { string: 5, fret: 2, finger: 2 },
      { string: 3, fret: 1, finger: 1 },
    ],
    [],
    [1, 2, 4, 6]
  ),
  A7: shape(
    [
      { string: 4, fret: 2, finger: 2 },
      { string: 2, fret: 2, finger: 3 },
    ],
    [6],
    [1, 3, 5]
  ),
  C7: shape(
    [
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
      { string: 3, fret: 3, finger: 4 },
    ],
    [6],
    [1]
  ),
  D7: shape(
    [
      { string: 3, fret: 2, finger: 1 },
      { string: 2, fret: 1, finger: 2 },
      { string: 1, fret: 2, finger: 3 },
    ],
    [5, 6],
    [4]
  ),
  G7: shape(
    [
      { string: 6, fret: 3, finger: 2 },
      { string: 5, fret: 2, finger: 1 },
      { string: 1, fret: 1, finger: 3 },
    ],
    [],
    [2, 3, 4]
  ),
  A5: shape(
    [
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 3, finger: 4 },
    ],
    [1, 2, 6],
    []
  ),
  D5: shape(
    [
      { string: 4, fret: 1, finger: 1 },
      { string: 3, fret: 3, finger: 3 },
      { string: 2, fret: 3, finger: 4 },
    ],
    [1, 5, 6],
    []
  ),
  E5: shape(
    [
      { string: 6, fret: 1, finger: 1 },
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 3, finger: 4 },
    ],
    [1, 2, 3],
    []
  ),
  Asus2: shape(
    [
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 2, finger: 2 },
    ],
    [6],
    [1, 2, 5]
  ),
  Gmaj7: shape(
    [
      { string: 6, fret: 3, finger: 2 },
      { string: 5, fret: 2, finger: 1 },
      { string: 2, fret: 3, finger: 3 },
      { string: 1, fret: 2, finger: 4 },
    ],
    [],
    [3, 4]
  ),
  Cmaj7: shape(
    [
      { string: 5, fret: 3, finger: 3 },
      { string: 4, fret: 2, finger: 2 },
    ],
    [6],
    [1, 2, 3]
  ),
  A7sus4: shape(
    [
      { string: 4, fret: 2, finger: 2 },
      { string: 3, fret: 2, finger: 3 },
      { string: 2, fret: 3, finger: 4 },
    ],
    [6],
    [1, 5]
  ),
  Fmaj7: shape(
    [
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 2, finger: 2 },
      { string: 2, fret: 1, finger: 1 },
    ],
    [5, 6],
    [1]
  ),
  Gm: shape(
    [
      { string: 6, fret: 3, finger: 2 },
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 3, finger: 4 },
    ],
    [1, 2],
    []
  ),
  Bb: shape(
    [
      { string: 5, fret: 1, finger: 1 },
      { string: 4, fret: 3, finger: 3 },
      { string: 3, fret: 3, finger: 4 },
      { string: 2, fret: 3, finger: 4 },
    ],
    [1, 6],
    []
  ),
  Amaj7: shape(
    [
      { string: 4, fret: 2, finger: 1 },
      { string: 3, fret: 1, finger: 2 },
      { string: 2, fret: 2, finger: 3 },
    ],
    [6],
    [1, 5]
  ),
  Emaj7: shape(
    [
      { string: 5, fret: 2, finger: 2 },
      { string: 4, fret: 1, finger: 1 },
      { string: 3, fret: 1, finger: 3 },
    ],
    [],
    [1, 2, 6]
  ),
};

export const tracks: Track[] = [
  {
    id: 'track-1',
    title: 'Summer Riff',
    artist: 'Demo Band',
    genre: 'Rock',
    guitarType: 'electric',
    key: 'E',
    bpm: 120,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 8,
    audioUrl: '',
    chart: [
      { chord: 'E', bars: 4, fingering: chords.E },
      { chord: 'A', bars: 2, fingering: chords.A },
      { chord: 'B7', bars: 2, fingering: chords.B7 },
    ],
  },
  {
    id: 'track-2',
    title: 'Neon Drive',
    artist: 'Midnight Static',
    genre: 'Rock',
    guitarType: 'electric',
    key: 'A',
    bpm: 132,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 8,
    audioUrl: '',
    chart: [
      { chord: 'A5', bars: 2, fingering: chords.A5 },
      { chord: 'D5', bars: 2, fingering: chords.D5 },
      { chord: 'E5', bars: 2, fingering: chords.E5 },
      { chord: 'D5', bars: 2, fingering: chords.D5 },
    ],
  },
  {
    id: 'track-3',
    title: 'Glass Horizon',
    artist: 'Signal Hearts',
    genre: 'Rock',
    guitarType: 'electric',
    key: 'D',
    bpm: 98,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 12,
    audioUrl: '',
    chart: [
      { chord: 'Em', bars: 3, fingering: chords.Em },
      { chord: 'G', bars: 3, fingering: chords.G },
      { chord: 'D', bars: 3, fingering: chords.D },
      { chord: 'A', bars: 3, fingering: chords.A },
    ],
  },
  {
    id: 'track-4',
    title: 'Porchlight Waltz',
    artist: 'Cedar Lane',
    genre: 'Folk',
    guitarType: 'acoustic',
    key: 'G',
    bpm: 108,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 8,
    audioUrl: '',
    chart: [
      { chord: 'G', bars: 2, fingering: chords.G },
      { chord: 'C', bars: 2, fingering: chords.C },
      { chord: 'Em', bars: 2, fingering: chords.Em },
      { chord: 'D', bars: 2, fingering: chords.D },
    ],
  },
  {
    id: 'track-5',
    title: 'Dust Trail',
    artist: 'Prairie Echo',
    genre: 'Country',
    guitarType: 'acoustic',
    key: 'D',
    bpm: 116,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 12,
    audioUrl: '',
    chart: [
      { chord: 'D', bars: 4, fingering: chords.D },
      { chord: 'G', bars: 4, fingering: chords.G },
      { chord: 'A7', bars: 4, fingering: chords.A7 },
    ],
  },
  {
    id: 'track-6',
    title: 'Willow Lantern',
    artist: 'Hearth & Pine',
    genre: 'Folk',
    guitarType: 'acoustic',
    key: 'C',
    bpm: 92,
    timeSignature: '3/4',
    beatsPerBar: 3,
    barsPerLoop: 12,
    audioUrl: '',
    chart: [
      { chord: 'C', bars: 3, fingering: chords.C },
      { chord: 'G', bars: 3, fingering: chords.G },
      { chord: 'Am', bars: 3, fingering: chords.Am },
      { chord: 'F', bars: 3, fingering: chords.F },
    ],
  },
  {
    id: 'track-7',
    title: 'Velvet Turnaround',
    artist: 'Blue Room Trio',
    genre: 'Blues',
    guitarType: 'semiHollow',
    key: 'E',
    bpm: 94,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 12,
    audioUrl: '',
    chart: [
      { chord: 'E7', bars: 4, fingering: chords.E7 },
      { chord: 'A7', bars: 4, fingering: chords.A7 },
      { chord: 'B7', bars: 2, fingering: chords.B7 },
      { chord: 'A7', bars: 2, fingering: chords.A7 },
    ],
  },
  {
    id: 'track-8',
    title: 'Late Train Swing',
    artist: 'Platform Five',
    genre: 'Jazz',
    guitarType: 'semiHollow',
    key: 'G',
    bpm: 110,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 8,
    audioUrl: '',
    chart: [
      { chord: 'G7', bars: 2, fingering: chords.G7 },
      { chord: 'C7', bars: 2, fingering: chords.C7 },
      { chord: 'D7', bars: 2, fingering: chords.D7 },
      { chord: 'G7', bars: 2, fingering: chords.G7 },
    ],
  },
  {
    id: 'track-9',
    title: 'Sea Glass Bossa',
    artist: 'Mar Azul Duo',
    genre: 'Bossa',
    guitarType: 'semiHollow',
    key: 'A',
    bpm: 102,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 8,
    audioUrl: '',
    chart: [
      { chord: 'Amaj7', bars: 2, fingering: chords.Amaj7 },
      { chord: 'Dm', bars: 2, fingering: chords.Dm },
      { chord: 'E7', bars: 2, fingering: chords.E7 },
      { chord: 'Amaj7', bars: 2, fingering: chords.Amaj7 },
    ],
  },
  {
    id: 'track-10',
    title: 'Courtyard Study',
    artist: 'Lucia Verde',
    genre: 'Classical',
    guitarType: 'classical',
    key: 'A minor',
    bpm: 84,
    timeSignature: '3/4',
    beatsPerBar: 3,
    barsPerLoop: 12,
    audioUrl: '',
    chart: [
      { chord: 'Am', bars: 3, fingering: chords.Am },
      { chord: 'E', bars: 3, fingering: chords.E },
      { chord: 'F', bars: 3, fingering: chords.F },
      { chord: 'E', bars: 3, fingering: chords.E },
    ],
  },
  {
    id: 'track-11',
    title: 'Moonlit Aria',
    artist: 'Casa del Sol',
    genre: 'Classical',
    guitarType: 'classical',
    key: 'D minor',
    bpm: 76,
    timeSignature: '3/4',
    beatsPerBar: 3,
    barsPerLoop: 12,
    audioUrl: '',
    chart: [
      { chord: 'Dm', bars: 4, fingering: chords.Dm },
      { chord: 'Bb', bars: 4, fingering: chords.Bb },
      { chord: 'A', bars: 4, fingering: chords.A },
    ],
  },
  {
    id: 'track-12',
    title: 'Garden Pavane',
    artist: 'Isla Romero',
    genre: 'Classical',
    guitarType: 'classical',
    key: 'C',
    bpm: 88,
    timeSignature: '4/4',
    beatsPerBar: 4,
    barsPerLoop: 8,
    audioUrl: '',
    chart: [
      { chord: 'Cmaj7', bars: 2, fingering: chords.Cmaj7 },
      { chord: 'Gmaj7', bars: 2, fingering: chords.Gmaj7 },
      { chord: 'A7sus4', bars: 2, fingering: chords.A7sus4 },
      { chord: 'Fmaj7', bars: 2, fingering: chords.Fmaj7 },
    ],
  },
];
