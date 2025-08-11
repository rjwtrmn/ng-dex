import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { distinctUntilKeyChanged, map, Observable } from 'rxjs';

import { LOCAL_STORAGE } from './local-storage.token';

@Injectable({
  providedIn: 'root',
})
export class FavouritePokemonSpeciesService {
  private static _SPECIES_LOCAL_STORAGE_KEY = 'dex-pokemon-species';
  private readonly _localStorage = inject(LOCAL_STORAGE);
  private _favourites: WritableSignal<
    Record<string | number, { id: string | number; isFavourite: boolean }>
  > = signal({});
  favourites$ = toObservable(this._favourites);

  constructor() {
    const existing = this._localStorage.getItem(
      FavouritePokemonSpeciesService._SPECIES_LOCAL_STORAGE_KEY
    );
    if (existing) {
      this._favourites.set(JSON.parse(existing));
    }
  }

  isFavourite$(id: string | number): Observable<boolean> {
    return this.favourites$.pipe(
      distinctUntilKeyChanged(id),
      map(favourites => favourites[id]?.isFavourite ?? false)
    );
  }

  setIsFavourite(id: string | number, isFavourite: boolean) {
    this._favourites.update(favourites => {
      if (!isFavourite) {
        const copiedFavourites = {
          ...favourites,
        };
        delete copiedFavourites[id];
        return copiedFavourites;
      }
      return {
        ...favourites,
        [id]: {
          ...favourites[id],
          id,
          isFavourite: isFavourite,
        },
      };
    });
    this._localStorage.setItem(
      FavouritePokemonSpeciesService._SPECIES_LOCAL_STORAGE_KEY,
      JSON.stringify(this._favourites())
    );
  }
}
