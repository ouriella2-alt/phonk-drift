import { Car } from '../types';

export class CarEntity {
  x: number;
  y: number;
  angle: number;
  speed: number;
  velocityX: number;
  velocityY: number;
  targetSteering: number;
  currentSteering: number;
  isDriftMode: boolean;
  config: Car;
  color: string;
  image: HTMLImageElement | null = null;
  trails: { x1: number; y1: number; x2: number; y2: number; opacity: number }[] = [];
  particles: { x: number; y: number; vx: number; vy: number; life: number; size: number }[] = [];

  constructor(x: number, y: number, config: Car, color: string) {
    this.x = x;
    this.y = y;
    this.angle = 0;
    this.speed = 0;
    this.velocityX = 0;
    this.velocityY = 0;
    this.targetSteering = 0;
    this.currentSteering = 0;
    this.isDriftMode = false;
    this.config = config;
    this.color = color;

    // Load textures for specific cars
    if (config.id === 'supra' || config.id === 'skyline') {
      const img = new Image();
      img.onload = () => {
        this.image = img;
      };
      img.onerror = () => {
        console.warn(`Failed to load texture for ${config.id}, falling back to vector.`);
        this.image = null;
      };
      // Using high-quality top-down car sprites
      if (config.id === 'supra') {
        img.src = 'https://raw.githubusercontent.com/QuarkStar/top-down-car-physics/master/images/car.png';
      } else {
        img.src = 'https://raw.githubusercontent.com/QuarkStar/top-down-car-physics/master/images/car.png';
      }
    }
  }

  update(keys: { [key: string]: boolean }) {
    // Drift Mode Toggle (Space)
    this.isDriftMode = keys[' '];

    // Acceleration
    if (keys['ArrowUp'] || keys['w']) {
      this.speed += this.config.acceleration;
    } else if (keys['ArrowDown'] || keys['s']) {
      this.speed -= this.config.acceleration * 0.5;
    } else {
      this.speed *= 0.98; // Friction
    }

    // Speed limits
    if (this.speed > this.config.topSpeed) this.speed = this.config.topSpeed;
    if (this.speed < -this.config.topSpeed * 0.5) this.speed = -this.config.topSpeed * 0.5;

    // Steering with Delay
    this.targetSteering = 0;
    if (keys['ArrowLeft'] || keys['a']) {
      this.targetSteering = -1;
    }
    if (keys['ArrowRight'] || keys['d']) {
      this.targetSteering = 1;
    }

    // Smooth steering interpolation (delay)
    const steeringSmoothness = 0.15;
    this.currentSteering += (this.targetSteering - this.currentSteering) * steeringSmoothness;

    const turnSpeed = this.config.handling * (Math.abs(this.speed) / this.config.topSpeed + 0.2) * this.currentSteering;
    this.angle += turnSpeed;

    // Drift Physics
    const targetVx = Math.cos(this.angle) * this.speed;
    const targetVy = Math.sin(this.angle) * this.speed;

    // Susceptibility to sliding in drift mode
    const effectiveDriftFactor = this.isDriftMode 
      ? this.config.driftFactor * 0.8 // 20% more slide
      : this.config.driftFactor;

    this.velocityX += (targetVx - this.velocityX) * (1 - effectiveDriftFactor);
    this.velocityY += (targetVy - this.velocityY) * (1 - effectiveDriftFactor);

    this.velocityX *= 0.99;
    this.velocityY *= 0.99;

    this.x += this.velocityX;
    this.y += this.velocityY;

    // Trail and Particle Logic
    const driftAngle = Math.abs(this.angle - Math.atan2(this.velocityY, this.velocityX));
    const isActuallyDrifting = driftAngle > 0.3 && Math.abs(this.speed) > 1.5;

    if (isActuallyDrifting || this.isDriftMode) {
      // Rear tire positions (relative to car center)
      const rearOffset = -8;
      const sideOffset = 6;
      
      const rearLeftX = this.x + Math.cos(this.angle) * rearOffset - Math.sin(this.angle) * sideOffset;
      const rearLeftY = this.y + Math.sin(this.angle) * rearOffset + Math.cos(this.angle) * sideOffset;
      const rearRightX = this.x + Math.cos(this.angle) * rearOffset + Math.sin(this.angle) * sideOffset;
      const rearRightY = this.y + Math.sin(this.angle) * rearOffset - Math.cos(this.angle) * sideOffset;

      // Add trails
      this.trails.push({ x1: rearLeftX, y1: rearLeftY, x2: rearRightX, y2: rearRightY, opacity: 0.5 });
      if (this.trails.length > 300) this.trails.shift();

      // Add smoke particles
      if (Math.random() > 0.4) {
        this.particles.push({
          x: (rearLeftX + rearRightX) / 2,
          y: (rearLeftY + rearRightY) / 2,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          life: 1.0,
          size: Math.random() * 5 + 3
        });
      }
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.015;
      p.size += 0.15;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    // Fade trails
    for (let i = 0; i < this.trails.length; i++) {
      this.trails[i].opacity -= 0.0005;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    // Draw Trails (Skid marks)
    ctx.lineWidth = 4;
    for (let i = 0; i < this.trails.length; i++) {
      const t = this.trails[i];
      if (t.opacity <= 0) continue;
      
      ctx.fillStyle = `rgba(0, 0, 0, ${t.opacity})`;
      ctx.fillRect(t.x1 - 2, t.y1 - 2, 4, 4);
      ctx.fillRect(t.x2 - 2, t.y2 - 2, 4, 4);
    }

    // Draw Smoke
    for (const p of this.particles) {
      ctx.fillStyle = `rgba(220, 220, 220, ${p.life * 0.3})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    if (this.image && this.image.complete && this.image.naturalWidth > 0) {
      // Draw Texture
      ctx.drawImage(this.image, -15, -10, 30, 20);
      
      // Apply color overlay if needed (tinting)
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = this.color;
      ctx.globalAlpha = 0.4;
      ctx.fillRect(-15, -10, 30, 20);
      ctx.globalAlpha = 1.0;
      ctx.globalCompositeOperation = 'source-over';
    } else {
      // Fallback to Vector Graphics
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(-12, -6, 24, 12);

      // Car Body
      ctx.fillStyle = this.color;
      ctx.fillRect(-10, -8, 20, 16);

      // Roof
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.fillRect(-4, -6, 10, 12);

      // Windows
      ctx.fillStyle = '#333';
      ctx.fillRect(2, -5, 4, 10); // Front
      ctx.fillRect(-6, -5, 2, 10); // Back

      // Headlights
      ctx.fillStyle = '#ffffaa';
      ctx.fillRect(8, -7, 2, 3);
      ctx.fillRect(8, 4, 2, 3);

      // Taillights
      ctx.fillStyle = '#ff0000';
      ctx.fillRect(-10, -7, 1, 3);
      ctx.fillRect(-10, 4, 1, 3);
    }

    // Drift Mode Indicator (Glow and Text)
    if (this.isDriftMode) {
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00ffff';
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(-16, -11, 32, 22);

      // Drift Text
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#00ffff';
      ctx.font = 'bold 10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('DRIFT', 0, -15);
    }

    ctx.restore();
  }
}
