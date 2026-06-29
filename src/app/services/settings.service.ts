import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private _canDeleteFromHome: boolean = false;

  constructor() { }

  async loadSettings() {
    const { value } = await Preferences.get({ key: 'canDeleteFromHome' });
    this._canDeleteFromHome = value === 'true';
  }

  async setCanDeleteFromHome(value: boolean) {
    this._canDeleteFromHome = value;
    await Preferences.set({
      key: 'canDeleteFromHome',
      value: value.toString()
    });
  }

  get canDeleteFromHome(): boolean {
    return this._canDeleteFromHome;
  }
}
