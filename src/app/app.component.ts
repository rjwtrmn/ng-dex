import { Component } from '@angular/core';

import { GridComponent } from './grid/grid.component';

@Component({
  selector: 'dex-app-root',
  imports: [GridComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
})
export class AppComponent {
  title = 'ng-dex';
}
