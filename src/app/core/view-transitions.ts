import { ActivatedRouteSnapshot, ViewTransitionInfo } from '@angular/router';

/**
 * Only animate real page changes. Fragment-only navigations (in-page anchors)
 * and users who prefer reduced motion skip the transition entirely.
 */
export function onViewTransitionCreated({ transition, from, to }: ViewTransitionInfo): void {
  const reducedMotion =
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || pathOf(from) === pathOf(to)) {
    transition.skipTransition();
  }
}

/** Serialises the matched path (without query or fragment) of a route tree. */
export function pathOf(snapshot: ActivatedRouteSnapshot): string {
  const segments: string[] = [];
  let route: ActivatedRouteSnapshot | null = snapshot.root;
  while (route) {
    segments.push(...route.url.map((segment) => segment.path));
    route = route.firstChild;
  }
  return `/${segments.join('/')}`;
}
