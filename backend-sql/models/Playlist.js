

const { DataTypes } = require("sequelize");
const sequelize = require("../sequelize");
const User = require("./user");
const Song = require("./Song");
const PlaylistSongs = require("./PlaylistSongs");

const Playlist = sequelize.define("Playlist", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
});

Playlist.belongsTo(User); 
Playlist.belongsToMany(Song, {
  through: PlaylistSongs,
  foreignKey: "playlistId",
  otherKey: "songId",
});

Song.belongsToMany(Playlist, {
  through: PlaylistSongs,
  foreignKey: "songId",
  otherKey: "playlistId",
});

module.exports = Playlist;


