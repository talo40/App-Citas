import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Quote } from '../../models/quote.model';

@Component({
  selector: 'app-quote-card',
  templateUrl: './quote-card.component.html',
  styleUrls: ['./quote-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class QuoteCardComponent {
  @Input() quote!: Quote;
  @Input() showDeleteButton: boolean = false;
  @Output() delete = new EventEmitter<number>();

  constructor() { }

  onDelete() {
    if (this.quote.id) {
      this.delete.emit(this.quote.id);
    }
  }
}
