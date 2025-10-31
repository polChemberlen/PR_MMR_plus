import { where } from 'sequelize';
import { Book } from '../models/book.js';
import sequelize from '../configs/db.js';

class BookRepository {

    async findAll() {
        return Book.findAll({ order: [['id', 'ASC']] });
    }

    async findById(id) {
        return Book.findByPk(id);
    }

    async create(bookData) {
        return Book.create(bookData);
    }

    async update(id, updatedData) {

        return await Book.update(updatedData, { where: { id } });
    }

    async delete(id) {
        return Book.destroy({ where: { id } });
    }
}

export default new BookRepository();