import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SensorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  id?: string;
  margin?: string;
}

export const SensorialReveal: React.FC<SensorialRevealProps> = ({
  children,
  delay = 0,
  duration = 0.6,
  className = '',
  id,
  margin = '-50px',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      initial={{ 
        opacity: 0, 
        y: 12, 
        filter: 'blur(5px)' 
      }}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        filter: 'blur(0px)' 
      }}
      viewport={{ once: true, margin }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Quiet luxury ease
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
