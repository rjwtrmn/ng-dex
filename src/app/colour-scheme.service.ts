import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

import { LOCAL_STORAGE } from './local-storage.token';
import { WINDOW } from './window.token';

@Injectable({
  providedIn: 'root',
})
export class ColourSchemeService {
  private static _DARK_MODE_LOCAL_STORAGE_KEY = 'dex-dark-mode-on';
  private readonly _window = inject(WINDOW);
  private readonly _document = inject(DOCUMENT);
  private readonly _localStorage = inject(LOCAL_STORAGE);

  private _isDarkModeOn = signal(false);

  isDarkModeOn = this._isDarkModeOn.asReadonly();

  constructor() {
    this.initialiseColourScheme();
  }

  initialiseColourScheme() {
    const storedIsDarkModeOn = this._localStorage.getItem(
      ColourSchemeService._DARK_MODE_LOCAL_STORAGE_KEY
    );
    if (storedIsDarkModeOn !== null) {
      this._isDarkModeOn.set(storedIsDarkModeOn === 'true');
    } else {
      this._isDarkModeOn.set(
        this._window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    }
    this.updateColourScheme();
  }

  updateColourScheme() {
    this._document.querySelector('html')!.style.colorScheme =
      this.isDarkModeOn() ? 'dark' : 'light';
  }

  onDarkModeChange(isDarkModeOn: boolean) {
    this._isDarkModeOn.set(isDarkModeOn);
    this._localStorage.setItem(
      ColourSchemeService._DARK_MODE_LOCAL_STORAGE_KEY,
      this.isDarkModeOn().toString()
    );
    this.updateColourScheme();
  }
}
