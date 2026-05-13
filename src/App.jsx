import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import PlayerBar from './components/PlayerBar';
import SearchContent from './components/SearchContent';
import LikedSongsContent from './components/LikedSongsContent';
import LibraryContent from './components/LibraryContent';
import CreatePlaylistContent from './components/CreatePlaylistContent';
import PlaylistDetailContent from './components/PlaylistDetailContent';
import { songs } from './data/songs';
import './index.css';

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [likedSongIds, setLikedSongIds] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [activePlaylistId, setActivePlaylistId] = useState(null);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0); // 0: off, 1: all, 2: one
  const audioRef = useRef(null);

  const toggleLike = (songId) => {
    setLikedSongIds(prev => 
      prev.includes(songId) 
        ? prev.filter(id => id !== songId)
        : [...prev, songId]
    );
  };

  // Initialize with the first song
  useEffect(() => {
    if (songs.length > 0 && !currentSong) {
      setCurrentSong(songs[0]);
    }
  }, []);

  const playSong = (song) => {
    if (currentSong && currentSong.id === song.id) {
      togglePlay();
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (!currentSong) {
      setCurrentSong(songs[0]);
      setIsPlaying(true);
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    if (!currentSong) return;
    
    if (repeatMode === 2) {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(e => console.log(e));
      }
      return;
    }

    let nextIndex;
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * songs.length);
    } else {
      const currentIndex = songs.findIndex(s => s.id === currentSong.id);
      nextIndex = currentIndex + 1;
      
      if (nextIndex >= songs.length) {
        if (repeatMode === 1) {
          nextIndex = 0;
        } else {
          setIsPlaying(false);
          return;
        }
      }
    }
    
    setCurrentSong(songs[nextIndex]);
    setIsPlaying(true);
  };

  const playPrevious = () => {
    if (!currentSong) return;
    
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    if (isShuffle) {
      const nextIndex = Math.floor(Math.random() * songs.length);
      setCurrentSong(songs[nextIndex]);
      setIsPlaying(true);
      return;
    }

    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    let previousIndex = currentIndex - 1;
    if (previousIndex < 0) {
      if (repeatMode === 1) {
        previousIndex = songs.length - 1;
      } else {
        previousIndex = 0;
      }
    }
    setCurrentSong(songs[previousIndex]);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(error => console.log("Playback failed:", error));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSong]);

  return (
    <div className="app-container">
      <audio 
        ref={audioRef} 
        src={currentSong ? currentSong.url : ''} 
        onEnded={playNext}
      />
      
      <div className="main-view">
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
        {currentView === 'home' && (
          <MainContent 
            currentSong={currentSong} 
            isPlaying={isPlaying} 
            playSong={playSong} 
            togglePlay={togglePlay}
            likedSongIds={likedSongIds}
            toggleLike={toggleLike}
          />
        )}
        {currentView === 'search' && (
          <SearchContent 
            currentSong={currentSong} 
            isPlaying={isPlaying} 
            playSong={playSong} 
            likedSongIds={likedSongIds}
            toggleLike={toggleLike}
          />
        )}
        {currentView === 'library' && (
          <LibraryContent 
            playlists={playlists} 
            setCurrentView={setCurrentView}
            setActivePlaylistId={setActivePlaylistId}
          />
        )}
        {currentView === 'playlistDetail' && (
          <PlaylistDetailContent 
            playlist={playlists.find(p => p.id === activePlaylistId)}
            playlists={playlists}
            setPlaylists={setPlaylists}
            currentSong={currentSong}
            isPlaying={isPlaying}
            playSong={playSong}
            togglePlay={togglePlay}
            likedSongIds={likedSongIds}
            toggleLike={toggleLike}
          />
        )}
        {currentView === 'create' && (
          <CreatePlaylistContent 
            playlists={playlists}
            setPlaylists={setPlaylists}
            setCurrentView={setCurrentView}
          />
        )}
        {currentView === 'liked' && (
          <LikedSongsContent 
            currentSong={currentSong} 
            isPlaying={isPlaying} 
            playSong={playSong} 
            likedSongIds={likedSongIds}
            toggleLike={toggleLike}
          />
        )}
      </div>
      
      <PlayerBar 
        currentSong={currentSong}
        isPlaying={isPlaying}
        togglePlay={togglePlay}
        onNext={playNext}
        onPrevious={playPrevious}
        audioRef={audioRef}
        likedSongIds={likedSongIds}
        toggleLike={toggleLike}
        isShuffle={isShuffle}
        setIsShuffle={setIsShuffle}
        repeatMode={repeatMode}
        setRepeatMode={setRepeatMode}
      />
    </div>
  );
}

export default App;
