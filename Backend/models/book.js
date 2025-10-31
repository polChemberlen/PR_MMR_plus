import sequelize from "../configs/db.js";
import { DataTypes } from "sequelize";

const Genre = sequelize.define('Genre',
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        timestamps: false,
    }
);

const Publishing_House = sequelize.define('Publishing_House',
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        timestamps: false,
    }
);

const Author = sequelize.define('Author',
    {
        surname: {
            type: DataTypes.STRING,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        patronymic: {
            type: DataTypes.STRING,
        },
    },
    {
        timestamps: false,
    }
);

const Book = sequelize.define('Book',
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        price: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        bookPhoto: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        bookPhotoMimeType: {
            type: DataTypes.STRING,
            allowNull: true
        },
        genreId: {
            type: DataTypes.INTEGER,
            references: {
                model: Genre,
                key: 'id'
            }
        },
        publishingHouseId: {
            type: DataTypes.INTEGER,
            references: {
                model: Publishing_House,
                key: 'id'
            }
        },
        authorId: {
            type: DataTypes.INTEGER,
            references: {
                model: Author,
                key: 'id'
            }
        }
    },
    {
        timestamps: false,
    }
);

Book.belongsTo(Genre);
Book.belongsTo(Publishing_House);
Book.belongsTo(Author);

Genre.hasMany(Book);
Publishing_House.hasMany(Book);
Author.hasMany(Book);

export {
    Book,
    Genre,
    Publishing_House,
    Author
}