import { ChangeDetectionStrategy, Component, output } from '@angular/core';

@Component({
  selector: 'app-save-info',
  imports: [],
  templateUrl: './save-info.html',
  styleUrl: './save-info.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SaveInfo {
  readonly save = output<void>();

  protected onSave(): void {
    this.save.emit();
  }
}
