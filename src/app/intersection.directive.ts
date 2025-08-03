import {
  Directive,
  ElementRef,
  inject,
  OnDestroy,
  output,
} from '@angular/core';

@Directive({
  selector: '[dexIntersection]',
})
export class IntersectionDirective implements OnDestroy {
  private _observer;
  intersecting = output();

  constructor() {
    const elementRef = inject(ElementRef);
    this._observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.intersecting.emit();
        }
      });
    });

    this._observer.observe(elementRef.nativeElement);
  }

  ngOnDestroy() {
    this._observer.disconnect();
  }
}
