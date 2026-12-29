import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router, Routes } from '@angular/router';
import { Story } from './content/models';
import { findStory } from './content/stories';

export const storyResolver: ResolveFn<Story> = (route) => {
  const router = inject(Router);
  return (
    findStory(route.paramMap.get('slug') ?? '') ??
    new RedirectCommand(router.parseUrl('/404'), { skipLocationChange: true })
  );
};

const notFound = () => import('./features/not-found/not-found-page').then((m) => m.NotFoundPage);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'stories/:slug',
    loadComponent: () => import('./features/story/story-page').then((m) => m.StoryPage),
    resolve: { story: storyResolver },
  },
  {
    path: 'album',
    loadComponent: () => import('./features/album/album-page').then((m) => m.AlbumPage),
  },
  { path: '404', loadComponent: notFound },
  { path: '**', loadComponent: notFound },
];
