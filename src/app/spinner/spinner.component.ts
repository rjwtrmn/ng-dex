import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'dex-spinner',
  imports: [],
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class SpinnerComponent {}
