
// наслідування в JavaScript за допомогою класів
const Book = require('./Book');

//створення класу EBook, який наслідує властивості та методи класу Book
class EBook extends Book {
    constructor(title, author, year, fileFormat) {
        super(title, author, year);
        this.fileFormat = fileFormat;
    }
//створення getter та setter для властивості fileFormat
    get fileFormat() {
        return this._fileFormat;
    }

    set fileFormat(value) {
        if (typeof value !== "string" || value.trim() === "") {
            throw new Error("File format cannot be empty and must be a string");
        }
        this._fileFormat = value;
    }

//перевизначення методу printInfo для виведення інформації про електронну книгу
    printInfo() {
        super.printInfo();
        console.log(`File Format: ${this.fileFormat}`);
    }

    //статичний метод EBook, який дозволяє створити електронну книгу на основі вже існуючого об'єкта Book
    static createFromBook(book, fileFormat) {
        if (!(book instanceof Book)) {
            throw new Error("The provided object is not an instance of Book");
        }
        return new EBook(book.title, book.author, book.year, fileFormat);
    }

}


//експорт класу EBook для використання в інших файлах
module.exports = EBook;