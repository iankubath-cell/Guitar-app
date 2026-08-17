import { create } from 'zustand';
import type { Track } from '../data/tracks';
import { tracks } from '../data/tracks';

interface PlayerState {
  activeTrack: Track;
  queue: Track[];
  playing: boolean;
  currentTime: number;
  setActiveTrack: (track: Track) => void;
  setPlaying: (v: boolean) => void;
  setCurrentTime: (t: number) => void;
  nextTrack: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  activeTrack: tracks[0],
  queue: tracks,
  playing: false,
  currentTime: 0,
  setActiveTrack: (track) => set({ activeTrack: track, playing: false, currentTime: 0 }),
  setPlaying: (v) => set({ playing: v }),
  setCurrentTime: (t) => set({ currentTime: t }),
  nextTrack: () => {
    const { activeTrack, queue } = get();
    const idx = queue.findIndex((t) => t.id === activeTrack.id);
    const next = queue[(idx + 1) % queue.length];
    set({ activeTrack: next, playing: false, currentTime: 0 });
  },
}));
