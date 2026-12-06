import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Book } from './components/book/book';
import { Footer } from './components/footer/footer';
import { BookNavigation } from './components/book-navigation/book-navigation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Book, Footer, BookNavigation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Yearbook');
}
