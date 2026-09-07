import React, { useState, useEffect } from 'react';
import { motion, useSpring, useReducedMotion } from 'motion/react';

interface ScentCursorMistProps {
  scentId?: 'skin' | 'sunset' | 'salt';
  containerRef: React.RefObject<HTMLElement | null>;
}

const SCENT_MIST_COLORS: Record<'skin' | 'sunset' | 'salt', { glow: string; tint: string }> = {
  skin: {
    glow: 'rgba(224, 189, 183, 0.28)', // Soft dusty rose & orris
    tint: 'rgba(216, 175, 168, 0.18)',
  },
  sunset: {
    glow: 'rgba(235, 168, 98, 0.28)', // Warm solar amber
    tint: 'rgba(219, 137, 72, 0.18)',
  },
  salt: {
    glow: 'rgba(165, 198, 222, 0.30)', // Pale coastal mineral blue
    tint: 'rgba(142, 179, 207, 0.20)',
  },
};

export const ScentCursorMist: React.FC<ScentCursorMistProps> = ({
  scentId = 'skin',
  containerRef,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isActive, setIsActive] = useState(false);

  // Smooth spring physics for organic fluid scent lag
  const springConfig = { damping: 28, stiffness: 90, mass: 0.8 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      cursorX.set(x);
      cursorY.set(y);
      setIsActive(true);
    };

    const handleMouseLeave = () => {
      setIsActive(false);
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [containerRef, cursorX, cursorY, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  const currentColors = SCENT_MIST_COLORS[scentId] || SCENT_MIST_COLORS.skin;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[inherit] z-20">
      <motion.div
        animate={{
          opacity: isActive ? 1 : 0,
          scale: isActive ? [0.95, 1.05, 0.98] : 0.8,
        }}
        transition={{
          opacity: { duration: 0.45, ease: 'easeOut' },
          scale: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${currentColors.glow} 0%, ${currentColors.tint} 45%, transparent 75%)`,
          filter: 'blur(26px)',
          mixBlendMode: 'multiply',
        }}
      />
    </div>
  );
};
