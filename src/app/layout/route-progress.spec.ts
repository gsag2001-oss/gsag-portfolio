import { TestBed } from '@angular/core/testing';
import { NavigationEnd, NavigationStart, Router, Event as RouterEvent } from '@angular/router';
import { Subject } from 'rxjs';
import { RouteProgress } from './route-progress';

describe('RouteProgress', () => {
  let events: Subject<RouterEvent>;

  beforeEach(() => {
    vi.useFakeTimers();
    events = new Subject<RouterEvent>();
    TestBed.configureTestingModule({ providers: [{ provide: Router, useValue: { events } }] });
  });
  afterEach(() => vi.useRealTimers());

  function phase(fixture: { nativeElement: HTMLElement; detectChanges(): void }) {
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('.bar')?.getAttribute('data-phase');
  }

  it('shows only for navigations slower than 120 ms, then completes and hides', () => {
    const fixture = TestBed.createComponent(RouteProgress);
    expect(phase(fixture)).toBe('idle');

    events.next(new NavigationStart(1, '/work/demo'));
    vi.advanceTimersByTime(100);
    expect(phase(fixture)).toBe('idle');
    vi.advanceTimersByTime(30);
    expect(phase(fixture)).toBe('loading');

    events.next(new NavigationEnd(1, '/work/demo', '/work/demo'));
    expect(phase(fixture)).toBe('done');
    vi.advanceTimersByTime(600);
    expect(phase(fixture)).toBe('idle');
  });

  it('stays hidden for fast navigations', () => {
    const fixture = TestBed.createComponent(RouteProgress);
    events.next(new NavigationStart(1, '/'));
    events.next(new NavigationEnd(1, '/', '/'));
    vi.advanceTimersByTime(1000);
    expect(phase(fixture)).toBe('idle');
  });
});
