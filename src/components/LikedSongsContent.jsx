import React from 'react';
import { Heart } from 'lucide-react';
import SongList from './SongList';
import { songs } from '../data/songs';

const LikedSongsContent = ({ currentSong, isPlaying, playSong, togglePlay, likedSongIds, toggleLike }) => {
  const likedSongsList = songs.filter(song => likedSongIds.includes(song.id));

  return (
    <div className="main-content" style={{ background: 'linear-gradient(180deg, #5c2c90 0%, var(--background-base) 100%)' }}>
      <div className="content-header">
        <div className="playlist-cover-container" style={{ background: 'linear-gradient(135deg, #450af5, #c4efd9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Heart size={64} fill="white" color="white" />
        </div>
        <div className="playlist-info">
          <span>Playlist</span>
          <h1>Liked Songs</h1>
          <p>{likedSongsList.length} {likedSongsList.length === 1 ? 'song' : 'songs'}</p>
        </div>
      </div>
      
      {likedSongsList.length > 0 ? (
        <SongList 
          songs={likedSongsList} 
          currentSong={currentSong} 
          isPlaying={isPlaying} 
          playSong={playSong} 
          likedSongIds={likedSongIds}
          toggleLike={toggleLike}
        />
      ) : (
        <div style={{ padding: '32px', textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '16px' }}>Songs you like will appear here</h2>
          <p style={{ color: 'var(--text-base)' }}>Save songs by tapping the heart icon.</p>
        </div>
      )}
    </div>
  );
};

export default LikedSongsContent;
