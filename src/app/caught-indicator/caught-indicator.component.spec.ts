import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaughtIndicatorComponent } from './caught-indicator.component';

describe('FavouriteIndicatorComponent', () => {
  let component: CaughtIndicatorComponent;
  let fixture: ComponentFixture<CaughtIndicatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaughtIndicatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CaughtIndicatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
