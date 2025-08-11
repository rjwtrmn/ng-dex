import { TestBed } from '@angular/core/testing';

import { FavouritePokemonSpeciesService } from './favourite-pokemon-species.service';

describe('FavouritePokemonService', () => {
  let service: FavouritePokemonSpeciesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavouritePokemonSpeciesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
