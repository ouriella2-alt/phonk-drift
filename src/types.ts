export type Track = {
  id: string;
  name: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  color: string;
  points: { x: number; y: number }[]; // Track center line
  width: number;
  image?: string;
};

export type Car = {
  id: string;
  name: string;
  acceleration: number;
  topSpeed: number;
  handling: number;
  driftFactor: number;
  baseColor: string;
  engineSoundUrl?: string;
  brakeSoundUrl?: string;
};

export type MusicTrack = {
  id: string;
  name: string;
  artist: string;
  url: string;
};

export type GameState = 'MENU' | 'TRACK_SELECT' | 'CAR_SELECT' | 'MUSIC_SELECT' | 'PLAYING' | 'PAUSED';

export type PlayerStats = {
  score: number;
  multiplier: number;
  driftAngle: number;
  isDrifting: boolean;
};
