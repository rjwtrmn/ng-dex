import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dexNumber',
  standalone: true,
})
export class DexNumberPipe implements PipeTransform {
  transform(value: string | number, ..._args: unknown[]): unknown {
    return `#${value.toString().padStart(3, '0')}`;
  }
}
