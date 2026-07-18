import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-collection-page',
  templateUrl: './collection-page.html',
  styleUrl: './collection-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionPage {}
