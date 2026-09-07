import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring, useReducedMotion } from 'motion/react';

interface IridescentCapSheenProps {
  className?: string;
  intensity?: number;
}

export const IridescentCapSheen: React.FC<IridescentCapSheenProps> = ({
  className = '',
  intensity = 0.55,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const sheenRef = useRef<HTMLDivElement>(null);
  const [angle, setAngle] = useState(105);

  const springConfig = { damping: 30, stiffness: 120 };
  const smoothAngle = useSpring(105, springConfig);
  const smoothX = useSpring(50, springConfig);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate angle and position relative to window or viewport
      const { innerWidth, innerHeight } = window;
      const mouseXRatio = e.clientX / innerWidth;
      const mouseYRatio = e.clientY / innerHeight;

      // Range from 70deg to 155deg
      const targetAngle = 75 + mouseXRatio * 70;
      const targetX = 20 + mouseXRatio * 60;

      smoothAngle.set(targetAngle);
      smoothX.set(targetX);
    };

    // Mobile / tablet device orientation support or gentle ambient drift
    let animationFrameId: number;
    let time = 0;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        const tiltX = Math.max(-45, Math.min(45, e.gamma));
        const targetAngle = 105 + (tiltX / 45) * 40;
        smoothAngle.set(targetAngle);
        smoothX.set(50 + (tiltX / 45) * 35);
      }
    };

    if (window.DeviceOrientationEvent && typeof (window as unknown as { ontouchstart?: unknown }).ontouchstart !== 'undefined') {
      window.addEventListener('deviceorientation', handleOrientation);
    } else {
      window.addEventListener('mousemove', handleMouseMove);
    }

    // Subtle gentle ambient oscillation when mouse is still
    const ambientDrift = () => {
      time += 0.02;
      // Gentle micro oscillation (+/- 3 deg)
      animationFrameId = requestAnimationFrame(ambientDrift);
    };
    ambientDrift();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
      cancelAnimationFrame(animationFrameId);
    };
  }, [smoothAngle, smoothX, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <div
        className={`absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay ${className}`}
        style={{
          background: 'linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.6) 48%, rgba(210,235,255,0.4) 52%, transparent 75%)',
        }}
      />
    );
  }

  return (
    <motion.div
      ref={sheenRef}
      className={`absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden mix-blend-color-dodge ${className}`}
      style={{
        opacity: intensity,
      }}
    >
      {/* Pearlescent Holographic Spectrum Sheen that shifts with angle */}
      <motion.div
        className="w-[240%] h-[240%] -top-[70%] -left-[70%] absolute pointer-events-none"
        style={{
          rotate: smoothAngle,
          background: `linear-gradient(90deg, 
            transparent 15%, 
            rgba(180, 220, 255, 0.25) 32%, 
            rgba(228, 195, 255, 0.45) 45%, 
            rgba(255, 250, 230, 0.6) 50%, 
            rgba(255, 205, 220, 0.45) 55%, 
            rgba(175, 240, 230, 0.3) 68%, 
            transparent 85%
          )`,
          filter: 'blur(3px)',
        }}
      />

      {/* Crisp direct metallic light ray */}
      <motion.div
        className="w-[180%] h-[180%] -top-[40%] -left-[40%] absolute pointer-events-none"
        style={{
          rotate: smoothAngle,
          background: 'linear-gradient(90deg, transparent 44%, rgba(255, 255, 255, 0.8) 50%, transparent 56%)',
          filter: 'blur(1px)',
        }}
      />
    </motion.div>
  );
};
