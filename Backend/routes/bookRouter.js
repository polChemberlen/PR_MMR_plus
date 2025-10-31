import express from "express";
import BookController from "../controllers/bookController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkRoleMiddleware from "../middlewares/checkRoleMiddleware.js";

const router = new express.Router();



router.post('/', authMiddleware, checkRoleMiddleware('ADMIN'), BookController.createOneBook);

router.put('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), BookController.updateOneBook);
router.delete('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), BookController.deleteOneBook);

router.get('/', BookController.getBooks);
router.get('/:id', BookController.getOneBook);

export default router;