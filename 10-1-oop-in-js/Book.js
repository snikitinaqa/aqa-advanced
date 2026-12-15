
//створення класу Book з властивостями title, author та year
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

//створення getter та setter для властивостей title, author та year
    get title() {
    return this._title;
}

set title(value) {
    if (typeof value !== "string" || value.trim() === "") {
        throw new Error("Title must be a non-empty string");
    }

    this._title = value;
}

get author() {
    return this._author;
}

set author(value) {
    if (typeof value !== "string" || value.trim() === "") {
        throw new Error("Author must be a non-empty string");
    }

    this._author = value;
}

get year () { 
    return this._year;
}

set year(value) {
if (!Number.isInteger(value) || value < 0) {
            throw new Error("Year must be a positive integer");
    }

    this._year = value;
}

//створення методу printInfo для виведення інформації про книгу
printInfo() {
    console.log(`"${this.title}" by ${this.author}, ${this.year}`);
}

// Статичний метод
    static findOldestBook(books) {
    const oldestBook = books.reduce((oldest, current) => {
        return current.year < oldest.year ? current : oldest;
    });

    return oldestBook;
}

}


//експорт класу Book для використання в інших файлах
module.exports = Book;