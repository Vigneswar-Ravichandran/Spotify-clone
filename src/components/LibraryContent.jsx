import React from 'react';

const LibraryContent = ({ playlists, setCurrentView, setActivePlaylistId }) => {
  return (
    <div className="main-content" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ color: 'white', fontSize: '32px', fontWeight: 'bold' }}>Your Library</h1>
        <button 
          onClick={() => setCurrentView('create')}
          style={{
            background: 'white',
            color: 'black',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '500px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Create Playlist
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '24px' }}>
        {playlists.map(playlist => (
          <div 
            key={playlist.id} 
            onClick={() => {
              setActivePlaylistId(playlist.id);
              setCurrentView('playlistDetail');
            }}
            style={{ 
              background: 'var(--background-elevated)', 
              padding: '16px', 
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'background 0.2s ease'
            }}
          >
            <div style={{ width: '100%', aspectRatio: '1', background: '#333', borderRadius: '4px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#b3b3b3' }}>Playlist</span>
            </div>
            <h3 style={{ color: 'white', fontSize: '16px', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{playlist.name}</h3>
            <p style={{ color: 'var(--text-base)', fontSize: '14px' }}>By You</p>
          </div>
        ))}

        {playlists.length === 0 && (
          <p style={{ color: 'var(--text-base)', gridColumn: '1 / -1' }}>You don't have any playlists yet.</p>
        )}
      </div>
    </div>
  );
};

export default LibraryContent;
