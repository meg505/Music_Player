import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Search from "./components/Search";
import Library from "./components/Library";
import Playlist from "./components/Playlist";
import Queue from "./components/Queue";
import Settings from "./components/Settings";
import NowPlayingBar from "./components/NowPlaying";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // 20 sample songs without images
  const songs = [
    { id: 1, name: "Song One", artist: "Artist A", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: 2, name: "Song Two", artist: "Artist B", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: 3, name: "Song Three", artist: "Artist C", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: 4, name: "Song Four", artist: "Artist D", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    { id: 5, name: "Song Five", artist: "Artist E", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
    { id: 6, name: "Song Six", artist: "Artist F", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
    { id: 7, name: "Song Seven", artist: "Artist G", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
    { id: 8, name: "Song Eight", artist: "Artist H", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    { id: 9, name: "Song Nine", artist: "Artist I", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
    { id: 10, name: "Song Ten", artist: "Artist J", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
    { id: 11, name: "Song Eleven", artist: "Artist K", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { id: 12, name: "Song Twelve", artist: "Artist L", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
    { id: 13, name: "Song Thirteen", artist: "Artist M", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { id: 14, name: "Song Fourteen", artist: "Artist N", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
    { id: 15, name: "Song Fifteen", artist: "Artist O", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
    { id: 16, name: "Song Sixteen", artist: "Artist P", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
    { id: 17, name: "Song Seventeen", artist: "Artist Q", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
    { id: 18, name: "Song Eighteen", artist: "Artist R", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    { id: 19, name: "Song Nineteen", artist: "Artist S", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
    { id: 20, name: "Song Twenty", artist: "Artist T", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
  ];

  // Play / Pause handlers
  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };
  const pauseSong = () => setIsPlaying(false);
  const resumeSong = () => setIsPlaying(true);

  // Render active page
  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return <Home songs={songs} onPlaySong={playSong} currentSong={currentSong} />;
      case "Search":
        return <Search songs={songs} onPlaySong={playSong} currentSong={currentSong} />;
      case "Library":
        return <Library songs={songs} onPlaySong={playSong} currentSong={currentSong} />;
      case "Playlist":
        return <Playlist songs={songs} onPlaySong={playSong} currentSong={currentSong} />;
      case "Queue":
        return <Queue songs={songs} onPlaySong={playSong} currentSong={currentSong} />;
      case "Settings":
        return <Settings />;
      default:
        return <Home songs={songs} onPlaySong={playSong} currentSong={currentSong} />;
    }
  };

  return (
    <div className="app">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">{renderPage()}</div>

      <NowPlayingBar
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlay={resumeSong}
        onPause={pauseSong}
      />
    </div>
  );
}

export default App;
