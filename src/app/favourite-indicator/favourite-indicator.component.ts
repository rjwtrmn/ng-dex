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

import { FavouritePokemonSpeciesService } from '../favourite-pokemon-species.service';

@Component({
  selector: 'dex-favourite-indicator',
  imports: [MatIconModule, NgTemplateOutlet],
  templateUrl: './favourite-indicator.component.html',
  styleUrl: './favourite-indicator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class FavouriteIndicatorComponent implements OnInit {
  private _service = inject(FavouritePokemonSpeciesService);
  private _injector = inject(Injector);

  itemId: InputSignal<string | number> = input.required();
  name: InputSignal<string> = input.required();
  isInteractive = input(false);
  icon?: Signal<string>;
  isFavourite?: Signal<boolean>;
  ariaLabel?: Signal<string>;

  ngOnInit() {
    runInInjectionContext(this._injector, () => {
      this.isFavourite = toSignal(
        this._service.isFavourite$(this.itemId())
      ) as Signal<boolean>;
      this.icon = computed(() =>
        this.isFavourite!() ? 'favorite' : 'favorite_outline'
      );
      this.ariaLabel = computed(() =>
        this.isFavourite!()
          ? $localize`ARIA label for button to remove pokemon as favourite|Remove ${this.name()} as favourite`
          : $localize`ARIA label for button to set pokemon as favourite|Set ${this.name()} as favourite`
      );
    });
  }

  onIsFavouriteChange() {
    this._service.setIsFavourite(this.itemId(), !this.isFavourite!());
  }
}
