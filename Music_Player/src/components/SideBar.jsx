import React from "react";
import "./Sidebar.css";

export default function Sidebar({ activePage, setActivePage }) {
  const menuItems = ["Home", "Search", "Library", "Playlist", "Queue", "Settings"];

  return (
    <div className="sidebar">
      <h2>🎵 My Music</h2>
      <ul>
        {menuItems.map((item) => (
          <li
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => setActivePage(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
