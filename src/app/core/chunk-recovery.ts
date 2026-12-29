import { DOCUMENT, inject } from '@angular/core';
import type { NavigationError } from '@angular/router';

/** What browsers say when a lazily loaded script cannot be fetched. */
const LOAD_FAILURE = /dynamically imported module|importing a module script failed|ChunkLoadError/i;

/**
 * A new deployment replaces the script files, so a tab opened before it can no
 * longer fetch a page's code and a click would silently do nothing. Loading the
 * destination in full picks up the new files instead.
 */
export function recoverFromStaleBuild(error: NavigationError): void {
  const view = inject(DOCUMENT).defaultView;
  if (!view || !LOAD_FAILURE.test(String(error.error))) return;
  const target = new URL(error.url, view.location.origin);
  // Never reload the page we are already on, which could loop.
  if (target.pathname === view.location.pathname) return;
  view.location.assign(target.href);
}
