import express from "express";
import GenreController from "../controllers/genreController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkRoleMiddleware from "../middlewares/checkRoleMiddleware.js";

const router = new express.Router();



router.post('/', authMiddleware, checkRoleMiddleware('ADMIN'), GenreController.createOneGenre);

router.put('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), GenreController.updateOneGenre);
router.delete('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), GenreController.deleteOneGenre);

router.get('/', GenreController.getGenres);
router.get('/:id', GenreController.getOneGenre);

export default router;