import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import honeyBottleImg from '../assets/images/rhode_honeycomb_amber_bottle_1787265259834.jpg';

interface HoneyDripLoopProps {
  className?: string;
  onImageClick?: () => void;
}

interface Drop {
  id: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  length: number;
  progress: number;
  targetType: 'honeycomb' | 'bottle';
  bottleSlideProgress: number; // 0 to 1 as it glides down the glass
  state: 'forming' | 'falling' | 'sliding' | 'settling';
  tailTrail: { x: number; y: number; r: number; alpha: number }[];
  alpha: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const HoneyDripLoop: React.FC<HoneyDripLoopProps> = ({
  className = '',
  onImageClick,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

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

    // Stream coordinates (relative percentages from source photo)
    // Primary honey string origin: top left (~29.5% x), tip around (30.8% x, 53.5% y)
    // Bottle cap: (53% x, 16% y), bottle shoulder: (54% x, 28% y), bottle bottom: (56% x, 84% y)
    // Honeycomb bed: y 68% to 88%

    const drops: Drop[] = [];
    const ripples: Ripple[] = [];
    let dropCounter = 0;
    let cycleTime = 0;
    const LOOP_DURATION_FRAMES = 420; // ~7 seconds at 60fps

    // Draw realistic honey drop with golden refraction, specular highlight, and warm amber shadow
    const drawHoneyDrop = (
      x: number,
      y: number,
      radius: number,
      length: number,
      alpha: number,
      isTeardrop: boolean = true
    ) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      // Golden honey gradient with warm specular center
      const grad = ctx.createRadialGradient(
        x - radius * 0.35,
        y - length * 0.25,
        radius * 0.1,
        x,
        y,
        radius * 1.6
      );
      grad.addColorStop(0, '#FFE89E'); // Highlight
      grad.addColorStop(0.25, '#F5B335'); // Pure golden honey
      grad.addColorStop(0.7, '#D48218'); // Amber core
      grad.addColorStop(1, '#8A4505'); // Deep amber edge refraction

      ctx.beginPath();
      if (isTeardrop && length > radius) {
        // Organic viscous teardrop path
        const topY = y - length;
        const cpTopY = y - length * 0.45;
        ctx.moveTo(x, topY);
        ctx.bezierCurveTo(
          x - radius * 0.4,
          cpTopY,
          x - radius,
          y - radius * 0.2,
          x - radius,
          y
        );
        ctx.arc(x, y, radius, Math.PI, 0, true);
        ctx.bezierCurveTo(
          x + radius,
          y - radius * 0.2,
          x + radius * 0.4,
          cpTopY,
          x,
          topY
        );
      } else {
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      }
      ctx.closePath();

      // Ambient drop shadow for realistic depth on background/glass
      ctx.shadowColor = 'rgba(74, 35, 6, 0.45)';
      ctx.shadowBlur = radius * 0.8;
      ctx.shadowOffsetY = radius * 0.3;
      ctx.fillStyle = grad;
      ctx.fill();

      // Sharp glassy specular gleam on upper-left curve
      ctx.shadowColor = 'transparent';
      ctx.beginPath();
      ctx.ellipse(
        x - radius * 0.35,
        y - radius * 0.25,
        radius * 0.35,
        radius * 0.2,
        -Math.PI / 4,
        0,
        Math.PI * 2
      );
      ctx.fillStyle = 'rgba(255, 255, 245, 0.85)';
      ctx.fill();

      ctx.restore();
    };

    // Draw sliding honey trail on glass
    const drawGlassSlideTrail = (
      startX: number,
      startY: number,
      currX: number,
      currY: number,
      radius: number
    ) => {
      ctx.save();
      const grad = ctx.createLinearGradient(startX, startY, currX, currY);
      grad.addColorStop(0, 'rgba(212, 130, 24, 0.05)');
      grad.addColorStop(0.7, 'rgba(245, 179, 53, 0.35)');
      grad.addColorStop(1, 'rgba(255, 232, 158, 0.7)');

      ctx.beginPath();
      ctx.moveTo(startX - radius * 0.3, startY);
      ctx.quadraticCurveTo(
        (startX + currX) / 2,
        (startY + currY) / 2,
        currX - radius * 0.6,
        currY
      );
      ctx.lineTo(currX + radius * 0.6, currY);
      ctx.quadraticCurveTo(
        (startX + currX) / 2 + radius * 0.3,
        (startY + currY) / 2,
        startX + radius * 0.3,
        startY
      );
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Specular highlight line along the slide streak
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(
        (startX + currX) / 2,
        (startY + currY) / 2,
        currX,
        currY
      );
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    };

    let lastSpawnTick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      cycleTime++;

      const streamBaseX = width * 0.308;
      const streamTipY = height * 0.535;

      // 1. Viscous breathing & elongation of the main hanging honey stream
      const streamBreath = Math.sin((cycleTime / 60) * Math.PI) * 2.5;
      const currentTipY = streamTipY + streamBreath;

      // Draw subtle glistening along the main top honey stream
      ctx.save();
      const streamGleamGrad = ctx.createLinearGradient(
        streamBaseX - 4,
        0,
        streamBaseX + 4,
        currentTipY
      );
      streamGleamGrad.addColorStop(0, 'rgba(255, 240, 180, 0.15)');
      streamGleamGrad.addColorStop(0.6, 'rgba(255, 245, 210, 0.3)');
      streamGleamGrad.addColorStop(1, 'rgba(255, 230, 160, 0.45)');

      ctx.beginPath();
      ctx.moveTo(width * 0.28, 0);
      ctx.quadraticCurveTo(
        streamBaseX - 2,
        currentTipY * 0.6,
        streamBaseX,
        currentTipY
      );
      ctx.quadraticCurveTo(
        streamBaseX + 2,
        currentTipY * 0.6,
        width * 0.32,
        0
      );
      ctx.fillStyle = streamGleamGrad;
      ctx.fill();
      ctx.restore();

      // 2. Spawn steady slow honey drops (every ~105 frames / ~1.75s)
      if (cycleTime - lastSpawnTick >= 105) {
        lastSpawnTick = cycleTime;
        dropCounter++;
        const isEveryFourth = dropCounter % 4 === 0;

        drops.push({
          id: Math.random(),
          startX: streamBaseX,
          startY: currentTipY,
          x: streamBaseX,
          y: currentTipY,
          vx: isEveryFourth ? 0.38 : (Math.random() - 0.5) * 0.05,
          vy: 0.15,
          radius: 5.5 + Math.random() * 1.5,
          length: 12,
          progress: 0,
          targetType: isEveryFourth ? 'bottle' : 'honeycomb',
          bottleSlideProgress: 0,
          state: 'forming',
          tailTrail: [],
          alpha: 1,
        });
      }

      // 3. Process & animate active honey drops
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];

