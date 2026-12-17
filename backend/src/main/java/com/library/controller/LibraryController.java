package com.library.controller;

import com.library.model.Book;
import com.library.model.Reservation;
import com.library.service.LibraryService;
import org.springframework.data.domain.Page;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class LibraryController {
    private final LibraryService libraryService;

    public LibraryController(LibraryService libraryService) {
        this.libraryService = libraryService;
    }

    @GetMapping("/books")
    public Page<Book> getBooks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return libraryService.getBooks(page, size);
    }

    @PostMapping("/admin/books")
    public Book addBook(@RequestBody Book book) {
        return libraryService.addBook(book);
    }

    @PutMapping("/admin/books/{id}")
    public Book updateBook(@PathVariable int id, @RequestBody Book book) {
        return libraryService.updateBook(id, book);
    }

    @DeleteMapping("/admin/books/{id}")
    public void deleteBook(@PathVariable int id) {
        libraryService.deleteBook(id);
    }

    @PostMapping("/reservations/{bookId}")
    public Reservation reserve(@PathVariable int bookId, Authentication auth) {
        return libraryService.reserveBook(bookId, auth.getName());
    }

    @GetMapping("/reservations/my")
    public List<Reservation> myReservations(Authentication auth) {
        return libraryService.getMyReservations(auth.getName());
    }

    @GetMapping("/admin/reservations")
    public List<Reservation> allReservations() {
        return libraryService.getAllReservations();
    }

    @PutMapping("/admin/reservations/{id}")
    public Reservation updateReservation(@PathVariable int id, @RequestParam String status) {
        return libraryService.updateStatus(id, status);
    }
}
