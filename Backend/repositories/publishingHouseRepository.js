import { where } from 'sequelize';
import { Publishing_House } from '../models/book.js';
import sequelize from '../configs/db.js';

class Publishing_HouseRepository {

    async findAll() {
        return Publishing_House.findAll({ order: [['id', 'ASC']] });
    }

    async findById(id) {
        return Publishing_House.findByPk(id);
    }

    async create(publishingHouseData) {
        return Publishing_House.create(publishingHouseData);
    }

    async update(id, updatedData) {

        return await Publishing_House.update(updatedData, { where: { id } });
    }

    async delete(id) {
        return Publishing_House.destroy({ where: { id } });
    }
}

export default new Publishing_HouseRepository();