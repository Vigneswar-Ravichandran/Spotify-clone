import React, { useState } from 'react';
import { Search } from 'lucide-react';
import SongList from './SongList';
import { songs } from '../data/songs';

const SearchContent = ({ currentSong, isPlaying, playSong, togglePlay, likedSongIds, toggleLike }) => {
  const [query, setQuery] = useState('');

  const filteredSongs = songs.filter(song => 
    song.title.toLowerCase().includes(query.toLowerCase()) || 
    song.artist.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="main-content" style={{ padding: '24px' }}>
      <div style={{ marginBottom: '32px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '12px', left: '16px' }}>
          <Search size={24} color="#000" />
        </div>
        <input 
          type="text" 
          placeholder="What do you want to listen to?" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '12px 16px 12px 48px',
            borderRadius: '500px',
            border: 'none',
            fontSize: '16px',
            fontWeight: '500',
            color: '#000',
            backgroundColor: '#fff',
            outline: 'none'
          }}
        />
      </div>
      
      {query ? (
        <>
          <h2 style={{ color: 'white', marginBottom: '16px', fontSize: '24px' }}>Top Results</h2>
          {filteredSongs.length > 0 ? (
            <SongList 
              songs={filteredSongs} 
              currentSong={currentSong} 
              isPlaying={isPlaying} 
              playSong={playSong} 
              likedSongIds={likedSongIds}
              toggleLike={toggleLike}
            />
          ) : (
            <p style={{ color: 'var(--text-base)' }}>No results found for "{query}"</p>
          )}
        </>
      ) : (
        <div>
          <h2 style={{ color: 'white', marginBottom: '16px', fontSize: '24px' }}>Browse all</h2>
          <p style={{ color: 'var(--text-base)' }}>Start typing to search for songs or artists.</p>
        </div>
      )}
    </div>
  );
};

export default SearchContent;
