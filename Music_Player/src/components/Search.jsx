import React, { useState } from "react";
import "./Search.css";

export default function Search({ songs, onPlaySong, currentSong }) {
  const [query, setQuery] = useState("");

  // Filter songs based on search query (name or artist)
  const filteredSongs = songs.filter(
    (song) =>
      song.name.toLowerCase().includes(query.toLowerCase()) ||
      song.artist.toLowerCase().includes(query.toLowerCase())
  );

  // If query is empty, show all songs
  const displayedSongs = query ? filteredSongs : songs;

  return (
    <div className="search-page">
      <h2>Search Songs</h2>
      <input
        type="text"
        placeholder="Search songs or artists..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      <div className="search-results">
        {displayedSongs.length > 0 ? (
          displayedSongs.map((song) => {
            const isActive = currentSong && currentSong.id === song.id;
            return (
              <div
                key={song.id}
                className={`song-card ${isActive ? "active" : ""}`}
                onClick={() => onPlaySong(song)}
              >
                <div className="song-info">
                  <strong>{song.name}</strong>
                  <span>{song.artist}</span>
                </div>
              </div>
            );
          })
        ) : (
          <p className="no-results">No songs found.</p>
        )}
      </div>
    </div>
  );
}