        if (d.state === 'forming') {
          d.progress += 0.022;
          d.length = 8 + d.progress * 18;
          d.y = currentTipY + d.progress * 8;
          d.x = streamBaseX;

          drawHoneyDrop(d.x, d.y, d.radius, d.length, 0.95, true);

          if (d.progress >= 1) {
            d.state = 'falling';
            d.vy = 0.8;
          }
        } else if (d.state === 'falling') {
          // Slow viscous acceleration
          d.vy += 0.065;
          d.y += d.vy;
          d.x += d.vx;

          // Trailing teardrop elongation while falling
          d.length = Math.min(22, 10 + d.vy * 2.8);

          // Record trail
          d.tailTrail.push({ x: d.x, y: d.y, r: d.radius * 0.6, alpha: 0.5 });
          if (d.tailTrail.length > 5) d.tailTrail.shift();

          // Render trail beads
          d.tailTrail.forEach((t, idx) => {
            ctx.save();
            ctx.beginPath();
            ctx.arc(t.x, t.y - 8, t.r * ((idx + 1) / 5), 0, Math.PI * 2);
            ctx.fillStyle = `rgba(245, 179, 53, ${t.alpha * ((idx + 1) / 5)})`;
            ctx.fill();
            ctx.restore();
          });

          drawHoneyDrop(d.x, d.y, d.radius, d.length, 0.95, true);

          // Check landing
          if (d.targetType === 'bottle') {
            // Reaches bottle cap or shoulder area
            const bottleCapX = width * 0.52;
            const bottleShoulderY = height * 0.28;

            if (d.y >= bottleShoulderY && d.x >= bottleCapX - 25) {
              d.state = 'sliding';
              d.startX = d.x;
              d.startY = d.y;
              d.bottleSlideProgress = 0;
            }
          } else {
            // Lands in honeycomb bed below
            const honeycombGroundY = height * 0.78;
            if (d.y >= honeycombGroundY) {
              d.state = 'settling';
              ripples.push({
                x: d.x,
                y: d.y,
                radius: 3,
                maxRadius: 18,
                alpha: 0.75,
              });
            }
          }
        } else if (d.state === 'sliding') {
          // Slowly roll down the translucent amber glass surface
          d.bottleSlideProgress += 0.0065; // Unhurried sensorial roll

          // Follow the contour of the amber glass barrel towards base
          const slideStartY = d.startY;
          const slideEndY = height * 0.82;
          const currentSlideY =
            slideStartY + (slideEndY - slideStartY) * d.bottleSlideProgress;
          const currentSlideX =
            d.startX + Math.sin(d.bottleSlideProgress * Math.PI) * 4;

          // Draw the glossy trail left on the glass
          drawGlassSlideTrail(
            d.startX,
            d.startY,
            currentSlideX,
            currentSlideY,
            d.radius
          );

          // Draw the bead rolling down
          drawHoneyDrop(
            currentSlideX,
            currentSlideY,
            d.radius * 0.85,
            d.radius * 1.1,
            0.92,
            false
          );

          if (d.bottleSlideProgress >= 1) {
            d.state = 'settling';
            ripples.push({
              x: currentSlideX,
              y: slideEndY,
              radius: 4,
              maxRadius: 22,
              alpha: 0.8,
            });
          }
        } else if (d.state === 'settling') {
          d.alpha -= 0.035;
          if (d.alpha <= 0) {
            drops.splice(i, 1);
          }
        }
      }

      // 4. Animate ripples in honeycomb crevices
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const rp = ripples[rIdx];
        rp.radius += 0.35;
        rp.alpha -= 0.015;

        if (rp.alpha <= 0) {
          ripples.splice(rIdx, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.radius * 1.6, rp.radius * 0.6, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 235, 170, ${rp.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(
          rp.x,
          rp.y,
          rp.radius * 0.9,
          rp.radius * 0.35,
          0,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(245, 180, 50, ${rp.alpha * 0.4})`;
        ctx.fill();
        ctx.restore();
      }

      // Loop duration wrapping to ensure flawless continuous seamless looping
      if (cycleTime >= LOOP_DURATION_FRAMES * 10) {
        cycleTime = 0;
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onImageClick}
      className={`relative w-full h-full overflow-hidden select-none cursor-pointer group ${className}`}
    >
      {/* Starting Frame Source Photograph */}
      <img
        src={honeyBottleImg}
        alt="rhode pocket parfum amber glass bottle nestled in glistening honeycomb with a slow honey drip"
        className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-[1.02]"
        referrerPolicy="no-referrer"
      />

      {/* Ambient Warm Golden Glow Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background: 'radial-gradient(circle at 35% 35%, rgba(255, 215, 120, 0.4) 0%, rgba(180, 100, 20, 0.2) 60%, transparent 80%)'
        }}
      />

      {/* HTML5 Seamless Motion Looping Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-20"
      />

      {/* Sensory Live Status Indicator */}
      <div className="absolute top-4 left-4 z-30 pointer-events-none">
        <div className="bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 flex items-center space-x-2 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F5B335] animate-ping" />
          <span className="text-[9px] tracking-[0.2em] uppercase font-medium text-white/95">
            HONEY DRIP LOOP • 7S SEAMLESS
          </span>
        </div>
      </div>
    </div>
  );
};
