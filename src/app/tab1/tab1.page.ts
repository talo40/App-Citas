import { Component, OnInit } from '@angular/core';
import { Quote } from '../models/quote.model';
import { QuoteService } from '../services/quote.service';
import { SettingsService } from '../services/settings.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  quote: Quote | null = null;

  constructor(
    private quoteService: QuoteService,
    public settingsService: SettingsService
  ) {}

  ngOnInit() {
    this.quoteService.quotes$.subscribe(() => {
      this.refreshQuote();
    });
  }

  ionViewWillEnter() {
    this.refreshQuote();
  }

  refreshQuote() {
    this.quote = this.quoteService.getRandomQuote();
  }

  onDeleteQuote(id: number) {
    this.quoteService.deleteQuote(id);
  }
}
