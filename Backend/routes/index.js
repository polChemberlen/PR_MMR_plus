import express, { Router } from "express";
import userRouter from "../routes/userRouter.js";
import bookRouter from "../routes/bookRouter.js";
import genreRouter from "../routes/genreRouter.js";
import publishingHouseRouter from "../routes/publishingHouseRouter.js";
import authorRouter from "../routes/authorRouter.js";

const router = new express.Router();

router.use('/users', userRouter);
router.use('/books', bookRouter);
router.use('/genres', genreRouter);
router.use('/publishing-houses', publishingHouseRouter);
router.use('/authors', authorRouter);

export default router;