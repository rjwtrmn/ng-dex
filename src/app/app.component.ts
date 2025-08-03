import { NgClass } from '@angular/common';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, switchMap, throttleTime } from 'rxjs';

import { GridComponent } from './grid/grid.component';

@Component({
  selector: 'dex-app-root',
  imports: [GridComponent, NgClass],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  providers: [{ provide: Window, useValue: window }],
})
export class AppComponent {
  private readonly _window: Window;
  headerClasses: WritableSignal<string> = signal('');

  constructor() {
    this._window = inject(Window);

    let scrollTop = 0;
    const scrollEventObserver = fromEvent(this._window, 'scroll').pipe(
      throttleTime(150),
      takeUntilDestroyed()
    );
    const scrollEndEventObserver = scrollEventObserver.pipe(
      switchMap(() => fromEvent(this._window, 'scrollend')),
      takeUntilDestroyed()
    );

    scrollEventObserver.subscribe(() => {
      const { pageYOffset } = this._window;
      if (pageYOffset > scrollTop || pageYOffset === 0) {
        this.headerClasses.set('');
      } else if (pageYOffset < scrollTop) {
        this.headerClasses.set('dex-nav--sticky');
      }
    });

    scrollEndEventObserver.subscribe(() => {
      const { pageYOffset } = this._window;
      if (pageYOffset === 0) {
        this.headerClasses.set('');
      }
      scrollTop = pageYOffset;
    });
  }

  backToTop() {
    this._window.scrollTo(0, 0);
  }
}
