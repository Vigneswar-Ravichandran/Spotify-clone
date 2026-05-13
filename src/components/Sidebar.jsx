import React from 'react';
import { Home, Search, Library, PlusSquare, Heart } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView }) => {
  return (
    <div className="sidebar">
      <div className="nav-links">
        <div 
          className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
          onClick={() => setCurrentView('home')}
        >
          <Home size={24} />
          <span>Home</span>
        </div>
        <div 
          className={`nav-link ${currentView === 'search' ? 'active' : ''}`}
          onClick={() => setCurrentView('search')}
        >
          <Search size={24} />
          <span>Search</span>
        </div>
      </div>
      
      <div className="nav-links" style={{ flexGrow: 1 }}>
        <div 
          className={`nav-link ${currentView === 'library' ? 'active' : ''}`}
          onClick={() => setCurrentView('library')}
        >
          <Library size={24} />
          <span>Your Library</span>
        </div>
        
        <div style={{ marginTop: '24px' }}>
          <div 
            className={`nav-link ${currentView === 'create' ? 'active' : ''}`}
            style={{ marginBottom: '16px' }}
            onClick={() => setCurrentView('create')}
          >
            <PlusSquare size={24} />
            <span>Create Playlist</span>
          </div>
          <div 
            className={`nav-link ${currentView === 'liked' ? 'active' : ''}`}
            onClick={() => setCurrentView('liked')}
          >
            <Heart size={24} color={currentView === 'liked' ? 'white' : '#b3b3b3'} />
            <span>Liked Songs</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
