import React, { useState } from 'react';
import { Play, Pause, Clock, Heart, Plus } from 'lucide-react';

const SongList = ({ songs, currentSong, isPlaying, playSong, likedSongIds = [], toggleLike, playlists = [], setPlaylists }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const addToPlaylist = (songId, playlistId) => {
    if (!setPlaylists) return;
    const updatedPlaylists = playlists.map(p => {
      if (p.id === playlistId && !p.songIds.includes(songId)) {
        return { ...p, songIds: [...p.songIds, songId] };
      }
      return p;
    });
    setPlaylists(updatedPlaylists);
    setActiveDropdown(null);
  };

  return (
    <div className="song-list-container">
      <div className="song-list-header">
        <div>#</div>
        <div>Title</div>
        <div><Clock size={16} /></div>
        <div style={{ width: '80px' }}></div>
      </div>
      
      {songs.map((song, index) => {
        const isCurrentSong = currentSong && currentSong.id === song.id;
        const isLiked = likedSongIds.includes(song.id);
        
        return (
          <div 
            key={song.id} 
            className={`song-row ${isCurrentSong ? 'playing' : ''}`}
            onClick={() => playSong(song)}
          >
            <div className="song-index-container" style={{ position: 'relative' }}>
              <span className="song-index">{isCurrentSong && isPlaying ? <div className="playing-bars">ılı</div> : index + 1}</span>
              <span className="play-icon-overlay">
                {isCurrentSong && isPlaying ? <Pause size={16} fill="white" /> : <Play size={16} fill="white" />}
              </span>
            </div>
            <div className="song-info">
              <span className="song-title">{song.title}</span>
              <span className="song-artist">{song.artist}</span>
            </div>
            <div className="song-duration">{song.duration}</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px', position: 'relative' }}>
              <div 
                className={`song-like-btn ${isLiked ? 'active' : ''}`} 
                onClick={(e) => {
                  e.stopPropagation();
                  if (toggleLike) toggleLike(song.id);
                }}
              >
                <Heart 
                  size={16} 
                  fill={isLiked ? "var(--accent)" : "none"} 
                  color={isLiked ? "var(--accent)" : "var(--text-base)"} 
                />
              </div>

              {playlists && playlists.length > 0 && (
                <div 
                  className="song-add-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveDropdown(activeDropdown === song.id ? null : song.id);
                  }}
                  style={{ opacity: activeDropdown === song.id ? 1 : undefined, cursor: 'pointer', color: 'var(--text-base)' }}
                >
                  <Plus size={18} />
                </div>
              )}

              {activeDropdown === song.id && (
                <div 
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: '0',
                    background: '#282828',
                    padding: '8px 0',
                    borderRadius: '4px',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.5)',
                    zIndex: 100,
                    minWidth: '150px'
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div style={{ padding: '8px 16px', fontSize: '12px', fontWeight: 'bold', color: '#b3b3b3', borderBottom: '1px solid #3e3e3e', marginBottom: '4px' }}>
                    Add to playlist
                  </div>
                  {playlists.map(p => (
                    <div 
                      key={p.id}
                      onClick={() => addToPlaylist(song.id, p.id)}
                      style={{ padding: '8px 16px', fontSize: '14px', color: 'white', cursor: 'pointer', opacity: p.songIds.includes(song.id) ? 0.5 : 1 }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3e3e3e'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      {p.name} {p.songIds.includes(song.id) && '(Added)'}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SongList;
