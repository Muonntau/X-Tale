/**
 * A small original music-box loop. It stays silent until the reader asks.
 */
const PHRASE = [293.66, 349.23, 440, 392, 349.23, 293.66, 329.63, 349.23, 440, 523.25, 440, 392, 349.23, 329.63, 293.66, 261.63];

export class MusicBox {
  private ctx: AudioContext | null = null;
  private timer = 0;
  private step = 0;
  private playing = false;

  get on(): boolean {
    return this.playing;
  }

  toggle(): boolean {
    if (this.playing) {
      this.stop();
      return false;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) this.ctx = new AudioCtx();
    void this.ctx.resume();
    this.playing = true;
    this.arm();
    return true;
  }

  private arm(): void {
    window.clearInterval(this.timer);
    this.timer = window.setInterval(() => this.pluck(), 520);
    this.pluck();
  }

  private pluck(): void {
    if (!this.playing || !this.ctx) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'triangle';
    osc.frequency.value = PHRASE[this.step % PHRASE.length];
    this.step += 1;
    filter.type = 'lowpass';
    filter.frequency.value = 1800;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  private stop(): void {
    this.playing = false;
    window.clearInterval(this.timer);
  }
}
