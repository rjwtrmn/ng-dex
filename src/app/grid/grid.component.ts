import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Signal,
  signal,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { delay, filter } from 'rxjs';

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
  host: {
    '[attr.aria-busy]': 'loading()',
  },
})
export class GridComponent {
  private static _FADE_OUT_ANIMATION_DURATION = 300;
  private _gridService = inject(GridService);

  data: Signal<GridDataEntry[]>;
  loading = signal(false);
  error: Signal<boolean>;
  hidingSpinner = signal(false);

  @ViewChild(SpinnerComponent)
  spinner?: SpinnerComponent;

  constructor() {
    this.data = this._gridService.data;
    this.error = this._gridService.error;
    this._gridService.fetchData();

    const loading$ = toObservable(this._gridService.loading).pipe(
      takeUntilDestroyed()
    );
    const transitionEnd$ = loading$.pipe(
      filter(loading => !loading),
      delay(GridComponent._FADE_OUT_ANIMATION_DURATION),
      takeUntilDestroyed()
    );

    loading$.subscribe(loading => {
      if (!loading) {
        this.hidingSpinner.set(true);
      } else {
        this.loading.set(loading);
      }
    });

    transitionEnd$.subscribe(() => {
      this.loading.set(false);
      this.hidingSpinner.set(false);
    });
  }

  loadNextPage() {
    this._gridService.fetchNext();
  }
}
