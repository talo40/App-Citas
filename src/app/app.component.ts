import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';
import { QuoteService } from './services/quote.service';
import { SettingsService } from './services/settings.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private platform: Platform,
    private quoteService: QuoteService,
    private settingsService: SettingsService
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(async () => {
      await this.settingsService.loadSettings();
      await this.quoteService.initializeDatabase();
    });
  }
}
