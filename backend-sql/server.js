require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./sequelize");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/users", require("./Routes/userroutes"));
app.use("/songs", require("./Routes/songroutes"));
app.use("/playlists", require("./Routes/playlistroutes"));

const PORT = process.env.PORT || 5000;

// Sync DB and start server
app.listen(PORT, async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log("✅ Database synced");
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  } catch (err) {
    console.error("❌ Database error:", err);
  }
});
