const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = require("./users");

const UserSession = sequelize.define("UserSession", {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  status: {
    type: DataTypes.STRING,
    defaultValue: "active"
  },

  login_at: {
    type: DataTypes.DATE
  },

  expire_at: {
    type: DataTypes.DATE
  }

}, {
  tableName: "user_sessions",
  timestamps: true
});

// UserSession.belongsTo(User, { foreignKey: "user_id" });

// User.hasMany(UserSession, { foreignKey: "user_id" });

module.exports = UserSession;