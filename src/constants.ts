import { Car, Track, MusicTrack } from './types';

export const CARS: Car[] = [
  {
    id: 'hachi-roku',
    name: 'AE86 "Hachi-Roku"',
    acceleration: 0.15,
    topSpeed: 5,
    handling: 0.08,
    driftFactor: 0.96,
    baseColor: '#ffffff',
    engineSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-engine-start-01.mp3',
    brakeSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-skid-01.mp3',
  },
  {
    id: 'silvia',
    name: 'S15 "Silvia"',
    acceleration: 0.18,
    topSpeed: 5.5,
    handling: 0.07,
    driftFactor: 0.94,
    baseColor: '#ff0055',
    engineSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-engine-start-01.mp3',
    brakeSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-skid-01.mp3',
  },
  {
    id: 'skyline',
    name: 'R34 "Skyline"',
    acceleration: 0.22,
    topSpeed: 6.5,
    handling: 0.06,
    driftFactor: 0.92,
    baseColor: '#0066ff',
    engineSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-engine-start-01.mp3',
    brakeSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-skid-01.mp3',
  },
  {
    id: 'supra',
    name: 'MK4 "Supra"',
    acceleration: 0.25,
    topSpeed: 7,
    handling: 0.05,
    driftFactor: 0.90,
    baseColor: '#ff9900',
    engineSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-engine-start-01.mp3',
    brakeSoundUrl: 'https://www.soundjay.com/transportation/sounds/car-skid-01.mp3',
  },
];

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'phonk-1',
    name: 'Neon Drift',
    artist: 'Phonk Master',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 'phonk-2',
    name: 'Cyber Night',
    artist: 'Night Rider',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 'phonk-3',
    name: 'Midnight Chase',
    artist: 'Speed Demon',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

export const TRACKS: Track[] = [
  {
    id: 'oval',
    name: 'Neon Oval',
    description: 'A simple oval for beginners to practice drifting.',
    difficulty: 'Easy',
    color: '#00ffcc',
    width: 120,
    image: 'https://picsum.photos/seed/track1/400/225',
    points: [
      { x: 200, y: 200 },
      { x: 600, y: 200 },
      { x: 700, y: 300 },
      { x: 700, y: 500 },
      { x: 600, y: 600 },
      { x: 200, y: 600 },
      { x: 100, y: 500 },
      { x: 100, y: 300 },
    ],
  },
  {
    id: 'circuit',
    name: 'Cyber Circuit',
    description: 'A balanced track with sharp turns and long straights.',
    difficulty: 'Medium',
    color: '#ff00ff',
    width: 100,
    image: 'https://picsum.photos/seed/track2/400/225',
    points: [
      { x: 150, y: 150 },
      { x: 400, y: 150 },
      { x: 450, y: 250 },
      { x: 650, y: 250 },
      { x: 700, y: 150 },
      { x: 850, y: 150 },
      { x: 850, y: 550 },
      { x: 600, y: 550 },
      { x: 550, y: 450 },
      { x: 350, y: 450 },
      { x: 300, y: 550 },
      { x: 150, y: 550 },
    ],
  },
  {
    id: 'technical',
    name: 'Drift Mountain',
    description: 'Tight corners and narrow paths. Only for pros.',
    difficulty: 'Hard',
    color: '#ffff00',
    width: 80,
    image: 'https://picsum.photos/seed/track3/400/225',
    points: [
      { x: 100, y: 100 },
      { x: 300, y: 100 },
      { x: 300, y: 300 },
      { x: 500, y: 300 },
      { x: 500, y: 100 },
      { x: 800, y: 100 },
      { x: 800, y: 600 },
      { x: 600, y: 600 },
      { x: 600, y: 400 },
      { x: 400, y: 400 },
      { x: 400, y: 600 },
      { x: 100, y: 600 },
    ],
  },
];
