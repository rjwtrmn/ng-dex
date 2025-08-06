import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

@Component({
  selector: 'dex-footer',
  imports: [],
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
