import { sequelize } from "../configs/db.js";
import { DataTypes } from "sequelize";
import { User, Role } from "./user.js";
import { Book, Genre, Publishing_House, Author } from "./book";

const Basket = sequelize.define('Basket',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        }
    },
    {
        timestamps: false,
    }
);

const BasketBook = sequelize.define('BasketBook',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        }
    },
    {
        timestamps: false,
    }
);

User.hasOne(Basket, { onDelete: 'CASCADE' });
Basket.belongsTo(User, { foreignKey: 'userId' });

Basket.belongsToMany(Book, { through: BasketBook });
Book.belongsToMany(Basket, { through: BasketBook });

export {
    Basket,
    BasketBook
}