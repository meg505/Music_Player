const { DataTypes } = require("sequelize");
const sequelize = require("../sequelize");

const PlaylistSongs = sequelize.define("PlaylistSongs", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  playlistId: { type: DataTypes.INTEGER, allowNull: false },
  songId: { type: DataTypes.INTEGER, allowNull: false },
});

module.exports = PlaylistSongs;
