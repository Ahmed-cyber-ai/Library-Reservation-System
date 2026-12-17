package com.library.service;

import com.library.model.Book;
import com.library.model.Reservation;
import org.springframework.data.domain.Page;
import java.util.List;

public interface LibraryService {
    Page<Book> getBooks(int page, int size);
    Book addBook(Book book);
    Book updateBook(int id, Book book);
    void deleteBook(int id);

    Reservation reserveBook(int bookId, String username);
    List<Reservation> getMyReservations(String username);
    List<Reservation> getAllReservations();
    Reservation updateStatus(int reservationId, String status);
}
