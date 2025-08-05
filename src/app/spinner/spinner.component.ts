import { Component, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'dex-spinner',
  imports: [],
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.scss',
  standalone: true,
})
export class SpinnerComponent {
  elementRef = inject(ElementRef);
}
