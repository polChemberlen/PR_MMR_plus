import express from "express";
import PublishingHouseController from "../controllers/publishingHouseController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import checkRoleMiddleware from "../middlewares/checkRoleMiddleware.js";

const router = new express.Router();


router.post('/', authMiddleware, checkRoleMiddleware('ADMIN'), PublishingHouseController.createOnePublishingHouse);

router.put('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), PublishingHouseController.updateOnePublishingHouse);
router.delete('/:id', authMiddleware, checkRoleMiddleware('ADMIN'), PublishingHouseController.deleteOnePublishingHouse);

router.get('/', PublishingHouseController.getPublishingHouses);
router.get('/:id', PublishingHouseController.getOnePublishingHouse);

export default router;