const express = require("express");
const Song = require("../models/Song");

const router = express.Router();

// Create song
router.post("/", async (req, res) => {
  try {
    const song = await Song.create(req.body);
    res.json(song);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all songs
router.get("/", async (req, res) => {
  const songs = await Song.findAll();
  res.json(songs);
});

// Update song
router.put("/:id", async (req, res) => {
  try {
    await Song.update(req.body, { where: { id: req.params.id } });
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete song
router.delete("/:id", async (req, res) => {
  try {
    await Song.destroy({ where: { id: req.params.id } });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
