package com.library.service;

import com.library.model.Book;
import com.library.model.Reservation;
import com.library.repository.BookRepository;
import com.library.repository.ReservationRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LibraryServiceImpl implements LibraryService {
    private final BookRepository bookRepository;
    private final ReservationRepository reservationRepository;

    public LibraryServiceImpl(BookRepository bookRepository, ReservationRepository reservationRepository) {
        this.bookRepository = bookRepository;
        this.reservationRepository = reservationRepository;
    }

    @Override
    public Page<Book> getBooks(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return bookRepository.findAll(pageable);
    }

    @Override
    public Book addBook(Book book) {
        return bookRepository.save(book);
    }

    @Override
    public Book updateBook(int id, Book updated) {
        Book existing = bookRepository.findById(id).get();
        existing.setTitle(updated.getTitle());
        existing.setAuthor(updated.getAuthor());
        existing.setCategory(updated.getCategory());
        existing.setAvailableCopies(updated.getAvailableCopies());
        return bookRepository.save(existing);
    }

    @Override
    public void deleteBook(int id) {
        bookRepository.deleteById(id);
    }

    @Override
    public Reservation reserveBook(int bookId, String username) {
        Book book = bookRepository.findById(bookId).get();
        if (book.getAvailableCopies() <= 0) {
            throw new RuntimeException("No copies available");
        }
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);

        Reservation r = new Reservation();
        r.setBookId(book.getId());
        r.setBookTitle(book.getTitle());
        r.setStudentUsername(username);
        r.setStatus("PENDING");
        return reservationRepository.save(r);
    }

    @Override
    public List<Reservation> getMyReservations(String username) {
        return reservationRepository.findByStudentUsername(username);
    }

    @Override
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    @Override
    public Reservation updateStatus(int reservationId, String status) {
        Reservation r = reservationRepository.findById(reservationId).get();
        r.setStatus(status);
        if ("RETURNED".equals(status) || "CANCELLED".equals(status)) {
            Book book = bookRepository.findById(r.getBookId()).get();
            book.setAvailableCopies(book.getAvailableCopies() + 1);
            bookRepository.save(book);
        }
        return reservationRepository.save(r);
    }
}
