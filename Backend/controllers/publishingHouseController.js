import PublishingHouseService from "../services/publishingHouseService.js";

class PublishingHouseController {
    async getPublishingHouses(req, res, next) {
        try {
            const publishingHouses = await PublishingHouseService.getAllPublishingHouses();
            res.status(200).json(publishingHouses);
        } catch (e) {
            next(e);
        }
    }

    async getOnePublishingHouse(req, res, next) {
        try {
            const publishingHouse = await PublishingHouseService.getPublishingHouseById(req.params.id);
            res.status(200).json(publishingHouse);
        } catch (e) {
            next(e);
        }
    }

    async createOnePublishingHouse(req, res, next) {
        try {
            const newPublishingHouse = await PublishingHouseService.createPublishingHouse(req.body);
            res.status(201).json(newPublishingHouse);
        } catch (e) {
            next(e);
        }
    }

    async updateOnePublishingHouse(req, res, next) {
        try {
            const updatePublishingHouse = await PublishingHouseService.updatePublishingHouse(req.params.id, req.body);
            res.status(200).json(updatePublishingHouse);
        } catch (e) {
            next(e);
        }
    }

    async deleteOnePublishingHouse(req, res, next) {
        try {
            await PublishingHouseService.deletePublishingHouse(req.params.id);
            res.status(204).send();
        } catch (e) {
            next(e);
        }
    }

}

export default new PublishingHouseController();
