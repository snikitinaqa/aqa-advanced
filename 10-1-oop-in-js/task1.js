

// Import classes
const Book = require('./Book');
const EBook = require('./EBook');

// Book створення екземплярів класу Book та виклик методу printInfo для кожного з них
const book1 = new Book("Harry Potter", "J.K. Rowling", 1997);
const book2 = new Book("The Great Gatsby", "F. Scott Fitzgerald", 1925);
const book3 = new Book("Pride and Prejudice", "Jane Austen", 1813);

// Book Зміна та отримання значення через setter/getter
const oldTitle = book1.title;
book1.title = "Harry Potter and the Philosopher's Stone";


// BookВиведення інформації про книги
console.log("Book Information:");
console.log("");

book1.printInfo();
console.log(`Update: "${oldTitle}" title has been updated to "${book1.title}".`);

console.log("");
book2.printInfo();

console.log("");
book3.printInfo();
console.log("");


// EBook створення екземплярів класу EBook та виклик методу printInfo для кожного з них
const ebook1 = new EBook("Digital Fortress", "Dan Brown", 1998, "PDF");
const ebook2 = new EBook("The Martian", "Andy Weir", 2011, "EPUB");
const ebook3 = new EBook("Ready Player One", "Ernest Cline", 2011, "MOBI");

// EBook Зміна та отримання значення через setter/getter
const oldFormat = ebook1.fileFormat;
ebook1.fileFormat = "EPUB";

// EBookВиведення інформації про електронні книги
console.log("EBook Information:");
console.log();
ebook1.printInfo();
console.log(`Update: ${ebook1.title} book file format has been updated from "${oldFormat}" to "${ebook1.fileFormat}".`);
console.log();
ebook2.printInfo();
console.log();              
ebook3.printInfo();
console.log();

// Create an array of Book and EBook instances
const allBooks = [book1, book2, book3, ebook1, ebook2, ebook3];

// Find and display the oldest book
const oldestBook = Book.findOldestBook(allBooks);

console.log("Oldest Book:");
oldestBook.printInfo();
console.log ();

// Створення EBook на основі існуючої Book
const ebookFromBook = EBook.createFromBook(book1, "PDF");

// Виведення інформації
console.log("EBook created from Book:");
ebookFromBook.printInfo();
console.log ();
