import { where } from 'sequelize';
import { Genre } from '../models/book.js';
import sequelize from '../configs/db.js';

class GenreRepository {

    async findAll() {
        return Genre.findAll({ order: [['id', 'ASC']] });
    }

    async findById(id) {
        return Genre.findByPk(id);
    }

    async create(genreData) {
        return Genre.create(genreData);
    }

    async update(id, updatedData) {

        return await Genre.update(updatedData, { where: { id } });
    }

    async delete(id) {
        return Genre.destroy({ where: { id } });
    }
}

export default new GenreRepository();