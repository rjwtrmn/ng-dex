import { Routes } from '@angular/router';

import { GridPageComponent } from './grid-page/grid-page.component';
import { PokemonDetailPageComponent } from './pokemon-detail-page/pokemon-detail-page.component';

export const routes: Routes = [
  { path: '', component: GridPageComponent },
  { path: 'pokemon-detail/:id', component: PokemonDetailPageComponent },
  { path: '**', redirectTo: '' },
];
