import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UI } from '../content/ui';
import { I18nService } from '../core/i18n.service';
import { ToastService } from '../core/toast.service';

/**
 * Renders toasts just below the header. The container is a polite live region,
 * so each message is announced once; toasts slide in, and fade out on dismiss
 * (plain CSS animations, so no animation runtime is shipped).
 */
@Component({
  selector: 'app-toast-host',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toasts" role="status" aria-live="polite" aria-atomic="false">
      @for (toast of toasts.toasts(); track toast.id) {
        <div class="toast" [attr.data-tone]="toast.tone" [class.is-leaving]="toast.leaving">
          <span class="toast__icon" aria-hidden="true">
            @switch (toast.tone) {
              @case ('error') {
                <svg viewBox="0 0 16 16" width="14" height="14">
                  <path
                    d="M8 4.5v4.2M8 11.2v.3"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                  />
                </svg>
              }
              @default {
                <svg viewBox="0 0 16 16" width="14" height="14">
                  <path
                    class="toast__check"
                    d="M3.5 8.4l2.9 2.8 6-6.4"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.9"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    pathLength="1"
                  />
                </svg>
              }
            }
          </span>
          <span class="toast__text">{{ toast.message }}</span>
          <button
            type="button"
            class="toast__close"
            [attr.aria-label]="t(ui.dismiss)"
            (click)="toasts.dismiss(toast.id)"
          >
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    @use 'mixins' as *;

    .toasts {
      position: fixed;
      top: calc(var(--header-height) + 0.5rem);
      left: 50%;
      z-index: 80;
      display: grid;
      justify-items: center;
      gap: 0.5rem;
      width: min(calc(100vw - 2 * var(--gutter)), 26rem);
      translate: -50% 0;
      pointer-events: none;
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.55rem 0.55rem 0.55rem 0.7rem;
      border: 1px solid var(--line-strong);
      border-radius: var(--radius-m);
      background: color-mix(in srgb, var(--paper-raised) 92%, transparent);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: var(--shadow-md);
      color: var(--ink);
      font-size: var(--step--1);
      font-weight: 500;
      pointer-events: auto;
    }

    .toast__icon {
      display: grid;
      place-items: center;
      flex: none;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 50%;
      background: var(--accent-soft);
      color: var(--accent);
    }

    .toast[data-tone='error'] .toast__icon {
      background: color-mix(in srgb, var(--danger) 14%, transparent);
      color: var(--danger);
    }

    .toast__close {
      display: grid;
      place-items: center;
      flex: none;
      width: 1.75rem;
      height: 1.75rem;
      margin-left: 0.25rem;
      border: 0;
      border-radius: var(--radius-s);
      background: transparent;
      color: var(--ink-muted);
      cursor: pointer;

      @include hover {
        background: var(--paper-sunken);
        color: var(--ink);
      }
    }

    @include motion-ok {
      .toast {
        animation: toast-in 380ms var(--ease-out) both;
      }

      .toast__check {
        stroke-dasharray: 1;
        animation: draw 420ms var(--ease-out) 160ms both;
      }

      .toast.is-leaving {
        animation: toast-out 220ms var(--ease-in-out) both;
      }
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateY(-10px) scale(0.96);
      }
    }

    @keyframes toast-out {
      to {
        opacity: 0;
        transform: translateY(-6px) scale(0.97);
      }
    }

    @keyframes draw {
      from {
        stroke-dashoffset: 1;
      }
      to {
        stroke-dashoffset: 0;
      }
    }
  `,
})
export class ToastHost {
  protected readonly toasts = inject(ToastService);
  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
}
