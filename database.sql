CREATE DATABASE IF NOT EXISTS library_db;
USE library_db;

CREATE TABLE IF NOT EXISTS books (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255),
    author VARCHAR(255),
    category VARCHAR(255),
    available_copies INT
);

CREATE TABLE IF NOT EXISTS reservations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    book_id INT,
    book_title VARCHAR(255),
    student_username VARCHAR(255),
    status VARCHAR(50)
);

INSERT INTO books (title, author, category, available_copies) VALUES
('Clean Code', 'Robert C. Martin', 'Programming', 4),
('Spring Boot in Action', 'Craig Walls', 'Backend', 3),
('Angular Up and Running', 'Shyam Seshadri', 'Frontend', 5),
('Database System Concepts', 'Abraham Silberschatz', 'Databases', 2),
('Introduction to Algorithms', 'Thomas H. Cormen', 'Computer Science', 3),
('Operating System Concepts', 'Abraham Silberschatz', 'Systems', 2),
('Designing Data-Intensive Applications', 'Martin Kleppmann', 'Databases', 5),
('Computer Networking: A Top-Down Approach', 'James F. Kurose', 'Computer Networks', 4);