import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  input,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { DexNumberPipe } from '../dex-number.pipe';
import { Colour, getColourLabel } from '../model/colour.const';
import { Type } from '../model/type.const';
import { TypesComponent } from '../types/types.component';

@Component({
  selector: 'dex-grid-item',
  templateUrl: './grid-item.component.html',
  styleUrl: './grid-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    TypesComponent,
    DexNumberPipe,
    TitleCasePipe,
    NgOptimizedImage,
    RouterLink,
  ],
})
export class GridItemComponent {
  typeSlot1 = input.required<Type>();
  typeSlot2 = input<Type>();
  speciesId = input.required<number>();
  name = input.required<string>();
  imgUrl = input.required<string>();
  priorityImageLoad = input<boolean>(false);
  colour = input.required<Colour>();

  @HostBinding('class')
  get class() {
    return `dex-grid-item dex-grid-item--colour-${getColourLabel(this.colour())}`;
  }
}
