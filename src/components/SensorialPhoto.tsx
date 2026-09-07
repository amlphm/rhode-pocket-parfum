import React, { useRef, useState, useEffect } from 'react';
import { motion, useSpring, useReducedMotion } from 'motion/react';
import { ScentCursorMist } from './ScentCursorMist';
import { FragranceSprayMist } from './FragranceSprayMist';

interface SensorialPhotoProps {
  src: string;
  alt: string;
  className?: string;
  scentId?: 'skin' | 'sunset' | 'salt';
  badgeText?: string;
  pulsePointGlow?: boolean;
  editorialOverlay?: React.ReactNode;
  sprayOrigin?: { x: number; y: number };
  sprayAngle?: number;
  sprayTintColor?: string;
}

export const SensorialPhoto: React.FC<SensorialPhotoProps> = ({
  src,
  alt,
  className = '',
  scentId = 'skin',
  badgeText,
  pulsePointGlow = false,
  editorialOverlay,
  sprayOrigin,
  sprayAngle = -65,
  sprayTintColor = 'rgba(230, 242, 255, 0.85)',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking for soft condensation fog wiping
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 150, y: 150 });
  const clearRadiusSpring = useSpring(0, { damping: 24, stiffness: 80 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (isHovered) {
      clearRadiusSpring.set(240);
    } else {
      clearRadiusSpring.set(0);
    }
  }, [isHovered, clearRadiusSpring, shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
    }
    setIsHovered(true);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden group select-none ${className}`}
    >
      {/* 
        Single Static Elegant Editorial Photograph:
        Clean, crisp presentation without forced camera panning loops
      */}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className="w-full h-auto object-cover transform-gpu select-none"
      />

      {/* 
        CONDENSATION REVEAL ON HOVER:
        Soft subtle dewy mist layer that clears outward from the cursor point
      */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute inset-0 pointer-events-none transition-opacity duration-700 backdrop-blur-[2px] bg-white/[0.04]"
          style={{
            WebkitMaskImage: `radial-gradient(circle 220px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, transparent ${isHovered ? '65%' : '0%'}, black 100%)`,
            maskImage: `radial-gradient(circle 220px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, transparent ${isHovered ? '65%' : '0%'}, black 100%)`,
            transition: 'mask-image 0.6s cubic-bezier(0.16, 1, 0.3, 1), -webkit-mask-image 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      )}

      {/* Pulse-Point Breathing Glow */}
      {pulsePointGlow && !shouldReduceMotion && (
        <div 
          className="absolute top-[44%] left-[48%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full pointer-events-none animate-pulse-breathe"
          style={{
            background: 'radial-gradient(circle, rgba(200, 220, 245, 0.35) 0%, rgba(225, 210, 240, 0.15) 45%, transparent 70%)',
            filter: 'blur(16px)',
          }}
          title="Pulse point warmth"
        />
      )}

      {/* 
        INTERACTIVE FINE FRAGRANCE SPRAY EFFECT:
        Layered mist spray positioned precisely at flacon tip
      */}
      {sprayOrigin && (
        <FragranceSprayMist
          origin={sprayOrigin}
          sprayAngle={sprayAngle}
          coneAngle={38}
          tintColor={sprayTintColor}
          hoverRadius={95}
          containerRef={containerRef}
          autoWelcomeDelay={500}
        />
      )}

      {/* Scent-Linked Cursor Mist Trail */}
      <ScentCursorMist scentId={scentId} containerRef={containerRef} />

      {/* Editorial Magazine Typography Overlay */}
      {editorialOverlay}

      {/* Minimalist Editorial Floating Badge */}
      {badgeText && !editorialOverlay && (
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#F6F3EF]/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#E5DFD5] text-left z-10 transition-transform duration-300 group-hover:translate-y-[-2px]">
          <p className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#262422]">
            {badgeText}
          </p>
        </div>
      )}
    </div>
  );
};
