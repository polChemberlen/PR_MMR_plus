import ApiError from '../errors/ApiError.js';
import GenreRepository from '../repositories/genreRepository.js';

class GenreService {
    async getAllGenres() {
        return await GenreRepository.findAll();
    }

    async getGenreById(id) {
        const genre = await GenreRepository.findById(id);
        if (!genre) {
            throw ApiError.notFound('Жанр не найден');
        }
        return genre;
    }

    async createGenre(genreData) {
        const { name } = genreData;
        if (!name) {
            throw ApiError.badRequest('Заполнены не все поля');
        }

        const newGenre = await GenreRepository.create(genreData);
        return newGenre;
    }

    async updateGenre(id, updateData) {
        const genre = await GenreRepository.findById(id);

        if (!genre) {
            throw ApiError.notFound('Жанр не найден');
        }

        await GenreRepository.update(id, updateData);
        return GenreRepository.findById(id);
    }

    async deleteGenre(id) {
        const genre = await GenreRepository.findById(id);

        if (!genre) {
            throw ApiError.notFound('Жанр не найден');
        }

        return GenreRepository.delete(id);
    }
}

export default new GenreService();