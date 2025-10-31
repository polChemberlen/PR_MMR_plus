import sequelize from "../configs/db.js";
import { DataTypes } from "sequelize";

const Role = sequelize.define('Role',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    }
  },
  {
    timestamps: false,
  }
);

const User = sequelize.define('User',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    login: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    profilePhoto: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    photoMimeType: {
      type: DataTypes.STRING,
      allowNull: true
    },
    role: { 
      type: DataTypes.STRING, 
      defaultValue: "USER",
      references: {
        model: Role,
        key: 'name'
      }
    }
  },
  {
    timestamps: false
  }
);

User.belongsTo(Role, {
  foreignKey: 'role',
  targetKey: 'name', 
  onDelete: 'CASCADE'
});

Role.hasMany(User, {
  foreignKey: 'role',
  sourceKey: 'name' 
});

export {
  User,
  Role
}
