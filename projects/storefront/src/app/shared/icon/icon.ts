import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { ICON_SVG, IconName } from './icon.registry';

@Component({
  selector: 'app-icon',
  imports: [],
  template: '',
  styleUrl: './icon.scss',
  host: {
    class: 'app-icon',
    '[innerHTML]': 'svg()',
    'aria-hidden': 'true',
  },
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  private readonly sanitizer = inject(DomSanitizer);

  readonly name = input.required<IconName>();

  protected readonly svg = computed<SafeHtml>(() => {
    const svg = ICON_SVG[this.name()];

    if (!svg) {
      throw new Error(`Unknown icon: ${this.name()}`);
    }

    return this.sanitizer.bypassSecurityTrustHtml(svg);
  });
}
