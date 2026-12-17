import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Book, Reservation } from '../models/library.model';
import { AuthService } from '../services/auth.service';
import { LibraryService } from '../services/library.service';

@Component({
  selector: 'app-books',
  templateUrl: './books.component.html'
})
export class BooksComponent implements OnInit {
  books: Book[] = [];
  reservations: Reservation[] = [];
  page = 0;
  totalPages = 0;
  message = '';

  constructor(
    private libraryService: LibraryService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.libraryService.getBooks(this.page, 5).subscribe(res => {
      this.books = res.content;
      this.totalPages = res.totalPages;
    });
    this.libraryService.getMyReservations().subscribe(res => this.reservations = res);
  }

  reserve(bookId: number): void {
    this.libraryService.reserveBook(bookId).subscribe({
      next: () => {
        this.message = 'Book reserved!';
        this.loadData();
      },
      error: () => this.message = 'Cannot reserve book'
    });
  }

  changePage(p: number): void {
    this.page = p;
    this.loadData();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
