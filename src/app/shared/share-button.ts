import { ChangeDetectionStrategy, Component, DOCUMENT, inject, input } from '@angular/core';
import { UI } from '../content/ui';
import { I18nService } from '../core/i18n.service';
import { ToastService } from '../core/toast.service';

/** Native share sheet where the device has one, otherwise copies the link. */
@Component({
  selector: 'app-share-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" class="pill pill--sm" (click)="share()">
      <span aria-hidden="true">↗</span> {{ t(ui.share) }}
    </button>
  `,
})
export class ShareButton {
  readonly url = input.required<string>();
  readonly title = input.required<string>();

  protected readonly ui = UI;
  protected readonly t = inject(I18nService).t;
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly toasts = inject(ToastService);

  async share(): Promise<void> {
    const data = { title: this.title(), url: this.url() };
    const nav = this.window?.navigator;
    if (nav?.share && (!nav.canShare || nav.canShare(data))) {
      try {
        await nav.share(data);
        this.toasts.show(this.t(UI.shared));
        return;
      } catch (error) {
        // Closing the share sheet is not a failure.
        if ((error as DOMException)?.name === 'AbortError') return;
      }
    }
    try {
      await nav?.clipboard.writeText(this.url());
      this.toasts.show(this.t(UI.linkCopied));
    } catch {
      this.toasts.show(this.t(UI.linkFailed), 'error');
    }
  }
}
