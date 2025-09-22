import React from "react";
import "./SongCard.css";

export default function SongCard({ song, onClick }) {
  return (
    <div className="song-card" onClick={onClick}>
      <img src={song.cover} alt={song.title} className="song-cover" />
      <div className="song-info">
        <h4>{song.title}</h4>
        <p>{song.artist}</p>
      </div>
    </div>
  );
}
