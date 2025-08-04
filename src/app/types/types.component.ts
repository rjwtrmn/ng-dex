import { UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Type } from '../model/type.const';
import { TypeDirective } from '../type/type.directive';
import { TypePipe } from '../type/type.pipe';

@Component({
  selector: 'dex-types',
  templateUrl: './types.component.html',
  imports: [TypeDirective, TypePipe, UpperCasePipe],
  styleUrl: './types.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class TypesComponent {
  typeSlot1 = input.required<Type>();
  typeSlot2 = input<Type>();
}
