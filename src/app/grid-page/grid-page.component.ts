import { ChangeDetectionStrategy, Component } from '@angular/core';

import { GridComponent } from '../grid/grid.component';

@Component({
  selector: 'dex-grid-page',
  imports: [GridComponent],
  templateUrl: './grid-page.component.html',
  styleUrl: './grid-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GridPageComponent {}
