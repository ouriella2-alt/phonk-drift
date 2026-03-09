import React, { useState, useRef, useEffect } from 'react';
import { Menu } from './components/Menu';
import { GameCanvas } from './components/GameCanvas';
import { Car, Track, MusicTrack } from './types';
import { Volume2, VolumeX } from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [carColor, setCarColor] = useState('#ffffff');
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [selectedMusic, setSelectedMusic] = useState<MusicTrack | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
      if (!isMuted && isPlaying && selectedMusic) {
        audioRef.current.play().catch(() => console.log("Autoplay blocked"));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMuted, isPlaying, selectedMusic]);

  const handleStart = (car: Car, color: string, track: Track, music: MusicTrack) => {
    setSelectedCar(car);
    setCarColor(color);
    setSelectedTrack(track);
    setSelectedMusic(music);
    setIsPlaying(true);
  };

  const handleExit = () => {
    setIsPlaying(false);
  };

  return (
    <div className="w-full h-screen bg-[#050505]">
      {selectedMusic && (
        <audio 
          ref={audioRef} 
          loop 
          src={selectedMusic.url} 
        />
      )}

      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="fixed top-8 right-8 z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-md border border-white/10 transition-all text-white"
      >
        {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
      </button>

      {!isPlaying ? (
        <Menu onStart={handleStart} />
      ) : (
        selectedCar && selectedTrack && selectedMusic && (
          <GameCanvas 
            selectedCar={selectedCar} 
            carColor={carColor} 
            selectedTrack={selectedTrack} 
            selectedMusic={selectedMusic}
            onExit={handleExit} 
          />
        )
      )}
    </div>
  );
}
