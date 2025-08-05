import { Routes } from '@angular/router';

import { GridPageComponent } from './grid-page/grid-page.component';

export const routes: Routes = [
  { path: '', component: GridPageComponent },
  { path: '**', redirectTo: '' },
];
