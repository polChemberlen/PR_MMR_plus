import BookService from "../services/bookService.js";

class BookController {
    async getBooks(req, res, next) {
        try {
            const books = await BookService.getAllBooks();
            res.status(200).json(books);
        } catch (e) {
            next(e);
        }
    }

    async getOneBook(req, res, next) {
        try {
            const book = await BookService.getBookById(req.params.id);
            res.status(200).json(book);
        } catch (e) {
            next(e);
        }
    }

    async createOneBook(req, res, next) {
        try {
            const newBook = await BookService.createBook(req.body);
            res.status(201).json(newBook);
        } catch (e) {
            next(e);
        }
    }

    async updateOneBook(req, res, next) {
        try {
            const updateBook = await BookService.updateBook(req.params.id, req.body);
            res.status(200).json(updateBook);
        } catch (e) {
            next(e);
        }
    }

    async deleteOneBook(req, res, next) {
        try {
            await BookService.deleteBook(req.params.id);
            res.status(204).send();
        } catch (e) {
            next(e);
        }
    }

}

export default new BookController();
