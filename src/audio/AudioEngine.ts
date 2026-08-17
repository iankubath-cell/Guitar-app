export class AudioEngine {
  private audio: HTMLAudioElement | null = null;
  private _src = '';

  load(url: string) {
    if (url === this._src) return;
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
    }
    this._src = url;
    this.audio = new Audio(url);
    this.audio.loop = false;
  }

  play() {
    this.audio?.play().catch(() => {});
  }

  pause() {
    this.audio?.pause();
  }

  get currentTime(): number {
    return this.audio?.currentTime ?? 0;
  }

  get paused(): boolean {
    return this.audio?.paused ?? true;
  }
}

export const audioEngine = new AudioEngine();
