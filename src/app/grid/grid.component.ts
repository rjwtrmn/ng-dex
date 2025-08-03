import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Signal,
} from '@angular/core';

import { GridDataEntry, GridService } from '../grid.service';
import { GridItemComponent } from '../grid-item/grid-item.component';
import { IntersectionDirective } from '../intersection.directive';
import { SpinnerComponent } from '../spinner/spinner.component';

@Component({
  selector: 'dex-grid',
  templateUrl: './grid.component.html',
  imports: [GridItemComponent, IntersectionDirective, SpinnerComponent],
  styleUrl: './grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class GridComponent {
  private _gridService;
  data: Signal<GridDataEntry[]>;
  loading: Signal<boolean>;
  error: Signal<boolean>;

  constructor() {
    this._gridService = inject(GridService);

    this.data = this._gridService.data;
    this.loading = this._gridService.loading;
    this.error = this._gridService.error;
    this._gridService.fetchData();
  }

  loadNextPage() {
    this._gridService.fetchNext();
  }
}
