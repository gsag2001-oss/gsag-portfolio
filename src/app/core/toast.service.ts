import { DestroyRef, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ToastTone = 'success' | 'info' | 'error';

export interface Toast {
  readonly id: number;
  readonly message: string;
  readonly tone: ToastTone;
  /** Set briefly before removal, so the exit animation can play. */
  readonly leaving?: boolean;
}

/** Matches the exit animation in the toast host. */
const LEAVE_MS = 220;

/** How many toasts can be on screen at once; older ones make way. */
const MAX_VISIBLE = 3;

/**
 * Short, polite confirmations for completed actions (copied, shared, tour
 * finished). The host component announces them through a live region and
 * animates them in and out; on the server nothing is shown.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private nextId = 1;

  readonly toasts = signal<readonly Toast[]>([]);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach((timer) => clearTimeout(timer)));
  }

  show(message: string, tone: ToastTone = 'success', duration = 2800): void {
    if (!this.isBrowser) return;
    const toast: Toast = { id: this.nextId++, message, tone };
    this.toasts.update((list) => [...list, toast].slice(-MAX_VISIBLE));
    this.timers.set(
      toast.id,
      setTimeout(() => this.dismiss(toast.id), duration),
    );
  }

  dismiss(id: number): void {
    clearTimeout(this.timers.get(id));
    this.toasts.update((list) =>
      list.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast)),
    );
    this.timers.set(
      id,
      setTimeout(() => {
        this.timers.delete(id);
        this.toasts.update((list) => list.filter((toast) => toast.id !== id));
      }, LEAVE_MS),
    );
  }
}
