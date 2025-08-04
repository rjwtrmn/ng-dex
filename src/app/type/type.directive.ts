import {
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  Renderer2,
} from '@angular/core';

import { getTypeLabel, Type } from '../model/type.const';

@Directive({
  selector: '[dexType]',
  standalone: true,
})
export class TypeDirective {
  dexType = input.required<Type>();

  constructor() {
    const renderer = inject(Renderer2);
    const hostElement = inject(ElementRef);
    renderer.addClass(hostElement.nativeElement, `dex-type`);
    effect(() => {
      renderer.addClass(
        hostElement.nativeElement,
        `dex-type--${getTypeLabel(this.dexType())}`
      );
    });
  }
}
