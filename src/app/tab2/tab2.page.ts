import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QuoteService } from '../services/quote.service';
import { Quote } from '../models/quote.model';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {
  quoteForm!: FormGroup;
  quotes: Quote[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private quoteService: QuoteService
  ) {}

  ngOnInit() {
    this.quoteForm = this.formBuilder.group({
      phrase: ['', [Validators.required, Validators.minLength(5)]],
      author: ['', [Validators.required, Validators.minLength(2)]]
    });

    this.quoteService.quotes$.subscribe(quotes => {
      this.quotes = quotes;
    });
  }

  addQuote() {
    if (this.quoteForm.valid) {
      const newQuote: Quote = this.quoteForm.value;
      this.quoteService.addQuote(newQuote);
      this.quoteForm.reset();
    }
  }

  deleteQuote(id: number) {
    this.quoteService.deleteQuote(id);
  }
}
