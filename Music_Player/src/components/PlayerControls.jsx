import React, { useState } from "react";
import { Play, Pause, SkipForward, SkipBack } from "lucide-react";
import "./PlayerControls.css";

export default function PlayerControls({ isPlaying, onPlay, onPause }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
      {isPlaying ? (
        <button
          onClick={onPause}
          style={{
            padding: "8px 15px",
            background: "#1db954",
            border: "none",
            borderRadius: "4px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Pause
        </button>
      ) : (
        <button
          onClick={onPlay}
          style={{
            padding: "8px 15px",
            background: "#1db954",
            border: "none",
            borderRadius: "4px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Play
        </button>
      )}
    </div>
  );
}
