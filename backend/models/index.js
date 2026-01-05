// backend/models/index.js
import { sequelize } from "../config/db.js";
import User from "./User.js";
import Team from "./team.js";
import Clock from "./Clock.js";
import Report from "./report.js";

// Définir les relations entre les modèles
Team.hasMany(User, { foreignKey: "team_id", onDelete: "CASCADE" });
User.belongsTo(Team, { foreignKey: "team_id" });

User.hasMany(Clock, { foreignKey: "user_id", onDelete: "CASCADE" });
Clock.belongsTo(User, { foreignKey: "user_id" });

User.hasMany(Report, { foreignKey: "user_id", onDelete: "CASCADE" });
Report.belongsTo(User, { foreignKey: "user_id" });

// Export global
export { sequelize, User, Team, Clock, Report };
