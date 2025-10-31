import ApiError from '../errors/ApiError.js';
import AuthorRepository from '../repositories/authorRepository.js';

class AuthorService {
    async getAllAuthors() {
        return await AuthorRepository.findAll();
    }

    async getAuthorById(id) {
        const author = await AuthorRepository.findById(id);
        if (!author) {
            throw ApiError.notFound('Автор не найден');
        }
        return author;
    }

    async createAuthor(authorData) {
        const { surname, name} = authorData;
        if (!surname || !name ) {
            throw ApiError.badRequest('Заполнены не все поля');
        }

        const newAuthor = await AuthorRepository.create(authorData);
        return newAuthor;
    }

    async updateAuthor(id, updateData) {
        const author = await AuthorRepository.findById(id);

        if (!author) {
            throw ApiError.notFound('Автор не найден');
        }

        await AuthorRepository.update(id, updateData);
        return AuthorRepository.findById(id);
    }

    async deleteAuthor(id) {
        const author = await AuthorRepository.findById(id);
        
        if (!author) {
            throw ApiError.notFound('Автор не найден');
        }

        return AuthorRepository.delete(id);
    }
}

export default new AuthorService();