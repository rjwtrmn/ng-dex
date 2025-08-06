import { InjectionToken } from '@angular/core';

export const LOCAL_STORAGE = new InjectionToken<Storage>(
  'Global local storage object',
  {
    factory: (): Storage => localStorage,
  }
);
