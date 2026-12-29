import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  inject,
} from '@angular/core';

/**
 * Feeds the pointer position to the card under it, so the card's edge catches
 * a soft light (see the `spotlight` mixin). Mouse only; one passive listener,
 * at most one style write per frame. Loaded once the page is idle.
 */
@Component({
  selector: 'app-pointer-glow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
})
export class PointerGlow {
  constructor() {
    const doc = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);
    // Whether an element carries the card marker; fixed by its styles, so cached.
    const marked = new WeakMap<Element, boolean>();
    const isMarked = (el: Element): boolean => {
      let value = marked.get(el);
      if (value === undefined) {
        value = getComputedStyle(el).getPropertyValue('--glow-card').trim() === '1';
        marked.set(el, value);
      }
      return value;
    };
    // The marker is registered as non-inheriting; where that is unsupported it
    // inherits, so the card is the outermost marked element of the run.
    const cardFor = (start: Element | null): HTMLElement | null => {
      for (let el = start; el && el !== doc.body; el = el.parentElement) {
        const parent = el.parentElement;
        if (isMarked(el) && !(parent && parent !== doc.body && isMarked(parent))) {
          return el as HTMLElement;
        }
      }
      return null;
    };

    afterNextRender(() => {
      const view = doc.defaultView;
      if (!view?.matchMedia('(hover: hover)').matches) return;
      let pending: PointerEvent | null = null;
      let frame = 0;
      const apply = () => {
        frame = 0;
        const event = pending;
        const card = event && cardFor(event.target as Element);
        if (!event || !card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(event.clientX - box.left)}px`);
        card.style.setProperty('--my', `${Math.round(event.clientY - box.top)}px`);
      };
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        pending = event;
        frame ||= view.requestAnimationFrame(apply);
      };
      doc.addEventListener('pointermove', onMove, { passive: true });
      destroyRef.onDestroy(() => {
        doc.removeEventListener('pointermove', onMove);
        view.cancelAnimationFrame(frame);
      });
    });
  }
}
