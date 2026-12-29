import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  inject,
  input,
  numberAttribute,
} from '@angular/core';

/**
 * Fades and lifts an element into place the first time it scrolls into view.
 *
 * Progressive by design: prerendered HTML is fully visible, and the effect is
 * only armed in the browser, for elements still below the fold, when the user
 * has not asked for reduced motion.
 */
@Directive({
  selector: '[appReveal]',
})
export class RevealDirective {
  /** Stagger delay in milliseconds. */
  readonly revealDelay = input(0, { transform: numberAttribute });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const element = this.host.nativeElement;
      const view = element.ownerDocument.defaultView;
      if (
        !view ||
        !('IntersectionObserver' in view) ||
        view.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        element.getBoundingClientRect().top < view.innerHeight
      ) {
        return;
      }

      element.style.setProperty('--reveal-delay', `${this.revealDelay()}ms`);
      element.classList.add('reveal-armed');

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            element.classList.add('reveal-in');
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
