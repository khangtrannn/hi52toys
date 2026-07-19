import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  output,
  signal,
} from '@angular/core';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-contact-form',
  imports: [],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactForm {
  readonly validChange = output<boolean>();

  protected readonly email = signal('');
  protected readonly touched = signal(false);
  protected readonly newsOptIn = signal(false);

  protected readonly emailValid = computed(() => EMAIL_PATTERN.test(this.email()));

  protected readonly showError = computed(() => this.touched() && !this.emailValid());

  constructor() {
    effect(() => {
      this.validChange.emit(this.emailValid());
    });
  }

  protected onEmailInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
  }

  protected onEmailBlur(): void {
    this.touched.set(true);
  }

  protected onNewsOptInToggle(): void {
    this.newsOptIn.update((value) => !value);
  }
}
