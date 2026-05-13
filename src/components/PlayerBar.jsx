import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle, Heart, Mic2, ListMusic, MonitorSpeaker } from 'lucide-react';

const PlayerBar = ({ 
  currentSong, 
  isPlaying, 
  togglePlay, 
  onNext, 
  onPrevious,
  audioRef,
  likedSongIds = [],
  toggleLike,
  isShuffle,
  setIsShuffle,
  repeatMode,
  setRepeatMode
}) => {
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');
  const [volume, setVolume] = useState(1);
  
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);
  const [isDraggingVolume, setIsDraggingVolume] = useState(false);

  const progressBarRef = useRef(null);
  const volumeBarRef = useRef(null);
  
  const isLiked = currentSong && likedSongIds.includes(currentSong.id);

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateProgress = () => {
      if (audio.duration && !isDraggingProgress) {
        const currentProgress = (audio.currentTime / audio.duration) * 100;
        setProgress(currentProgress);
        setCurrentTime(formatTime(audio.currentTime));
      }
    };

    const updateDuration = () => {
      if (audio.duration) {
        setDuration(formatTime(audio.duration));
      }
    };

    if (audio) {
      audio.addEventListener('timeupdate', updateProgress);
      audio.addEventListener('loadedmetadata', updateDuration);
      return () => {
        audio.removeEventListener('timeupdate', updateProgress);
        audio.removeEventListener('loadedmetadata', updateDuration);
      }
    }
  }, [audioRef, currentSong, isDraggingProgress]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDraggingProgress) handleProgressClick(e);
      if (isDraggingVolume) handleVolumeClick(e);
    };
    const handleMouseUp = () => {
      setIsDraggingProgress(false);
      setIsDraggingVolume(false);
    };
    
    if (isDraggingProgress || isDraggingVolume) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingProgress, isDraggingVolume]);

  const formatTime = (time) => {
    if (time && !isNaN(time)) {
      const minutes = Math.floor(time / 60);
      const formatSeconds = Math.floor(time % 60) < 10 ? `0${Math.floor(time % 60)}` : Math.floor(time % 60);
      return `${minutes}:${formatSeconds}`;
    }
    return '0:00';
  };

  const handleProgressClick = (e) => {
    const bar = progressBarRef.current;
    if (bar && audioRef.current && audioRef.current.duration) {
      const rect = bar.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audioRef.current.currentTime = pos * audioRef.current.duration;
      setProgress(pos * 100);
      setCurrentTime(formatTime(pos * audioRef.current.duration));
    }
  };

  const handleVolumeClick = (e) => {
    const bar = volumeBarRef.current;
    if (bar && audioRef.current) {
      const rect = bar.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      setVolume(pos);
      audioRef.current.volume = pos;
    }
  };

  const toggleRepeat = () => {
    const nextMode = (repeatMode + 1) % 3;
    setRepeatMode(nextMode);
    if (audioRef.current) {
      audioRef.current.loop = nextMode === 2;
    }
  };

  return (
    <div className="player-bar">
      <div className="now-playing">
        {currentSong && (
          <>
            <img src="https://res.cloudinary.com/dq113v4nc/image/upload/v1778298407/sai_ki8ise.jpg" alt="Artist" className="now-playing-image" />
            <div className="now-playing-info">
              <div className="now-playing-title">{currentSong.title}</div>
              <div className="now-playing-artist">{currentSong.artist}</div>
            </div>
            <button 
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginLeft: '16px', display: 'flex', alignItems: 'center' }}
              onClick={() => toggleLike(currentSong.id)}
            >
              <Heart 
                size={16} 
                fill={isLiked ? "var(--accent)" : "none"} 
                color={isLiked ? "var(--accent)" : "var(--text-base)"} 
              />
            </button>
          </>
        )}
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button className={`control-btn ${isShuffle ? 'active' : ''}`} onClick={() => setIsShuffle(!isShuffle)}>
            <Shuffle size={20} />
          </button>
          <button className="control-btn" onClick={onPrevious}><SkipBack size={24} fill="currentColor" /></button>
          <button className="control-btn play-pause-btn" onClick={togglePlay}>
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          </button>
          <button className="control-btn" onClick={onNext}><SkipForward size={24} fill="currentColor" /></button>
          <button className={`control-btn ${repeatMode !== 0 ? 'active' : ''}`} onClick={toggleRepeat} style={{ position: 'relative' }}>
            <Repeat size={20} />
            {repeatMode === 2 && <span style={{ position: 'absolute', top: '-4px', right: '-4px', fontSize: '9px', background: 'var(--accent)', color: 'black', borderRadius: '50%', width: '12px', height: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>1</span>}
          </button>
        </div>

        <div className="progress-container">
          <span className="time-text">{currentTime}</span>
          <div 
            className="progress-bar-bg" 
            ref={progressBarRef} 
            onMouseDown={(e) => { setIsDraggingProgress(true); handleProgressClick(e); }}
          >
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            <div className="progress-handle" style={{ left: `calc(${progress}% - 6px)` }}></div>
          </div>
          <span className="time-text end">{duration}</span>
        </div>
      </div>

      <div className="volume-controls" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button style={{ background: 'transparent', border: 'none', color: '#b3b3b3', cursor: 'pointer', display: 'flex' }} onClick={() => alert('Lyrics coming soon!')}>
          <Mic2 size={16} />
        </button>
        <button style={{ background: 'transparent', border: 'none', color: '#b3b3b3', cursor: 'pointer', display: 'flex' }} onClick={() => alert('Queue coming soon!')}>
          <ListMusic size={16} />
        </button>
        <button style={{ background: 'transparent', border: 'none', color: '#b3b3b3', cursor: 'pointer', display: 'flex' }} onClick={() => alert('Connect to a device coming soon!')}>
          <MonitorSpeaker size={16} />
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', maxWidth: '120px' }}>
          <Volume2 size={20} color="#b3b3b3" />
          <div 
            className="volume-bar-bg" 
            ref={volumeBarRef} 
            onMouseDown={(e) => { setIsDraggingVolume(true); handleVolumeClick(e); }}
          >
            <div className="volume-bar-fill" style={{ width: `${volume * 100}%` }}></div>
            <div className="volume-handle" style={{ left: `calc(${volume * 100}% - 6px)` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerBar;
