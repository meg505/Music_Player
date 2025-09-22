import React from "react";
import './Queue.css';

export default function Queue() {

  const queue = [
    { id: 1, title: "Song One", artist: "Artist A" },
    { id: 2, title: "Song Two", artist: "Artist B" },
    { id: 3, title: "Song Three", artist: "Artist C" },
    { id: 4, title: "Song Four", artist: "Artist D" },
    { id: 5, title: "Song Five", artist: "Artist E" },
    { id: 6, title: "Song Six", artist: "Artist F" },
    { id: 7, title: "Song Seven", artist: "Artist G" },
    { id: 8, title: "Song Eight", artist: "Artist H" },
    { id: 9, title: "Song Nine", artist: "Artist I" },
    { id: 10, title: "Song Ten", artist: "Artist J" },
    { id: 11, title: "Song Eleven", artist: "Artist K" },
    { id: 12, title: "Song Twelve", artist: "Artist L" },
    { id: 13, title: "Song Thirteen", artist: "Artist M" },
    { id: 14, title: "Song Fourteen", artist: "Artist N" },
    { id: 15, title: "Song Fifteen", artist: "Artist O" },
    { id: 16, title: "Song Sixteen", artist: "Artist P" },
    { id: 17, title: "Song Seventeen", artist: "Artist Q" },
    { id: 18, title: "Song Eighteen", artist: "Artist R" },
    { id: 19, title: "Song Nineteen", artist: "Artist S" },
    { id: 20, title: "Song Twenty", artist: "Artist T" },
  ];

  return (
    <div className="page">
      <h2>📃 Queue</h2>
      <ul>
        {queue.map((s) => (
          <li key={s.id}>{s.title} - {s.artist}</li>
        ))}
      </ul>
    </div>
  );
}
