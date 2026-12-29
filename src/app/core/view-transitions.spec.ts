import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { pathOf } from './view-transitions';

@Component({ template: '' })
class Blank {}

describe('pathOf', () => {
  it('serialises the matched path, ignoring fragments', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'work/:slug', component: Blank }])],
    });
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/work/duovio#impact');
    expect(pathOf(router.routerState.snapshot.root)).toBe('/work/duovio');
  });
});
