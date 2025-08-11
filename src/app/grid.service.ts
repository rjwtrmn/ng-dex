import {
  computed,
  inject,
  Injectable,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { gql } from '@apollo/client/core';
import { Apollo } from 'apollo-angular';

export interface GridDataEntry {
  id: number;
  pokemon_color_id: number;
  pokemonspeciesnames: { name: string }[];
  pokemons: {
    slot1: {
      type_id: number;
    }[];
    slot2: {
      type_id: number;
    }[];
    pokemonsprites: {
      sprites: {
        other: { 'official-artwork': { front_default: string } };
      };
    }[];
  }[];
}

@Injectable({
  providedIn: 'root',
})
export class GridService {
  static PAGE_SIZE = 100;
  private apollo: Apollo;
  private _nextPage = 1;
  private _totalPages: number | null = null;
  private _pages: WritableSignal<Record<number, GridDataEntry[]>> = signal({});
  private _loading = signal(false);
  private _error = signal(false);

  data: Signal<GridDataEntry[]> = computed(() => {
    const data = [];
    const pages = this._pages();
    const keys = Object.keys(pages);
    keys.sort((a, b) => Number(b) - Number(a)).reverse();
    for (const key of keys) {
      data.push(...pages[Number(key)]);
    }
    return data;
  });
  loading = this._loading.asReadonly();
  error = this._error.asReadonly();

  constructor() {
    this.apollo = inject(Apollo);
  }

  fetchData(page = 1) {
    const limit = GridService.PAGE_SIZE;
    const offset = GridService.PAGE_SIZE * (page - 1);
    this._loading.set(true);
    this._error.set(false);
    this.apollo
      .query<{
        pokemonspecies: GridDataEntry[];
        pokemonspecies_aggregate: {
          aggregate: {
            count: number;
          };
        };
      }>({
        query: gql`
          query GetData($limit: Int!, $offset: Int!) {
            pokemonspecies_aggregate {
              aggregate {
                count
              }
            }
            pokemonspecies(
              order_by: { id: asc }
              limit: $limit
              offset: $offset
            ) {
              id
              pokemonspeciesnames(
                limit: 1
                where: { language: { name: { _eq: "en" } } }
              ) {
                name
              }
              pokemons: pokemons(limit: 1) {
                slot1: pokemontypes(limit: 1, where: { slot: { _eq: 1 } }) {
                  type_id
                }
                slot2: pokemontypes(limit: 1, where: { slot: { _eq: 2 } }) {
                  type_id
                }
                pokemonsprites: pokemonsprites(limit: 1) {
                  sprites
                }
              }
              pokemon_color_id
            }
          }
        `,
        variables: {
          limit,
          offset,
        },
      })
      .subscribe({
        next: result => {
          this._loading.set(false);
          if (result.data) {
            this._pages.update(pages => ({
              ...pages,
              [page]: result.data.pokemonspecies,
            }));
            this._nextPage = Math.max(this._nextPage + 1, page + 1);
            this._totalPages = Math.ceil(
              result.data.pokemonspecies_aggregate.aggregate.count /
                GridService.PAGE_SIZE
            );
          }
        },
        error: () => {
          this._loading.set(false);
          this._error.set(true);
        },
      });
  }

  fetchNext() {
    if (this._totalPages && this._totalPages < this._nextPage) {
      return;
    }
    this.fetchData(this._nextPage);
  }
}
