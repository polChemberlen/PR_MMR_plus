import GenreService from "../services/genreService.js";

class GenreController {
    async getGenres(req, res, next) {
        try {
            const genres = await GenreService.getAllGenres();
            res.status(200).json(genres);
        } catch (e) {
            next(e);
        }
    }

    async getOneGenre(req, res, next) {
        try {
            const genre = await GenreService.getGenreById(req.params.id);
            res.status(200).json(genre);
        } catch (e) {
            next(e);
        }
    }

    async createOneGenre(req, res, next) {
        try {
            const newGenre = await GenreService.createGenre(req.body);
            res.status(201).json(newGenre);
        } catch (e) {
            next(e);
        }
    }

    async updateOneGenre(req, res, next) {
        try {
            const updateGenre = await GenreService.updateGenre(req.params.id, req.body);
            res.status(200).json(updateGenre);
        } catch (e) {
            next(e);
        }
    }

    async deleteOneGenre(req, res, next) {
        try {
            await GenreService.deleteGenre(req.params.id);
            res.status(204).send();
        } catch (e) {
            next(e);
        }
    }

}

export default new GenreController();
