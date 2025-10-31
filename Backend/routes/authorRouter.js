import express from "express";
import AuthorController from "../controllers/authorController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkRoleMiddleware from "../middlewares/checkRoleMiddleware.js";

const router = new express.Router();



router.post('/', authMiddleware, checkRoleMiddleware('ADMIN'), AuthorController.createOneAuthor);

router.put('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), AuthorController.updateOneAuthor);
router.delete('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), AuthorController.deleteOneAuthor);

router.get('/', AuthorController.getAuthors);
router.get('/:id', AuthorController.getOneAuthor);

export default router;