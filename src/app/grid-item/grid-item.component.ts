import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { DexNumberPipe } from '../dex-number.pipe';
import { Type } from '../type/type.const';
import { TypesComponent } from '../types/types.component';

@Component({
  selector: 'dex-grid-item',
  templateUrl: './grid-item.component.html',
  styleUrl: './grid-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [TypesComponent, DexNumberPipe, TitleCasePipe, NgOptimizedImage],
})
export class GridItemComponent {
  typeSlot1 = input.required<Type>();
  typeSlot2 = input<Type>();
  speciesId = input.required<number>();
  name = input.required<string>();
  imgUrl = input.required<string>();
  priorityImageLoad = input<boolean>(false);
}
