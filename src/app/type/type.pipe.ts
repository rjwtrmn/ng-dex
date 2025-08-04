import { Pipe, PipeTransform } from '@angular/core';

import { getTypeLabel, Type } from '../model/type.const';

@Pipe({
  name: 'type',
  standalone: true,
})
export class TypePipe implements PipeTransform {
  transform(value: Type | string | number, ..._args: unknown[]): string {
    return getTypeLabel(value) || '';
  }
}
