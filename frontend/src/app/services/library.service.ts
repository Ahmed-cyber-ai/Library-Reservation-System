import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book, Reservation } from '../models/library.model';

@Injectable({ providedIn: 'root' })
export class LibraryService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getBooks(page = 0, size = 5): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/books?page=${page}&size=${size}`);
  }

  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`${this.apiUrl}/admin/books`, book);
  }

  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/books/${id}`);
  }

  reserveBook(bookId: number): Observable<Reservation> {
    return this.http.post<Reservation>(`${this.apiUrl}/reservations/${bookId}`, {});
  }

  getMyReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/reservations/my`);
  }

  getAllReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/admin/reservations`);
  }

  updateReservationStatus(id: number, status: string): Observable<Reservation> {
    return this.http.put<Reservation>(`${this.apiUrl}/admin/reservations/${id}?status=${status}`, {});
  }
}
