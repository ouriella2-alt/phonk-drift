import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Map as MapIcon, ChevronLeft, Music as MusicIcon } from 'lucide-react';
import { CARS, TRACKS, MUSIC_TRACKS } from '../constants';
import { Car, Track, GameState, MusicTrack } from '../types';

interface MenuProps {
  onStart: (car: Car, color: string, track: Track, music: MusicTrack) => void;
}

export const Menu: React.FC<MenuProps> = ({ onStart }) => {
  const [state, setState] = useState<GameState>('MENU');
  const [selectedCarIndex, setSelectedCarIndex] = useState(0);
  const [selectedTrackIndex, setSelectedTrackIndex] = useState(0);
  const [selectedMusicIndex, setSelectedMusicIndex] = useState(0);
  const [carColor, setCarColor] = useState(CARS[0].baseColor);

  const currentCar = CARS[selectedCarIndex];
  const currentTrack = TRACKS[selectedTrackIndex];
  const currentMusic = MUSIC_TRACKS[selectedMusicIndex];

  const handleStart = () => {
    onStart(currentCar, carColor, currentTrack, currentMusic);
  };

  return (
    <div className="relative w-full h-screen bg-[#050505] text-white overflow-hidden font-sans">
      {/* Background Video/Animation Placeholder */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />
        <div className="w-full h-full bg-[url('https://picsum.photos/seed/drift/1920/1080?blur=10')] bg-cover bg-center" />
      </div>

      <AnimatePresence mode="wait">
        {state === 'MENU' && (
          <motion.div 
            key="main-menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 flex flex-col items-center justify-center h-full"
          >
            <h1 className="text-8xl font-black italic tracking-tighter uppercase mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-yellow-400">
              PHONK DRIFT
            </h1>
            <p className="text-white/40 tracking-[0.5em] uppercase text-sm mb-12">Mini 2D Racing Experience</p>
            
            <div className="flex flex-col gap-4 w-64">
              <button 
                onClick={() => setState('TRACK_SELECT')}
                className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-cyan-400 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Play size={20} fill="currentColor" /> Play Game
                </span>
              </button>
              
              <button 
                onClick={() => setState('CAR_SELECT')}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 font-bold uppercase tracking-widest transition-all"
              >
                Garage
              </button>
            </div>
          </motion.div>
        )}

        {state === 'TRACK_SELECT' && (
          <motion.div 
            key="track-select"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="relative z-10 flex flex-col items-center justify-center h-full px-12"
          >
            <div className="flex items-center gap-4 mb-12">
              <button onClick={() => setState('MENU')} className="p-2 hover:bg-white/10 rounded-full"><ChevronLeft size={32} /></button>
              <h2 className="text-5xl font-black uppercase italic">Select Track</h2>
              <div className="w-12" />
            </div>

            <div className="grid grid-cols-3 gap-8 w-full max-w-6xl">
              {TRACKS.map((track, idx) => (
                <button
                  key={track.id}
                  onClick={() => setSelectedTrackIndex(idx)}
                  className={`relative group p-6 rounded-2xl border-2 transition-all text-left ${
                    selectedTrackIndex === idx ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/10 bg-white/5 hover:border-white/30'
                  }`}
                >
                  <div className="text-xs font-bold text-cyan-400 mb-2 uppercase tracking-widest">{track.difficulty}</div>
                  <h3 className="text-2xl font-bold mb-2">{track.name}</h3>
                  <p className="text-white/50 text-sm mb-6">{track.description}</p>
                  
                  <div className="aspect-video bg-black/40 rounded-lg flex items-center justify-center overflow-hidden">
                    {track.image ? (
                      <img 
                        src={track.image} 
                        alt={track.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <MapIcon size={48} className="text-white/20 group-hover:scale-110 transition-transform" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <button 
              onClick={() => setState('CAR_SELECT')}
              className="mt-12 px-12 py-4 bg-white text-black font-black uppercase tracking-widest hover:scale-105 transition-all"
            >
              Next: Select Car
            </button>
          </motion.div>
        )}

        {state === 'CAR_SELECT' && (
          <motion.div 
            key="car-select"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="relative z-10 flex flex-col items-center justify-center h-full px-12"
          >
            <div className="flex items-center gap-4 mb-12">
              <button onClick={() => setState('TRACK_SELECT')} className="p-2 hover:bg-white/10 rounded-full"><ChevronLeft size={32} /></button>
              <h2 className="text-5xl font-black uppercase italic">Garage</h2>
              <div className="w-12" />
            </div>

            <div className="flex gap-12 w-full max-w-6xl">
              {/* Car Preview */}
              <div className="flex-1 bg-white/5 rounded-3xl border border-white/10 p-12 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <motion.div 
                  key={currentCar.id}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-64 h-32 relative mb-12"
                >
                  <div 
                    className="w-full h-full rounded-xl shadow-2xl" 
                    style={{ backgroundColor: carColor }}
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black/20 font-black text-4xl uppercase italic">
                    {currentCar.name.split(' ')[0]}
                  </div>
                </motion.div>

                <div className="w-full space-y-4">
                  <StatBar label="Acceleration" value={currentCar.acceleration * 400} />
                  <StatBar label="Top Speed" value={currentCar.topSpeed * 14} />
                  <StatBar label="Handling" value={currentCar.handling * 1000} />
                  <StatBar label="Drift Factor" value={(1 - currentCar.driftFactor) * 1000} />
                </div>
              </div>

              {/* Customization */}
              <div className="w-96 flex flex-col gap-6">
                <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Select Model</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {CARS.map((car, idx) => (
                      <button
                        key={car.id}
                        onClick={() => {
                          setSelectedCarIndex(idx);
                          setCarColor(car.baseColor);
                        }}
                        className={`p-3 rounded-lg border transition-all text-sm font-bold ${
                          selectedCarIndex === idx ? 'border-cyan-400 bg-cyan-400/20' : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        {car.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">Custom Color</h4>
                  <div className="grid grid-cols-5 gap-2">
                    {['#ffffff', '#ff0055', '#0066ff', '#ff9900', '#00ff66', '#ffff00', '#9900ff', '#ff00ff', '#333333', '#00cccc'].map(color => (
                      <button
                        key={color}
                        onClick={() => setCarColor(color)}
                        className={`aspect-square rounded-full border-2 transition-all ${
                          carColor === color ? 'border-white scale-110' : 'border-transparent hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => setState('MUSIC_SELECT')}
                  className="mt-auto px-12 py-6 bg-cyan-400 text-black font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-3"
                >
                  Next: Select Music
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'MUSIC_SELECT' && (
          <motion.div 
            key="music-select"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="relative z-10 flex flex-col items-center justify-center h-full px-12"
          >
            <div className="flex items-center gap-4 mb-12">
              <button onClick={() => setState('CAR_SELECT')} className="p-2 hover:bg-white/10 rounded-full"><ChevronLeft size={32} /></button>
              <h2 className="text-5xl font-black uppercase italic">Soundtrack</h2>
              <div className="w-12" />
            </div>

            <div className="grid grid-cols-1 gap-4 w-full max-w-2xl">
              {MUSIC_TRACKS.map((track, idx) => (
                <button
                  key={track.id}
                  onClick={() => setSelectedMusicIndex(idx)}
                  className={`flex items-center gap-6 p-6 rounded-2xl border-2 transition-all text-left ${
                    selectedMusicIndex === idx ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/10 bg-white/5 hover:border-white/30'
                  }`}
                >
                  <div className={`p-4 rounded-full ${selectedMusicIndex === idx ? 'bg-cyan-400 text-black' : 'bg-white/10 text-white/40'}`}>
                    <MusicIcon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{track.name}</h3>
                    <p className="text-white/40 text-sm uppercase tracking-widest">{track.artist}</p>
                  </div>
                  {selectedMusicIndex === idx && (
                    <div className="text-cyan-400 text-xs font-black uppercase tracking-widest">Selected</div>
                  )}
                </button>
              ))}
            </div>

            <button 
              onClick={handleStart}
              className="mt-12 px-12 py-6 bg-cyan-400 text-black font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <Play size={24} fill="currentColor" /> Start Drift
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <div className="absolute bottom-8 left-8 flex items-center gap-6 text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
        <span>© 2026 PHONK DRIFT</span>
        <div className="w-1 h-1 bg-white/20 rounded-full" />
        <span>V 1.0.4</span>
      </div>
    </div>
  );
};

const StatBar = ({ label, value }: { label: string, value: number }) => (
  <div className="w-full">
    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1 text-white/60">
      <span>{label}</span>
      <span>{Math.round(value)}%</span>
    </div>
    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        className="h-full bg-cyan-400"
      />
    </div>
  </div>
);
