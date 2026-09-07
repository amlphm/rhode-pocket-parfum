import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface KineticTextProps {
  text: string;
  delay?: number;
  charDelay?: number;
  className?: string;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  delay = 0,
  charDelay = 0.025, // ~25-30ms per character
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  // Split into characters, preserving whitespace
  const characters = Array.from(text);

  return (
    <span ref={ref} className={`inline-block ${className}`} aria-label={text}>
      {characters.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          initial={{
            opacity: 0,
            y: 2,
            filter: 'blur(3px)',
          }}
          animate={
            isInView
              ? {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                }
              : {
                  opacity: 0,
                  y: 2,
                  filter: 'blur(3px)',
                }
          }
          transition={{
            duration: 0.28,
            delay: delay + index * charDelay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block transform-gpu"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
};
