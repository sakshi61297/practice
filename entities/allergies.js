const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Allergy = sequelize.define("Allergy", 
  {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  allergy_name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  description: {
    type: DataTypes.TEXT
  },

  status: {
    type: DataTypes.STRING,
    defaultValue: "active"
  }

}, {
  tableName: "allergies",
  timestamps: false
});

// const User = require("./users");
// const UserAllergy = require("./userAllergies");

// Allergy.belongsToMany(User, {
//   through: UserAllergy,
//   foreignKey: "allergy_id"
// });

module.exports = Allergy;