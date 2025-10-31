import { where } from 'sequelize';
import { User } from '../models/user.js';
import sequelize from '../configs/db.js';

class UserRepository {

    async findAll() {
        return User.findAll({ order: [['id', 'ASC']] });
    }

    async findById(id) {
        return User.findByPk(id);
    }

    async create(userData) {
        return User.create(userData);
    }

    async findByLogin(login) {
        return User.findOne({ where: { login } });
    }

    async update(id, updatedData) {
        return User.update(updatedData, { where: { id } });
    }

    async delete(id) {
        return User.destroy({ where: { id } });
    }
}

export default new UserRepository();