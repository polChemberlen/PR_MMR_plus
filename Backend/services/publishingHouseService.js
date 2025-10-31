import ApiError from '../errors/ApiError.js';
import PublishingHouseRepository from '../repositories/publishingHouseRepository.js';

class PublishingHouseService {
    async getAllPublishingHouses() {
        return await PublishingHouseRepository.findAll();
    }

    async getPublishingHouseById(id) {
        const publishingHouse = await PublishingHouseRepository.findById(id);
        if (!publishingHouse) {
            throw ApiError.notFound('Издательство не найдено');
        }
        return publishingHouse;
    }

    async createPublishingHouse(publishingHouseData) {
        const { name } = publishingHouseData;
        if (!name) {
            throw ApiError.badRequest('Заполнены не все поля');
        }

        const newPublishingHouse = await PublishingHouseRepository.create(publishingHouseData);
        return newPublishingHouse;
    }

    async updatePublishingHouse(id, updateData) {
        const publishingHouse = await PublishingHouseRepository.findById(id);

        if (!publishingHouse) {
            throw ApiError.notFound('Издательство не найдено');
        }

        await PublishingHouseRepository.update(id, updateData);
        return PublishingHouseRepository.findById(id);
    }

    async deletePublishingHouse(id) {
        const publishingHouse = await PublishingHouseRepository.findById(id);

        if (!publishingHouse) {
            throw ApiError.notFound('Издательство не найдено');
        }

        return PublishingHouseRepository.delete(id);
    }
}

export default new PublishingHouseService();