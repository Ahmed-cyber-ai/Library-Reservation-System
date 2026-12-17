export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  availableCopies: number;
}

export interface Reservation {
  id: number;
  bookId: number;
  bookTitle: string;
  studentUsername: string;
  status: string;
}
