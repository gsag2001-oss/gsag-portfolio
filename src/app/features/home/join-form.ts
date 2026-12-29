import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Lang, Text } from '../../content/models';
import { CONTACT, SCHOOL } from '../../content/school';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { ToastService } from '../../core/toast.service';

export interface Application {
  readonly name: string;
  readonly batch: string;
  readonly phone: string;
  readonly place: string;
  readonly memory: string;
}

type Field = keyof Application;
const FIELDS: readonly Field[] = ['name', 'batch', 'phone', 'place', 'memory'];

const LABELS: Readonly<Record<Field, Text>> = {
  name: UI.fName,
  batch: UI.fBatch,
  phone: UI.fPhone,
  place: UI.fPlace,
  memory: UI.fMemory,
};
const ERRORS: Readonly<Record<Field, Text>> = {
  name: UI.eName,
  batch: UI.eBatch,
  phone: UI.ePhone,
  place: UI.ePlace,
  memory: UI.eMemory,
};

export function batchYear(control: AbstractControl<string>) {
  const year = Number(control.value);
  const ok = Number.isInteger(year) && year > SCHOOL.founded && year <= new Date().getFullYear();
  return !control.value || ok ? null : { batch: true };
}

/** The application as plain text, ready to send. */
export function composeApplication(value: Application, lang: Lang): string {
  const lines = FIELDS.filter((f) => value[f].trim()).map(
    (f) => `${LABELS[f][lang]}: ${value[f].trim()}`,
  );
  return [UI.applicationHeading[lang], ...lines].join('\n');
}

/**
 * Membership application: a typed Reactive Form. There is no backend; a valid
 * submit composes the message for the visitor to send.
 */
@Component({
  selector: 'app-join-form',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './join-form.html',
  styleUrl: './join-form.scss',
})
export class JoinForm {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly i18n = inject(I18nService);
  private readonly toasts = inject(ToastService);
  protected readonly t = this.i18n.t;
  protected readonly ui = UI;
  protected readonly labels = LABELS;
  protected readonly errors = ERRORS;
  protected readonly fields = FIELDS;

  readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    batch: ['', [Validators.required, batchYear]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s-]{10,18}$/)]],
    place: ['', [Validators.required, Validators.maxLength(120)]],
    memory: ['', [Validators.maxLength(600)]],
  });

  protected readonly submitted = signal(false);
  private readonly sent = signal<Application | null>(null);
  /** Recomposed when the language changes. */
  protected readonly message = computed(() => {
    const value = this.sent();
    return value ? composeApplication(value, this.i18n.lang()) : null;
  });
  protected readonly whatsappHref = computed(
    () => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(this.message() ?? '')}`,
  );
  protected readonly emailHref = computed(() =>
    CONTACT.email
      ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(this.t(UI.applicationHeading))}&body=${encodeURIComponent(this.message() ?? '')}`
      : null,
  );
  private readonly status = toSignal(this.form.statusChanges, { initialValue: this.form.status });
  protected readonly invalid = computed(() => {
    this.status();
    return FIELDS.filter((f) => this.form.controls[f].invalid);
  });

  protected showError(field: Field): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  protected submit(): void {
    this.submitted.set(true);
    const first = FIELDS.find((f) => this.form.controls[f].invalid);
    if (first) {
      this.form.markAllAsTouched();
      this.host.nativeElement.querySelector<HTMLElement>(`#join-${first}`)?.focus();
      return;
    }
    this.sent.set(this.form.getRawValue());
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.message() ?? '');
      this.toasts.show(this.t(UI.copied));
    } catch {
      this.toasts.show(this.t(UI.copyFailed), 'error');
    }
  }

  protected reset(): void {
    this.form.reset();
    this.submitted.set(false);
    this.sent.set(null);
  }
}
