import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DUMMY_TRACKS } from '../constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex flex-col items-center p-8 bg-black/60 backdrop-blur-md tron-glow-blue w-full max-w-md font-tron">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="relative w-56 h-56 mb-8 group">
        <motion.div
          key={currentTrack.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full h-full relative"
        >
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className={`w-full h-full object-cover rounded-sm grayscale brightness-50 contrast-125 transition-all duration-500 ${isPlaying ? 'brightness-100 grayscale-0' : ''}`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 border-2 border-tron-blue/30 group-hover:border-tron-blue/60 transition-colors" />
          <div className="absolute -inset-1 border border-tron-blue/10 pointer-events-none" />
        </motion.div>
        
        {isPlaying && (
          <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-tron-blue flex items-center justify-center rounded-sm shadow-[0_0_15px_#6fc3df]">
            <Volume2 size={20} className="text-black" />
          </div>
        )}
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-tron-blue mb-2 tracking-wider tron-text-glow">{currentTrack.title}</h2>
        <p className="text-tron-orange text-xs uppercase tracking-[0.4em] font-mono">{currentTrack.artist}</p>
      </div>

      <div className="w-full h-2 bg-tron-grid/50 mb-10 overflow-hidden relative">
        <motion.div 
          className="h-full bg-tron-blue shadow-[0_0_10px_#6fc3df]" 
          style={{ width: `${progress}%` }}
        />
        <div className="absolute top-0 right-0 h-full w-1 bg-white/20" />
      </div>

      <div className="flex items-center justify-between w-full px-6">
        <button onClick={handlePrev} className="text-tron-blue hover:text-tron-orange transition-colors">
          <SkipBack size={28} />
        </button>
        
        <button 
          onClick={togglePlay} 
          className="w-16 h-16 flex items-center justify-center border-2 border-tron-blue text-tron-blue hover:bg-tron-blue hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(111,195,223,0.3)]"
        >
          {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>

        <button onClick={handleNext} className="text-tron-blue hover:text-tron-orange transition-colors">
          <SkipForward size={28} />
        </button>
      </div>
    </div>
  );
};
