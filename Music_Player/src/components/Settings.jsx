import React from "react";
import "./Settings.css";

export default function Settings({ isDarkMode, toggleTheme }) {
  return (
    <div className="settings-page">
      <h2>Settings</h2>

      {/* Theme Toggle */}
      <div className="settings-item">
        <span>{isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
        <label className="switch">
          <input type="checkbox" checked={isDarkMode} onChange={toggleTheme} />
          <span className="slider round"></span>
        </label>
      </div>

      {/* Playback Quality */}
      <div className="settings-item">
        <span>Playback Quality</span>
        <select className="settings-select">
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High" selected>High</option>
        </select>
      </div>

      {/* Notifications */}
      <div className="settings-item">
        <span>Notifications</span>
        <label className="switch">
          <input type="checkbox" defaultChecked />
          <span className="slider round"></span>
        </label>
      </div>

      {/* Autoplay */}
      <div className="settings-item">
        <span>Autoplay</span>
        <label className="switch">
          <input type="checkbox" defaultChecked />
          <span className="slider round"></span>
        </label>
      </div>

      {/* Volume Normalization */}
      <div className="settings-item">
        <span>Volume Normalization</span>
        <label className="switch">
          <input type="checkbox" />
          <span className="slider round"></span>
        </label>
      </div>

      <p className="note">
        All changes are applied immediately and will persist during this session.
      </p>
    </div>
  );
}
