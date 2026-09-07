import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  blur: number;
  opacity: number;
  duration: number;
  delay: number;
  color: string;
}

interface FragranceSprayMistProps {
  /** Origin percentage of nozzle in the container (0-100) */
  origin: { x: number; y: number };
  /** Main spray direction angle in degrees (e.g., -60 for up-right, -120 for up-left) */
  sprayAngle?: number;
  /** Cone spread in degrees */
  coneAngle?: number;
  /** Optional tint for particles */
  tintColor?: string;
  /** Hover trigger radius in px around nozzle */
  hoverRadius?: number;
  /** Container element ref to monitor hover distance */
  containerRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
  autoWelcomeDelay?: number;
}

export const FragranceSprayMist: React.FC<FragranceSprayMistProps> = ({
  origin,
  sprayAngle = -70,
  coneAngle = 42,
  tintColor = 'rgba(235, 242, 255, 0.85)',
  hoverRadius = 90,
  containerRef,
  className = '',
  autoWelcomeDelay = 400,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [particles, setParticles] = useState<Particle[]>([]);
  const [burstKey, setBurstKey] = useState(0);
  const hasFiredWelcomeRef = useRef(false);
  const lastTriggerTimeRef = useRef(0);
  const nozzleRef = useRef<HTMLDivElement>(null);
  const isInsideHoverZoneRef = useRef(false);

  // Generates 9-13 fine mist droplet particles in a soft cone
  const triggerBurst = useCallback(() => {
    if (shouldReduceMotion) return;

    const count = Math.floor(Math.random() * 5) + 9; // 9 to 13 particles
    const newParticles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      // Calculate angle within cone spread
      const halfCone = coneAngle / 2;
      const angleOffset = (Math.random() * coneAngle) - halfCone;
      const rad = ((sprayAngle + angleOffset) * Math.PI) / 180;

      // Distance drift: 50px to 125px
      const distance = 45 + Math.random() * 80;
      const targetX = Math.cos(rad) * distance;
      const targetY = Math.sin(rad) * distance;

      // Micro variation in droplet size: 2px to 4.5px
      const size = 2 + Math.random() * 2.5;
      const blur = 1 + Math.random() * 1.8;
      const duration = 1.1 + Math.random() * 0.4; // 1.1s to 1.5s
      const delay = Math.random() * 0.12;

      // Faint subtle tint blending near-white with faint color
      const isWarm = Math.random() > 0.6;
      const particleColor = isWarm
        ? 'rgba(255, 250, 245, 0.9)'
        : tintColor;

      newParticles.push({
        id: Date.now() + i + Math.random(),
        x: 0,
        y: 0,
        targetX,
        targetY,
        size,
        blur,
        opacity: 0.75 + Math.random() * 0.25,
        duration,
        delay,
        color: particleColor,
      });
    }

    setParticles(newParticles);
    setBurstKey((prev) => prev + 1);

    // Clean up particles after duration
    setTimeout(() => {
      setParticles([]);
    }, 1600);
  }, [coneAngle, shouldReduceMotion, sprayAngle, tintColor]);

  // Attempt trigger with 2s cooldown
  const tryTriggerBurst = useCallback(() => {
    const now = Date.now();
    if (now - lastTriggerTimeRef.current < 2000) {
      return; // Under cooldown
    }
    lastTriggerTimeRef.current = now;
    triggerBurst();
  }, [triggerBurst]);

  // TRIGGER 1: Fire once when scrolled into view (welcome moment)
  useEffect(() => {
    if (shouldReduceMotion || hasFiredWelcomeRef.current) return;

    const targetEl = containerRef?.current || nozzleRef.current;
    if (!targetEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasFiredWelcomeRef.current) {
          hasFiredWelcomeRef.current = true;
          setTimeout(() => {
            lastTriggerTimeRef.current = Date.now();
            triggerBurst();
          }, autoWelcomeDelay);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [autoWelcomeDelay, containerRef, shouldReduceMotion, triggerBurst]);

  // TRIGGER 2: Cursor hover detection in hover zone (~80-100px radius) with 2s cooldown
  useEffect(() => {
    if (shouldReduceMotion) return;
    const targetEl = containerRef?.current;
    if (!targetEl) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = targetEl.getBoundingClientRect();
      // Calculate nozzle coordinate in client px
      const nozzlePxX = rect.left + (rect.width * origin.x) / 100;
      const nozzlePxY = rect.top + (rect.height * origin.y) / 100;

      const dist = Math.hypot(e.clientX - nozzlePxX, e.clientY - nozzlePxY);

      if (dist <= hoverRadius) {
        if (!isInsideHoverZoneRef.current) {
          isInsideHoverZoneRef.current = true;
          tryTriggerBurst();
        }
      } else {
        isInsideHoverZoneRef.current = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [containerRef, hoverRadius, origin.x, origin.y, shouldReduceMotion, tryTriggerBurst]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      ref={nozzleRef}
      className={`absolute pointer-events-none z-30 ${className}`}
      style={{
        left: `${origin.x}%`,
        top: `${origin.y}%`,
      }}
    >
      {/* Interactive invisible hit-area zone around nozzle */}
      <div
        onMouseEnter={() => {
          tryTriggerBurst();
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer pointer-events-auto opacity-0"
        style={{
          width: `${hoverRadius * 2}px`,
          height: `${hoverRadius * 2}px`,
        }}
        title="Hover to release fine mist"
        aria-label="Fragrance flacon nozzle"
      />

      {/* Origin Soft Micro Plume (soft initial nozzle glow) */}
      <AnimatePresence>
        {particles.length > 0 && (
          <motion.div
            key={`plume-${burstKey}`}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 0.6, 0], scale: [0.3, 1.4, 2] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full pointer-events-none blur-[3px]"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(220,235,255,0.4) 50%, transparent 70%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Mist Particles */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={`${burstKey}-${p.id}`}
            initial={{
              x: 0,
              y: 0,
              opacity: p.opacity,
              scale: 0.4,
            }}
            animate={{
              x: p.targetX,
              y: p.targetY,
              opacity: [p.opacity, p.opacity * 0.85, 0],
              scale: [0.4, 1.1, 1.6],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.16, 0.8, 0.4, 1],
            }}
            className="absolute rounded-full pointer-events-none transform-gpu will-change-transform"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              filter: `blur(${p.blur}px)`,
              boxShadow: `0 0 4px ${p.color}`,
              top: `-${p.size / 2}px`,
              left: `-${p.size / 2}px`,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
