import { Component, HostBinding, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, switchMap, throttleTime } from 'rxjs';

@Component({
  selector: 'dex-nav',
  imports: [],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
  providers: [{ provide: Window, useValue: window }],
})
export class NavComponent {
  private readonly _window: Window;

  @HostBinding('class.dex-nav--sticky')
  stickyClass = false;

  constructor() {
    this._window = inject(Window);

    let scrollTop = 0;
    const scrollEventObserver = fromEvent(this._window, 'scroll').pipe(
      throttleTime(300),
      takeUntilDestroyed()
    );
    const scrollEndEventObserver = scrollEventObserver.pipe(
      switchMap(() => fromEvent(this._window, 'scrollend')),
      takeUntilDestroyed()
    );

    scrollEventObserver.subscribe(() => {
      const { pageYOffset } = this._window;
      if (pageYOffset > scrollTop || pageYOffset === 0) {
        this.stickyClass = false;
      } else if (pageYOffset < scrollTop) {
        this.stickyClass = true;
      }
    });

    scrollEndEventObserver.subscribe(() => {
      const { pageYOffset } = this._window;
      if (pageYOffset === 0) {
        this.stickyClass = false;
      }
      scrollTop = pageYOffset;
    });
  }
}
