import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'dex-footer',
  imports: [MatIconModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  providers: [{ provide: Window, useValue: window }],
})
export class FooterComponent {
  private readonly _window: Window;

  constructor() {
    this._window = inject(Window);
  }

  backToTop() {
    this._window.scrollTo(0, 0);
  }
}
