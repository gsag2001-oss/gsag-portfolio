import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

/**
 * The school bell, synthesised with the Web Audio API: a struck brass plate is
 * a few inharmonic partials with fast attack and long decay. Plays only when
 * the visitor presses it.
 */
@Injectable({ providedIn: 'root' })
export class BellService {
  private readonly window = inject(DOCUMENT).defaultView;
  private context: AudioContext | undefined;
  /** Increments on every ring, so the icon can replay its swing. */
  readonly rings = signal(0);

  ring(strikes = 3): void {
    this.rings.update((n) => n + 1);
    const Ctor = this.window?.AudioContext;
    if (!Ctor) return;
    const ctx = (this.context ??= new Ctor());
    void ctx.resume();
    for (let s = 0; s < strikes; s++) {
      const at = ctx.currentTime + s * 0.32;
      [1, 2.76, 5.4, 8.93].forEach((ratio, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 620 * ratio;
        gain.gain.setValueAtTime(0.16 / (i + 1), at);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.4 / (i + 1));
        osc.connect(gain).connect(ctx.destination);
        osc.start(at);
        osc.stop(at + 1.5);
      });
    }
  }
}
