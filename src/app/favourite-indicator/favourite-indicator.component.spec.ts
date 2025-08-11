import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavouriteIndicatorComponent } from './favourite-indicator.component';

describe('FavouriteIndicatorComponent', () => {
  let component: FavouriteIndicatorComponent;
  let fixture: ComponentFixture<FavouriteIndicatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavouriteIndicatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FavouriteIndicatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
