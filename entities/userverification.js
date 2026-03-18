const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const UserVerification = sequelize.define(
  "UserVerification",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    verification_code: {
      type: DataTypes.STRING,
      allowNull: false
    },

email: {
  type: DataTypes.STRING,
  allowNull: false
},
    status: {
      type: DataTypes.STRING,
      defaultValue: "pending"
    },
    
    expire_at: {
      type: DataTypes.DATE
    }
  },

  {
    tableName: "user_verifications",
    timestamps: true
  }
);

module.exports = UserVerification;