import { Sequelize } from "sequelize";

const sequelize = new Sequelize(

    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'postgres',
        logging: false,
        port: process.env.DB_PORT,
    });

export const checkConnectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Все  оки. БДшка фурычит')
    } catch (e) {
        console.log('БД не подключена. Ошибка: ', e);
        throw new Error('Не удалось в бдшке подключиться');
    }
}


export default sequelize;