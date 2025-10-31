import ApiError from '../errors/ApiError.js';
import UserRepository from '../repositories/userRepository.js';
import bcrypt from 'bcrypt';

class UserService {
    getAllUsers() {
        return UserRepository.findAll();
    }

    async getUserById(id) {
        const user = await UserRepository.findById(id);
        if (!user) {
            throw ApiError.notFound('Юзер не найден');
        }
        return user;
    }

    async createUser(userData) {
        const { login, password, name } = userData;
        if (!login || !password || !name) {
            throw ApiError.badRequest('Заполнены не все поля');
        }

        const existingUser = await UserRepository.findByLogin(login);
        if (existingUser) {
            throw ApiError.conflict('Юзер с таким логином уже есть');
        }

        //посолим
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS);
        const hashPassword = await bcrypt.hash(password, saltRounds);

        const userToCreate = {
            //оператор spread (...) распаковывает даннные userData в объект этот
            ...userData,
            password: hashPassword
        };

        const newUser = await UserRepository.create(userToCreate);
        return newUser;
    }

    async loginUser(userData) {
        const { login, password } = userData;
        const logUser = await UserRepository.findByLogin(login);

        if (!logUser) {
            throw ApiError.unAuthorized('Неверный логин или пароль');
        }

        const comparePassword = await bcrypt.compare(password, logUser.password);
        if (!comparePassword) {
            throw ApiError.unAuthorized('Неверный логин или пароль');
        }
        return logUser;
    }

    async updateUser(id, updateData) {
        const user = await UserRepository.findById(id);

        if (!user) {
            throw ApiError.notFound('Юзер не найден')
        }

        //хэширование обновленного пароля
        if (updateData.password) {
            const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS);
            updateData.password = await bcrypt.hash(updateData.password, saltRounds);
        }

        await UserRepository.update(id, updateData);
        return UserRepository.findById(id);
    }

    async deleteUser(id) {
        const user = await UserRepository.findById(id);

        if (!user) {
            throw ApiError.notFound('Юзер не найден');
        }

        return UserRepository.delete(id);
    }
}

export default new UserService();