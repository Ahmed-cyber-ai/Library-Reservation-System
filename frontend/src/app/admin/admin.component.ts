import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Book, Reservation } from '../models/library.model';
import { AuthService } from '../services/auth.service';
import { LibraryService } from '../services/library.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  books: Book[] = [];
  reservations: Reservation[] = [];
  newBook: Book = { id: 0, title: '', author: '', category: '', availableCopies: 1 };

  constructor(
    private libraryService: LibraryService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.libraryService.getBooks(0, 50).subscribe(res => this.books = res.content);
    this.libraryService.getAllReservations().subscribe(res => this.reservations = res);
  }

  addBook(): void {
    this.libraryService.addBook(this.newBook).subscribe(() => {
      this.newBook = { id: 0, title: '', author: '', category: '', availableCopies: 1 };
      this.loadAll();
    });
  }

  deleteBook(id: number): void {
    this.libraryService.deleteBook(id).subscribe(() => this.loadAll());
  }

  changeStatus(id: number, status: string): void {
    this.libraryService.updateReservationStatus(id, status).subscribe(() => this.loadAll());
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
