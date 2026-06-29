import { Injectable } from '@angular/core';
import { Quote } from '../models/quote.model';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuoteService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db!: SQLiteDBConnection;
  
  private quotesSubject = new BehaviorSubject<Quote[]>([]);
  public quotes$: Observable<Quote[]> = this.quotesSubject.asObservable();

  constructor() {}

  async initializeDatabase() {
    try {
      if (Capacitor.getPlatform() === 'web') {
        // Fallback en memoria para la web
        this.quotesSubject.next([
          { id: 1, phrase: "La imaginación es más importante que el conocimiento.", author: "Albert Einstein" },
          { id: 2, phrase: "Pienso, luego existo.", author: "René Descartes" }
        ]);
        return;
      }
      
      const dbConnection = await this.sqlite.createConnection(
        'citasdb', false, 'no-encryption', 1, false
      );
      this.db = dbConnection;
      await this.db.open();

      const query = `
        CREATE TABLE IF NOT EXISTS quotes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          phrase TEXT NOT NULL,
          author TEXT NOT NULL
        );
      `;
      await this.db.execute(query);
      await this.loadQuotes();
    } catch (e) {
      console.error('Error inicializando bd', e);
    }
  }

  async loadQuotes() {
    if (Capacitor.getPlatform() === 'web') return;
    try {
      const res = await this.db.query('SELECT * FROM quotes');
      if (res.values) {
        this.quotesSubject.next(res.values as Quote[]);
      }
    } catch (e) {
      console.error('Error cargando citas', e);
    }
  }

  async addQuote(quote: Quote) {
    if (Capacitor.getPlatform() === 'web') {
      const current = this.quotesSubject.value;
      const newQuote = { ...quote, id: Date.now() };
      this.quotesSubject.next([...current, newQuote]);
      return;
    }
    
    try {
      const query = `INSERT INTO quotes (phrase, author) VALUES (?, ?)`;
      await this.db.run(query, [quote.phrase, quote.author]);
      await this.loadQuotes();
    } catch (e) {
      console.error('Error agregando cita', e);
    }
  }

  async deleteQuote(id: number) {
    if (Capacitor.getPlatform() === 'web') {
      const current = this.quotesSubject.value;
      this.quotesSubject.next(current.filter(q => q.id !== id));
      return;
    }
    
    try {
      const query = `DELETE FROM quotes WHERE id = ?`;
      await this.db.run(query, [id]);
      await this.loadQuotes();
    } catch (e) {
      console.error('Error borrando cita', e);
    }
  }

  getRandomQuote(): Quote | null {
    const quotes = this.quotesSubject.value;
    if (quotes.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  }
}
