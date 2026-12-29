import { RenderMode, ServerRoute } from '@angular/ssr';
import { STORIES } from './content/stories';

/** Every page is prerendered to static HTML at build time. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'stories/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => STORIES.map(({ slug }) => ({ slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
