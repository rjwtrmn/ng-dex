import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PokemonDetailComponent } from '../pokemon-detail/pokemon-detail.component';

@Component({
  selector: 'dex-pokemon-detail-page',
  imports: [PokemonDetailComponent],
  templateUrl: './pokemon-detail-page.component.html',
  styleUrl: './pokemon-detail-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class PokemonDetailPageComponent {}
