import React from 'react';
import { Play, Pause } from 'lucide-react';
import SongList from './SongList';
import { songs } from '../data/songs';

const PlaylistDetailContent = ({ 
  playlist, 
  playlists,
  setPlaylists,
  currentSong, 
  isPlaying, 
  playSong, 
  togglePlay, 
  likedSongIds, 
  toggleLike 
}) => {
  if (!playlist) return null;

  const playlistSongs = songs.filter(song => playlist.songIds.includes(song.id));

  const handleMainPlayClick = () => {
    if (playlistSongs.length === 0) return;
    
    if (isPlaying) {
      togglePlay();
    } else if (currentSong && playlistSongs.some(s => s.id === currentSong.id)) {
      togglePlay();
    } else {
      playSong(playlistSongs[0]);
    }
  };

  return (
    <div className="main-content" style={{ background: 'linear-gradient(180deg, #333 0%, var(--background-base) 100%)' }}>
      <div className="content-header">
        <div className="playlist-cover-container" onClick={handleMainPlayClick} style={{ background: '#282828', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {playlistSongs.length > 0 ? (
             <div className="playlist-cover-play-btn" style={{ opacity: 1, position: 'relative', bottom: 'auto', right: 'auto', background: 'var(--accent)', borderRadius: '50%', padding: '16px', display: 'flex', boxShadow: '0 8px 8px rgba(0,0,0,0.3)' }}>
               {isPlaying ? <Pause size={28} fill="black" color="black" /> : <Play size={28} fill="black" color="black" style={{ marginLeft: '4px' }} />}
             </div>
          ) : (
            <span style={{ color: '#b3b3b3', fontSize: '64px', fontWeight: 'bold' }}>{playlist.name[0]}</span>
          )}
        </div>
        <div className="playlist-info">
          <span>Playlist</span>
          <h1 style={{ fontSize: '48px', margin: '8px 0', fontWeight: '900' }}>{playlist.name}</h1>
          <p style={{ color: 'var(--text-base)' }}>{playlistSongs.length} {playlistSongs.length === 1 ? 'song' : 'songs'}</p>
        </div>
      </div>
      
      {playlistSongs.length > 0 ? (
        <SongList 
          songs={playlistSongs} 
          currentSong={currentSong} 
          isPlaying={isPlaying} 
          playSong={playSong} 
          likedSongIds={likedSongIds}
          toggleLike={toggleLike}
          playlists={playlists}
          setPlaylists={setPlaylists}
        />
      ) : (
        <div style={{ padding: '32px', textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: '16px' }}>Let's find something for your playlist</h2>
          <p style={{ color: 'var(--text-base)' }}>Go to Search to find songs and add them here.</p>
        </div>
      )}
    </div>
  );
};

export default PlaylistDetailContent;
