const express = require("express");
const Playlist = require("../models/Playlist");
const Song = require("../models/Song");

const router = express.Router();

// Create playlist
router.post("/", async (req, res) => {
  try {
    const playlist = await Playlist.create(req.body);
    res.json(playlist);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all playlists
router.get("/", async (req, res) => {
  const playlists = await Playlist.findAll({ include: Song });
  res.json(playlists);
});

// Add song to playlist
router.post("/:playlistId/songs/:songId", async (req, res) => {
  try {
    const playlist = await Playlist.findByPk(req.params.playlistId);
    const song = await Song.findByPk(req.params.songId);
    if (playlist && song) {
      await playlist.addSong(song);
      res.json({ message: "Song added to playlist" });
    } else {
      res.status(404).json({ error: "Playlist or Song not found" });
    }
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
