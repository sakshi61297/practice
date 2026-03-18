const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./users");
const Allergy = require("./allergies");
const UserAllergies = sequelize.define("UserAllergies", {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  allergy_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  diagnosed_at: {
    type: DataTypes.DATE
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "active"
  }
}, {
  tableName: "userAllergies",
  timestamps: true
});
UserAllergies.belongsTo(User, { foreignKey: "user_id" });
UserAllergies.belongsTo(Allergy, { foreignKey: "allergy_id" });

User.hasMany(UserAllergies, { foreignKey: "user_id" });
Allergy.hasMany(UserAllergies, { foreignKey: "allergy_id" });
module.exports = UserAllergies;