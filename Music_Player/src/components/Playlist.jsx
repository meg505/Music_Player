import React, { useState } from "react";
import './Playlist.css';

export default function Playlist({ songs, onPlaySong, currentSong }) {
  const [playlists, setPlaylists] = useState([]); // array of playlist objects
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  // Create a new playlist
  const createPlaylist = () => {
    if (newPlaylistName.trim() === "") return;
    setPlaylists([...playlists, { name: newPlaylistName, songs: [] }]);
    setNewPlaylistName("");
  };

  // Add song to a playlist
  const addSongToPlaylist = (playlistIndex, song) => {
    const updated = [...playlists];
    const playlist = updated[playlistIndex];

    // Avoid duplicate songs
    if (!playlist.songs.find((s) => s.id === song.id)) {
      playlist.songs.push(song);
      setPlaylists(updated);
    }
  };

  return (
    <div className="playlist-page" style={{ padding: "20px", color: "#fff" }}>
      <h2>🎵 Playlists</h2>

      {/* Create new playlist */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="New playlist name..."
          value={newPlaylistName}
          onChange={(e) => setNewPlaylistName(e.target.value)}
          style={{ padding: "5px", marginRight: "10px" }}
        />
        <button onClick={createPlaylist} style={{ padding: "5px 10px" }}>Create</button>
      </div>

      {/* Playlist list */}
      <div style={{ display: "flex", gap: "20px" }}>
        {playlists.map((pl, idx) => (
          <div key={idx} style={{ backgroundColor: "#222", padding: "10px", borderRadius: "8px", width: "200px" }}>
            <h3
              style={{ cursor: "pointer", color: selectedPlaylist === idx ? "#1db954" : "#fff" }}
              onClick={() => setSelectedPlaylist(idx)}
            >
              {pl.name} ({pl.songs.length})
            </h3>

            {selectedPlaylist === idx && (
              <div>
                <h4>Songs</h4>
                <ul style={{ paddingLeft: "15px" }}>
                  {pl.songs.length > 0 ? (
                    pl.songs.map((s) => (
                      <li key={s.id} style={{ cursor: "pointer", color: currentSong?.id === s.id ? "#1db954" : "#fff" }} onClick={() => onPlaySong(s)}>
                        {s.name} - {s.artist}
                      </li>
                    ))
                  ) : (
                    <li>No songs yet</li>
                  )}
                </ul>

                <h4>Add Song</h4>
                <ul style={{ paddingLeft: "15px" }}>
                  {songs.map((s) => (
                    <li key={s.id} style={{ cursor: "pointer" }} onClick={() => addSongToPlaylist(idx, s)}>
                      {s.name} - {s.artist}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}

        {playlists.length === 0 && <p>No playlists created yet.</p>}
      </div>
    </div>
  );
}
