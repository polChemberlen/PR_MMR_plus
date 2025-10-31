import ApiError from '../errors/ApiError.js';
import BookRepository from '../repositories/bookRepository.js';

class BookService {
    async getAllBooks() {
        return await BookRepository.findAll();
    }

    async getBookById(id) {
        const book = await BookRepository.findById(id);
        if (!book) {
            throw ApiError.notFound('Книга не найдена');
        }
        return book;
    }

    async createBook(bookData) {
        const { name, price, bookPhoto, bookPhotoMimeType, genreId, publishingHouseId, authorId} = bookData;
        if (!name || !price || !bookPhoto || !bookPhotoMimeType || !genreId || !publishingHouseId || !authorId) {
            throw ApiError.badRequest('Заполнены не все поля');
        }

        const newBook = await BookRepository.create(bookData);
        return newBook;
    }

    async updateBook(id, updateData) {
        const book = await BookRepository.findById(id);

        if (!book) {
            throw ApiError.notFound('Книга не найдена');
        }

        await BookRepository.update(id, updateData);
        return BookRepository.findById(id);
    }

    async deleteBook(id) {
        const book = await BookRepository.findById(id);
        
        if (!book) {
            throw ApiError.notFound('Книга не найдена');
        }

        return BookRepository.delete(id);
    }
}

export default new BookService();