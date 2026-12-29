import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('shows a toast, then plays its exit and removes it', () => {
    const toasts = TestBed.inject(ToastService);
    toasts.show('Saved', 'success', 1000);
    expect(toasts.toasts()).toEqual([{ id: 1, message: 'Saved', tone: 'success' }]);

    vi.advanceTimersByTime(1000);
    expect(toasts.toasts()[0].leaving).toBe(true);
    vi.advanceTimersByTime(220);
    expect(toasts.toasts()).toEqual([]);
  });

  it('keeps at most three on screen', () => {
    const toasts = TestBed.inject(ToastService);
    ['a', 'b', 'c', 'd'].forEach((message) => toasts.show(message));
    expect(toasts.toasts().map((toast) => toast.message)).toEqual(['b', 'c', 'd']);
  });

  it('dismisses on request', () => {
    const toasts = TestBed.inject(ToastService);
    toasts.show('Hello');
    toasts.dismiss(toasts.toasts()[0].id);
    vi.advanceTimersByTime(220);
    expect(toasts.toasts()).toEqual([]);
  });

  it('shows nothing on the server', () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    const toasts = TestBed.inject(ToastService);
    toasts.show('Hello');
    expect(toasts.toasts()).toEqual([]);
  });
});
