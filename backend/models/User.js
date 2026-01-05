import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import Team from "./team.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    first_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("manager", "employee"),
      allowNull: false,
      defaultValue: "employee",
    },
  },
  { tableName: "users", timestamps: true }
);

// Relations
User.belongsTo(Team, {
  foreignKey: {
    name: "team_id",
    type: DataTypes.UUID,
    allowNull: true,
  },
  as: "team",
  onDelete: "SET NULL",
  onUpdate: "CASCADE",
});

Team.hasMany(User, {
  foreignKey: "team_id",
  as: "users",
});

export default User;
