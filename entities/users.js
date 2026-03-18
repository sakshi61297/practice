const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    
   gender: {
    type: DataTypes.STRING
  },

  age: {
    type: DataTypes.INTEGER
  },
   
},
 {
    tableName: "users",
    timestamps: false
});

// const Allergy = require("./allergies");
// const UserAllergy = require("./userAllergies");

// User.belongsToMany(Allergy, {
//     through: UserAllergy,
//     foreignKey: "user_id"
// });

module.exports = User;