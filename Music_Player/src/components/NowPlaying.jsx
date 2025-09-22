import React, { useRef, useEffect, useState } from "react";
import { FaHeart, FaStepBackward, FaStepForward, FaPlay, FaPause } from "react-icons/fa";

export default function NowPlayingBar({ currentSong, isPlaying, onPlay, onPause }) {
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (currentSong && audioRef.current) {
      audioRef.current.src = currentSong.url;
      if (isPlaying) audioRef.current.play();
    }
  }, [currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.play();
      else audioRef.current.pause();
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration || 1;
      setProgress((current / duration) * 100);
    }
  };

  const handleSeek = (e) => {
    if (audioRef.current) {
      const duration = audioRef.current.duration || 1;
      audioRef.current.currentTime = (e.target.value / 100) * duration;
      setProgress(e.target.value);
    }
  };

  const handleVolume = (e) => {
    const vol = e.target.value;
    setVolume(vol);
    if (audioRef.current) audioRef.current.volume = vol;
  };

  if (!currentSong) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "#121212",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 20px",
        boxShadow: "0 -2px 10px rgba(0,0,0,0.5)",
        zIndex: 1000,
      }}
    >
      {/* Left: Song Info + Like */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
        <img
          src={currentSong.img}
          alt={currentSong.name}
          style={{ width: "50px", height: "50px", borderRadius: "4px" }}
        />
        <div>
          <div style={{ fontWeight: 600 }}>{currentSong.name}</div>
          <div style={{ fontSize: "12px", color: "#b3b3b3" }}>{currentSong.artist}</div>
        </div>
        <FaHeart style={{ marginLeft: "12px", cursor: "pointer", color: "#b3b3b3" }} />
      </div>

      {/* Center: Controls + Progress */}
      <div style={{ flex: 2, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "5px" }}>
          <FaStepBackward style={{ cursor: "pointer" }} />
          {isPlaying ? (
            <FaPause style={{ fontSize: "24px", cursor: "pointer" }} onClick={onPause} />
          ) : (
            <FaPlay style={{ fontSize: "24px", cursor: "pointer" }} onClick={onPlay} />
          )}
          <FaStepForward style={{ cursor: "pointer" }} />
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={handleSeek}
          style={{
            width: "80%",
            appearance: "none",
            height: "4px",
            borderRadius: "2px",
            background: "#404040",
            cursor: "pointer",
          }}
        />
      </div>

      {/* Right: Volume */}
      <div style={{ flex: 1, display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "12px" }}>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={handleVolume}
          style={{
            width: "100px",
            appearance: "none",
            height: "4px",
            borderRadius: "2px",
            background: "#404040",
            cursor: "pointer",
          }}
        />
      </div>

      {/* Hidden audio element */}
      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} />
    </div>
  );
}
