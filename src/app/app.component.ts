import { Component } from '@angular/core';

import { FooterComponent } from './footer/footer.component';
import { GridComponent } from './grid/grid.component';
import { NavComponent } from './nav/nav.component';

@Component({
  selector: 'dex-app-root',
  imports: [GridComponent, NavComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
})
export class AppComponent {}
