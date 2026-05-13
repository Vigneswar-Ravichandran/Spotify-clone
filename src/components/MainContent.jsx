import React from 'react';
import { Play, Pause } from 'lucide-react';
import SongList from './SongList';
import { songs } from '../data/songs';

const MainContent = ({ currentSong, isPlaying, playSong, togglePlay, likedSongIds, toggleLike }) => {
  const handleMainPlayClick = () => {
    if (isPlaying) {
      togglePlay();
    } else if (currentSong) {
      togglePlay();
    } else {
      playSong(songs[0]);
    }
  };

  return (
    <div className="main-content">
      <div className="content-header">
        <div className="playlist-cover-container" onClick={handleMainPlayClick}>
          <img src="https://res.cloudinary.com/dq113v4nc/image/upload/v1778298407/sai_ki8ise.jpg" alt="Artist" className="playlist-cover-image" />
          <div className="playlist-cover-play-btn">
            {isPlaying ? <Pause size={28} fill="black" color="black" /> : <Play size={28} fill="black" color="black" style={{ marginLeft: '4px' }} />}
          </div>
        </div>
        <div className="playlist-info">
          <span>Playlist</span>
          <h1>sai hits</h1>
          <p>Your custom playlist of tracks hosted on Cloudinary.</p>
        </div>
      </div>
      
      <SongList 
        songs={songs} 
        currentSong={currentSong} 
        isPlaying={isPlaying} 
        playSong={playSong} 
        likedSongIds={likedSongIds}
        toggleLike={toggleLike}
      />
    </div>
  );
};

export default MainContent;
