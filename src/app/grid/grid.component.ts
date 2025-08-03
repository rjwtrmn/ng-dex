import { ChangeDetectionStrategy, Component } from '@angular/core';

import { GridItemComponent } from '../grid-item/grid-item.component';
import { Type } from '../type/type.const';

@Component({
  selector: 'dex-grid',
  templateUrl: './grid.component.html',
  imports: [GridItemComponent],
  styleUrl: './grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GridComponent {
  type1 = Type.GRASS;
  type2 = Type.POISON;
}
