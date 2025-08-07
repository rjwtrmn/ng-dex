import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  input,
  InputSignal,
  model,
  numberAttribute,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'dex-switch',
  templateUrl: './switch.component.html',
  styleUrl: './switch.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwitchComponent),
    },
  ],
  host: {
    '[attr.tabindex]': 'null',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
    '[id]': 'id()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class SwitchComponent implements ControlValueAccessor {
  // @ts-expect-error: Issue with Angular signal null handling
  ariaLabel: InputSignal<string | null> = input(null, { alias: 'aria-label' });
  // @ts-expect-error: Issue with Angular signal null handling
  ariaLabelledby: InputSignal<string | null> = input(null, {
    alias: 'aria-labelledby',
  });
  ariaDescribedby = input(undefined, { alias: 'aria-describedby' });
  ariaExpanded = input(undefined, {
    alias: 'aria-expanded',
    transform: booleanAttribute,
  });
  ariaControls = input(undefined, {
    alias: 'aria-controls',
  });
  ariaOwns = input(undefined, {
    alias: 'aria-owns',
  });
  id = input('');
  name = input(null);
  required = input(undefined, {
    transform: booleanAttribute,
  });
  tabIndex? = input(undefined, {
    transform: (value: unknown) =>
      value == null ? undefined : numberAttribute(value),
  });

  disabled = model(false);
  value = model(false);

  onChange?: (value: unknown) => void;
  onTouched?: () => void;

  writeValue(value: boolean): void {
    this.value.set(value);
  }

  registerOnChange(fn: (value: unknown) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  onInputChange($event: Event) {
    if ($event.target instanceof HTMLInputElement) {
      this.writeValue($event.target.checked);
    }
    this.onChange?.($event);
  }
}
