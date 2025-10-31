import AuthorService from "../services/authorService.js";

class AuthorController {
    async getAuthors(req, res, next) {
        try {
            const authors = await AuthorService.getAllAuthors();
            res.status(200).json(authors);
        } catch (e) {
            next(e);
        }
    }

    async getOneAuthor(req, res, next) {
        try {
            const author = await AuthorService.getAuthorById(req.params.id);
            res.status(200).json(author);
        } catch (e) {
            next(e);
        }
    }

    async createOneAuthor(req, res, next) {
        try {
            const newAuthor = await AuthorService.createAuthor(req.body);
            res.status(201).json(newAuthor);
        } catch (e) {
            next(e);
        }
    }

    async updateOneAuthor(req, res, next) {
        try {
            const updateAuthor = await AuthorService.updateAuthor(req.params.id, req.body);
            res.status(200).json(updateAuthor);
        } catch (e) {
            next(e);
        }
    }

    async deleteOneAuthor(req, res, next) {
        try {
            await AuthorService.deleteAuthor(req.params.id);
            res.status(204).send();
        } catch (e) {
            next(e);
        }
    }

}

export default new AuthorController();
