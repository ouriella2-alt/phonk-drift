import React, { useEffect, useRef, useState } from 'react';
import { Car, Track, MusicTrack } from '../types';
import { CarEntity } from '../entities/CarEntity';

interface GameCanvasProps {
  selectedCar: Car;
  carColor: string;
  selectedTrack: Track;
  selectedMusic: MusicTrack;
  onExit: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  selectedCar,
  carColor,
  selectedTrack,
  selectedMusic,
  onExit,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [isGameOver, setIsGameOver] = useState(false);
  const [shake, setShake] = useState(0);

  const engineAudioRef = useRef<HTMLAudioElement | null>(null);
  const brakeAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio
    engineAudioRef.current = new Audio(selectedCar.engineSoundUrl);
    engineAudioRef.current.loop = true;
    engineAudioRef.current.volume = 0;
    
    brakeAudioRef.current = new Audio(selectedCar.brakeSoundUrl);
    brakeAudioRef.current.loop = true;
    brakeAudioRef.current.volume = 0;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const car = new CarEntity(
      selectedTrack.points[0].x,
      selectedTrack.points[0].y,
      selectedCar,
      carColor
    );

    const keys: { [key: string]: boolean } = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
      if (engineAudioRef.current && engineAudioRef.current.paused) {
        engineAudioRef.current.play().catch(() => {});
      }
      if (brakeAudioRef.current && brakeAudioRef.current.paused) {
        brakeAudioRef.current.play().catch(() => {});
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => (keys[e.key] = false);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let animationFrameId: number;
    let lastTime = 0;
    let currentShake = 0;

    const drawTrack = () => {
      // Draw Grass/Terrain
      ctx.fillStyle = '#1a472a'; // Dark green grass
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Track Surface
      ctx.beginPath();
      ctx.strokeStyle = '#333';
      ctx.lineWidth = selectedTrack.width + 20;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      
      ctx.moveTo(selectedTrack.points[0].x, selectedTrack.points[0].y);
      for (let i = 1; i < selectedTrack.points.length; i++) {
        ctx.lineTo(selectedTrack.points[i].x, selectedTrack.points[i].y);
      }
      ctx.closePath();
      ctx.stroke();

      // Draw Tire Borders
      ctx.beginPath();
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 10;
      ctx.setLineDash([15, 15]);
      ctx.moveTo(selectedTrack.points[0].x, selectedTrack.points[0].y);
      for (let i = 1; i < selectedTrack.points.length; i++) {
        ctx.lineTo(selectedTrack.points[i].x, selectedTrack.points[i].y);
      }
      ctx.closePath();
      // Offset stroke for borders
      ctx.save();
      ctx.translate(0, 0);
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#222';
      
      // Left border
      ctx.save();
      ctx.translate(0, 0); // This is complex with just lineTo, but we can simulate with a wider stroke under the main track
      ctx.restore();
      
      ctx.restore();
      ctx.setLineDash([]);

      // Draw Center Line
      ctx.beginPath();
      ctx.strokeStyle = selectedTrack.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([20, 20]);
      ctx.moveTo(selectedTrack.points[0].x, selectedTrack.points[0].y);
      for (let i = 1; i < selectedTrack.points.length; i++) {
        ctx.lineTo(selectedTrack.points[i].x, selectedTrack.points[i].y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw "Tires" as small circles along the edges
      ctx.fillStyle = '#111';
      for (let i = 0; i < selectedTrack.points.length; i++) {
        const p1 = selectedTrack.points[i];
        const p2 = selectedTrack.points[(i + 1) % selectedTrack.points.length];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.sqrt(dx * dx + dy * dy);
        const steps = Math.floor(len / 20);
        
        for (let j = 0; j < steps; j++) {
          const t = j / steps;
          const px = p1.x + dx * t;
          const py = p1.y + dy * t;
          const nx = -dy / len;
          const ny = dx / len;
          
          const borderDist = selectedTrack.width / 2 + 10;
          ctx.beginPath();
          ctx.arc(px + nx * borderDist, py + ny * borderDist, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(px - nx * borderDist, py - ny * borderDist, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const checkCollision = () => {
      let minDistance = Infinity;
      for (let i = 0; i < selectedTrack.points.length; i++) {
        const p1 = selectedTrack.points[i];
        const p2 = selectedTrack.points[(i + 1) % selectedTrack.points.length];
        const dist = distToSegment({ x: car.x, y: car.y }, p1, p2);
        if (dist < minDistance) minDistance = dist;
      }

      if (minDistance > selectedTrack.width / 2) {
        // Off track!
        if (car.speed > 2) {
          currentShake = Math.min(currentShake + 2, 10);
        }
        car.speed *= 0.95; // Slow down
        setMultiplier(1);
      } else {
        // On track
        const driftAngle = Math.abs(car.angle - Math.atan2(car.velocityY, car.velocityX));
        if (driftAngle > 0.2 && car.speed > 2) {
          setScore(prev => prev + Math.floor(driftAngle * 10 * multiplier));
          setMultiplier(prev => Math.min(prev + 0.01, 10));
        } else {
          setMultiplier(prev => Math.max(prev - 0.05, 1));
        }
      }
    };

    const loop = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;

      // Update Audio
      if (engineAudioRef.current) {
        const speedRatio = Math.abs(car.speed) / selectedCar.topSpeed;
        engineAudioRef.current.volume = Math.min(0.3, speedRatio * 0.5);
        engineAudioRef.current.playbackRate = 0.5 + speedRatio * 1.5;
      }

      if (brakeAudioRef.current) {
        const isBraking = keys['s'] || keys['ArrowDown'];
        const brakeVolume = isBraking && Math.abs(car.speed) > 1 ? 0.2 : 0;
        brakeAudioRef.current.volume = brakeVolume;
      }

      ctx.save();
      if (currentShake > 0) {
        ctx.translate((Math.random() - 0.5) * currentShake, (Math.random() - 0.5) * currentShake);
        currentShake *= 0.9;
        if (currentShake < 0.1) currentShake = 0;
      }

      drawTrack();
      car.update(keys);
      checkCollision();
      car.draw(ctx);
      ctx.restore();

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (engineAudioRef.current) {
        engineAudioRef.current.pause();
        engineAudioRef.current = null;
      }
      if (brakeAudioRef.current) {
        brakeAudioRef.current.pause();
        brakeAudioRef.current = null;
      }
    };
  }, [selectedCar, carColor, selectedTrack]);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      <div className="absolute top-8 left-8 text-white font-mono">
        <div className="text-4xl font-bold mb-2">SCORE: {score}</div>
        <div className="text-2xl text-cyan-400">x{multiplier.toFixed(1)} MULTIPLIER</div>
      </div>

      <button 
        onClick={onExit}
        className="absolute top-8 right-8 px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all border border-white/20"
      >
        EXIT TO MENU
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm font-mono uppercase tracking-widest text-center">
        WASD or ARROWS to Drive • HOLD SPACE for Drift Mode<br/>
        Drift to earn points
      </div>
    </div>
  );
};

// Helper for collision
function distToSegment(p: { x: number; y: number }, v: { x: number; y: number }, w: { x: number; y: number }) {
  const l2 = Math.pow(v.x - w.x, 2) + Math.pow(v.y - w.y, 2);
  if (l2 === 0) return Math.sqrt(Math.pow(p.x - v.x, 2) + Math.pow(p.y - v.y, 2));
  let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.sqrt(Math.pow(p.x - (v.x + t * (w.x - v.x)), 2) + Math.pow(p.y - (v.y + t * (w.y - v.y)), 2));
}
