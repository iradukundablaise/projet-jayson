import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import User from "./user.js";

const Clock = sequelize.define(
  "Clock",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    type: {
      type: DataTypes.ENUM("in", "out"),
      allowNull: false,
    },
    clock_time: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  { tableName: "clocks", timestamps: true }
);

Clock.belongsTo(User, {
  foreignKey: {
    name: "user_id",
    type: DataTypes.UUID,
    allowNull: false,
  },
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

User.hasMany(Clock, { foreignKey: "user_id", as: "clocks" });

export default Clock;
