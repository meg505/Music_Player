import React from "react";
import "./Home.css";

export default function Home({ songs, onPlaySong, currentSong }) {
  return (
    <div style={{ padding: "20px", color: "#fff" }}>
      <h2>All Songs</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {songs.map((song) => {
          const isActive = currentSong && currentSong.id === song.id;
          return (
            <div
              key={song.id}
              onClick={() => onPlaySong(song)}
              style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                backgroundColor: isActive ? "#1db954" : "#222",
                padding: "10px",
                borderRadius: "8px",
                transition: "background-color 0.2s",
              }}
            >
              <div>
                <div style={{ fontWeight: "600" }}>{song.name}</div>
                <div style={{ fontSize: "12px", color: "#ccc" }}>{song.artist}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
