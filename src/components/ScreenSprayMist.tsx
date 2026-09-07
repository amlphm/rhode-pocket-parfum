import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface ScreenSprayMistProps {
  /** Nozzle origin percentage in the container { x, y } (e.g. { x: 42, y: 26 }) */
  origin: { x: number; y: number };
  /** Angle of spray towards screen/upwards in degrees */
  angle?: number;
  className?: string;
  active?: boolean;
}

interface MistParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  vz: number; // Z-axis towards screen / viewer
  z: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  color: string;
  blur: number;
}

export const ScreenSprayMist: React.FC<ScreenSprayMistProps> = ({
  origin,
  angle = -55,
  className = '',
  active = true,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (shouldReduceMotion || !active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles: MistParticle[] = [];
    const rad = (angle * Math.PI) / 180;
    const baseDirX = Math.cos(rad);
    const baseDirY = Math.sin(rad);

    // Warm golden fine mist palette
    const colors = [
      'rgba(255, 230, 180, ',
      'rgba(255, 215, 140, ',
      'rgba(255, 245, 220, ',
      'rgba(240, 190, 100, ',
      'rgba(255, 255, 255, ',
    ];

    const spawnParticles = (count: number) => {
      const originX = (origin.x / 100) * width;
      const originY = (origin.y / 100) * height;

      for (let i = 0; i < count; i++) {
        // Cone spread with wide dispersal towards screen
        const spread = (Math.random() - 0.5) * 0.9;
        const speed = 2.5 + Math.random() * 5.5;
        const dirX = baseDirX + spread * -baseDirY;
        const dirY = baseDirY + spread * baseDirX;

        // Z-axis movement: coming out directly towards user / screen
        const vz = 0.8 + Math.random() * 2.2;

        const maxLife = 60 + Math.random() * 70;
        const baseColor = colors[Math.floor(Math.random() * colors.length)];
        const maxAlpha = 0.45 + Math.random() * 0.45;

        particles.push({
          x: originX + (Math.random() - 0.5) * 4,
          y: originY + (Math.random() - 0.5) * 4,
          vx: dirX * speed,
          vy: dirY * speed,
          vz,
          z: 0.2, // Starts at nozzle plane, expands towards screen (z: 1+)
          size: 1.2 + Math.random() * 2.5,
          alpha: 0,
          maxAlpha,
          life: 0,
          maxLife,
          color: baseColor,
          blur: 0.5 + Math.random() * 2.5,
        });
      }
    };

    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Continuous rhythmic spritz bursts simulating fine pressure spray
      tick++;
      if (tick % 2 === 0) {
        spawnParticles(4);
      }
      if (tick % 45 === 0) {
        // Periodic pressure pulse
        spawnParticles(18);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        // Life cycle opacity fade-in then fade-out
        const progress = p.life / p.maxLife;
        if (progress < 0.15) {
          p.alpha = (progress / 0.15) * p.maxAlpha;
        } else {
          p.alpha = (1 - (progress - 0.15) / 0.85) * p.maxAlpha;
        }

        // Particle dynamics
        p.x += p.vx * (1 + p.z * 0.4);
        p.y += p.vy * (1 + p.z * 0.4);
        p.z += p.vz * 0.015;

        // Air resistance
        p.vx *= 0.985;
        p.vy *= 0.985;

        // Disperse and grow as it comes closer to the lens/screen
        const currentSize = p.size * (1 + p.z * 3.2);

        if (p.life >= p.maxLife || p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        // Draw glowing particle
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, currentSize), 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha.toFixed(3)})`;
        ctx.shadowColor = 'rgba(255, 210, 130, 0.8)';
        ctx.shadowBlur = p.blur * (1 + p.z * 2.5);
        ctx.fill();
        ctx.restore();
      }

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [active, angle, origin.x, origin.y, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none z-20 ${className}`}
    />
  );
};
