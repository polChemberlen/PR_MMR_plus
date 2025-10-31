import { where } from 'sequelize';
import { Author } from '../models/book.js';
import sequelize from '../configs/db.js';

class AuthorRepository {

    async findAll() {
        return Author.findAll({ order: [['id', 'ASC']] });
    }

    async findById(id) {
        return Author.findByPk(id);
    }

    async create(authorData) {
        return Author.create(authorData);
    }

    async update(id, updatedData) {

        return await Author.update(updatedData, { where: { id } });
    }

    async delete(id) {
        return Author.destroy({ where: { id } });
    }
}

export default new AuthorRepository();