import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  input,
  InputSignal,
  OnInit,
  runInInjectionContext,
  Signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';

import { CaughtPokemonSpeciesService } from '../caught-pokemon-species.service';

@Component({
  selector: 'dex-caught-indicator',
  imports: [MatIconModule, NgTemplateOutlet],
  templateUrl: './caught-indicator.component.html',
  styleUrl: './caught-indicator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class CaughtIndicatorComponent implements OnInit {
  private _service = inject(CaughtPokemonSpeciesService);
  private _injector = inject(Injector);

  itemId: InputSignal<string | number> = input.required();
  name: InputSignal<string> = input.required();
  isInteractive = input(false);
  icon?: Signal<string>;
  isCaught?: Signal<boolean>;
  ariaLabel?: Signal<string>;

  ngOnInit() {
    runInInjectionContext(this._injector, () => {
      this.isCaught = toSignal(
        this._service.isCaught$(this.itemId())
      ) as Signal<boolean>;
      this.icon = computed(() =>
        this.isCaught!() ? 'check_circle' : 'check_circle_outline'
      );
      this.ariaLabel = computed(() =>
        this.isCaught!()
          ? $localize`ARIA label for button to mark pokemon as uncaught|Mark: ${this.name()}  as uncaught`
          : $localize`ARIA label for button to mark pokemon as caught|Mark ${this.name()} as caught`
      );
    });
  }

  onIsCaughtChange() {
    this._service.setIsCaught(this.itemId(), !this.isCaught!());
  }
}
