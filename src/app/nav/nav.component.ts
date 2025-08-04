import { NgOptimizedImage } from '@angular/common';
import { Component, HostBinding, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent, switchMap, throttleTime } from 'rxjs';

@Component({
  selector: 'dex-nav',
  imports: [NgOptimizedImage],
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

    const hasScrolledDown = () => {
      const { pageYOffset } = this._window;
      return pageYOffset > scrollTop;
    };

    const hasScrolledUp = () => {
      const { pageYOffset } = this._window;
      return pageYOffset < scrollTop;
    };

    const atTop = () => {
      const { pageYOffset } = this._window;
      return pageYOffset === 0;
    };

    scrollEventObserver.subscribe(() => {
      if (hasScrolledDown() || atTop()) {
        this.stickyClass = false;
      } else if (hasScrolledUp()) {
        this.stickyClass = true;
      }
    });

    scrollEndEventObserver.subscribe(() => {
      if (atTop()) {
        this.stickyClass = false;
      }
      scrollTop = this._window.pageYOffset;
    });
  }
}
