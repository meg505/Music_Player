const { DataTypes } = require("sequelize");
const sequelize = require("../sequelize");

const Song = sequelize.define("Song", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  artist: { type: DataTypes.STRING, allowNull: false },
  url: { type: DataTypes.STRING, allowNull: false }, // file path or link
});

module.exports = Song;
