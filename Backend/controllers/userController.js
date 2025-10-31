import UserService from '../services/userService.js';
import TokenService from '../services/tokenService.js';

class UserController {
    async getUsers(req, res, next) {
        try {
            const users = await UserService.getAllUsers();
            res.status(200).json(users);
        } catch (e) {
            next(e);
        }
    }

     async check(req, res, next) {
        try {
            const { id, login, role } = req.user;

            const token = TokenService.generateToken({ id, login, role });
            
            return res.json({ token, user: { id, login, role } });

        } catch (e) {
            next(ApiError.internal('Ошибка при проверке авторизации'));
        }
    }

    async getOneUser(req, res, next) {
        try {
            const user = await UserService.getUserById(req.params.id);
            res.status(200).json(user);
        } catch (e) {
            next(e);
        }
    }

    async createOneUser(req, res, next) {
        try {
            const newUser = await UserService.createUser(req.body);
            res.status(201).json(newUser);
        } catch (e) {
            next(e);
        }
    }

    async loginOneUser(req, res, next) {
        try {
            const loginUser = await UserService.loginUser(req.body);

            const payload = { id: loginUser.id, login: loginUser.login, name: loginUser.name, role: loginUser.role };
            const token = TokenService.generateToken(payload);

            res.json({ token });
        } catch (e) {
            next(e);
        }
    }

    async updateOneUser(req, res, next) {
        try {
            const updatedUser = await UserService.updateUser(req.params.id, req.body);
            res.status(200).json(updatedUser);
        } catch (e) {
            next(e);
        }
    }

    async deleteOneUser(req, res, next) {
        try {
            await UserService.deleteUser(req.params.id);

            //204 (ноу контент) - в ответе тела только заголовки, 
            // используется как раз при удалении
            // также не используется res.status(204).json(); только res.status(204).send();
            res.status(204).send();
        } catch (e) {
            next(e);
        }
    }

}

export default new UserController();
