import React, { useState } from 'react';

const CreatePlaylistContent = ({ playlists, setPlaylists, setCurrentView }) => {
  const [name, setName] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    const newPlaylist = {
      id: Date.now().toString(),
      name: name.trim(),
      songIds: []
    };
    
    setPlaylists([...playlists, newPlaylist]);
    setCurrentView('library');
  };

  return (
    <div className="main-content" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
      <h1 style={{ color: 'white', marginBottom: '24px', fontSize: '48px', fontWeight: 'bold' }}>Name your playlist</h1>
      
      <form onSubmit={handleCreate} style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <input 
          type="text" 
          placeholder="New Playlist" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: 'var(--background-elevated)',
            color: 'white',
            fontSize: '32px',
            fontWeight: 'bold',
            outline: 'none',
            textAlign: 'center',
            marginBottom: '32px'
          }}
        />
        
        <button 
          type="submit"
          disabled={!name.trim()}
          style={{
            backgroundColor: name.trim() ? 'var(--accent)' : '#333',
            color: name.trim() ? 'black' : '#666',
            border: 'none',
            padding: '14px 32px',
            borderRadius: '500px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: name.trim() ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s ease'
          }}
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default CreatePlaylistContent;
