import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ASSEMBLY, SECTIONS } from '../content/sections';

export const TOUR_STOPS = [
  { id: 'top', title: ASSEMBLY.nav, narration: ASSEMBLY.narration },
  ...SECTIONS.map((s) => ({ id: s.id, title: s.nav, narration: s.narration })),
];

/** State for the guided tour of the home page; the panel does the scrolling. */
@Injectable({ providedIn: 'root' })
export class TourService {
  private readonly router = inject(Router);

  readonly stops = TOUR_STOPS;
  readonly open = signal(false);
  readonly index = signal(0);
  readonly current = computed(() => this.stops[this.index()]);
  readonly isFirst = computed(() => this.index() === 0);
  readonly isLast = computed(() => this.index() === this.stops.length - 1);
  readonly percent = computed(() => Math.round(((this.index() + 1) / this.stops.length) * 100));

  async start(at = 0): Promise<void> {
    if (this.router.url.split(/[?#]/)[0] !== '/') await this.router.navigateByUrl('/');
    this.goTo(at);
    this.open.set(true);
  }

  goTo(index: number): void {
    this.index.set(Math.min(Math.max(index, 0), this.stops.length - 1));
  }

  next(): void {
    this.goTo(this.index() + 1);
  }

  previous(): void {
    this.goTo(this.index() - 1);
  }

  close(): void {
    this.open.set(false);
  }
}
