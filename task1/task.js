export function getLongestBookByAuthorName(authors, books, authorName) {
    let author = null;
    for (let i = 0; i < authors.length; i++) {
        if (authors[i].name === authorName) {
            author = authors[i]
            break;
        }
    }

    if (author === null){
        return null;
    }

    let longestBook = null;
    for (let i = 0; i < books.length; i++) {
        const book = books[i];
        if(book.author_id === author.id) {
            if (longestBook === null) {
                longestBook = book;
            } else if (book.pages > longestBook.pages) {
                longestBook = book;
            } else if (book.pages === longestBook.pages) {
                if (book.title < longestBook.title) {
                    longestBook = book;
                }
            }
        }
    }
    if (longestBook === null) {
        return null;
    }
    return longestBook.title
}