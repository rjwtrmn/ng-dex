import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { distinctUntilKeyChanged, map, Observable } from 'rxjs';

import { LOCAL_STORAGE } from './local-storage.token';

@Injectable({
  providedIn: 'root',
})
export class CaughtPokemonSpeciesService {
  private static _SPECIES_LOCAL_STORAGE_KEY = 'dex-pokemon-species';
  private readonly _localStorage = inject(LOCAL_STORAGE);
  private _caught: WritableSignal<
    Record<string | number, { id: string | number; isCaught: boolean }>
  > = signal({});
  caught$ = toObservable(this._caught);

  constructor() {
    const existing = this._localStorage.getItem(
      CaughtPokemonSpeciesService._SPECIES_LOCAL_STORAGE_KEY
    );
    if (existing) {
      this._caught.set(JSON.parse(existing));
    }
  }

  isCaught$(id: string | number): Observable<boolean> {
    return this.caught$.pipe(
      distinctUntilKeyChanged(id),
      map(caught => caught[id]?.isCaught ?? false)
    );
  }

  setIsCaught(id: string | number, isCaught: boolean) {
    this._caught.update(caught => {
      if (!isCaught) {
        const copiedCaught = {
          ...caught,
        };
        delete copiedCaught[id];
        return copiedCaught;
      }
      return {
        ...caught,
        [id]: {
          ...caught[id],
          id,
          isCaught: isCaught,
        },
      };
    });
    this._localStorage.setItem(
      CaughtPokemonSpeciesService._SPECIES_LOCAL_STORAGE_KEY,
      JSON.stringify(this._caught())
    );
  }
}
