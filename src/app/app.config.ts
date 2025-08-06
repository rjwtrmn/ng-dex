import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { InMemoryCache } from '@apollo/client/core';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';

import { ColourSchemeService } from './colour-scheme.service';
import { routes } from './routes';

const POKEAPI_BASE_URL = 'https://graphql.pokeapi.co/v1beta2';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideApollo(() => {
      const httpLink = inject(HttpLink);

      return {
        link: httpLink.create({ uri: POKEAPI_BASE_URL }),
        cache: new InMemoryCache(),
      };
    }),
    provideRouter(routes),
    provideAppInitializer(() => {
      inject(ColourSchemeService);
    }),
  ],
};
