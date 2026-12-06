import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-book-navigation',
  styleUrl: './book-navigation.css',
  templateUrl: './book-navigation.html',
})
export class BookNavigation {
  currentPage = input(0);
  totalPages = input(0);

  next = output<void>();
  previous = output<void>();

}
