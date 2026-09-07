import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion, PanInfo } from 'motion/react';
import { SCENTS, Scent } from '../data/fragranceData';
import { SensorialReveal } from './SensorialReveal';
import { KineticText } from './KineticText';
import { ChevronLeft, ChevronRight, Sparkles, MoveHorizontal } from 'lucide-react';

interface ScentTrioSectionProps {
  onSelectScentForCase: (scent: Scent) => void;
  onAddRefillOnly: (scent: Scent) => void;
}

interface MoodStory {
  id: 'skin' | 'sunset' | 'salt';
  pillLabel: string;
  pillColor: string;
  stageGradient: string;
  glowColor: string;
  flaconTint: string;
  accentNote: string;
}

const MOOD_STORIES: Record<string, MoodStory> = {
  skin: {
    id: 'skin',
    pillLabel: 'oat',
    pillColor: '#D8D1C7',
    stageGradient: 'radial-gradient(circle at 50% 45%, rgba(216, 209, 199, 0.7) 0%, rgba(236, 230, 220, 0.4) 50%, rgba(246, 243, 239, 0) 80%)',
    glowColor: 'rgba(150, 142, 131, 0.25)',
    flaconTint: 'rgba(216, 209, 199, 0.3)',
    accentNote: 'second-skin warmth',
  },
  sunset: {
    id: 'sunset',
    pillLabel: 'amber',
    pillColor: '#8F4736',
    stageGradient: 'radial-gradient(circle at 50% 45%, rgba(184, 101, 82, 0.45) 0%, rgba(212, 130, 24, 0.25) 50%, rgba(246, 243, 239, 0) 80%)',
    glowColor: 'rgba(184, 71, 54, 0.3)',
    flaconTint: 'rgba(212, 130, 24, 0.35)',
    accentNote: 'solar neroli & resin',
  },
  salt: {
    id: 'salt',
    pillLabel: 'slate',
    pillColor: '#B8C4D9',
    stageGradient: 'radial-gradient(circle at 50% 45%, rgba(184, 196, 217, 0.6) 0%, rgba(200, 215, 230, 0.3) 50%, rgba(246, 243, 239, 0) 80%)',
    glowColor: 'rgba(122, 143, 168, 0.28)',
    flaconTint: 'rgba(184, 196, 217, 0.3)',
    accentNote: 'mineral sea salt',
  },
};

export const ScentTrioSection: React.FC<ScentTrioSectionProps> = ({
  onSelectScentForCase,
  onAddRefillOnly,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeMoodIndex, setActiveMoodIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isSpritzing, setIsSpritzing] = useState<boolean>(false);
  const [shimmerPillId, setShimmerPillId] = useState<string | null>(null);

  // Micro-interaction: Cursor follow tint on the stage
  const stageRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const [isHoveringStage, setIsHoveringStage] = useState<boolean>(false);

  const activeScent = SCENTS[activeMoodIndex];
  const activeMoodStory = MOOD_STORIES[activeScent.id];

  const handleSelectMood = (index: number) => {
    if (index === activeMoodIndex) return;
    setDirection(index > activeMoodIndex ? 1 : -1);
    setActiveMoodIndex(index);
    setShimmerPillId(SCENTS[index].id);
    setTimeout(() => setShimmerPillId(null), 600);
  };

  const handleNextMood = () => {
    setDirection(1);
    setActiveMoodIndex((prev) => (prev + 1) % SCENTS.length);
  };

  const handlePrevMood = () => {
    setDirection(-1);
    setActiveMoodIndex((prev) => (prev - 1 + SCENTS.length) % SCENTS.length);
  };

  // Drag physics swipe handler
  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (shouldReduceMotion) return;
    const swipeThreshold = 35;
    const velocityThreshold = 250;

    if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      handleNextMood();
    } else if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      handlePrevMood();
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const triggerSpritz = () => {
    setIsSpritzing(true);
    setTimeout(() => setIsSpritzing(false), 900);
  };

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNextMood();
      } else if (e.key === 'ArrowLeft') {
        handlePrevMood();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Animation variants for smooth deck transitions
  const deckVariants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? 40 : -40,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.94,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 380, damping: 28 },
        opacity: { duration: 0.28, ease: 'easeOut' as const },
        scale: { duration: 0.32, ease: [0.16, 1, 0.3, 1] as const },
      },
    },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? -40 : 40,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.94,
      transition: {
        x: { type: 'spring' as const, stiffness: 380, damping: 28 },
        opacity: { duration: 0.2, ease: 'easeIn' as const },
        scale: { duration: 0.2 },
      },
    }),
  };

  const textVariants = {
    enter: { opacity: 0, y: shouldReduceMotion ? 0 : 8 },
    center: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const } 
    },
    exit: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : -8,
      transition: { duration: 0.18, ease: 'easeIn' as const } 
    },
  };

  return (
    <section 
      id="scents"
      className="w-full py-16 md:py-24 px-6 md:px-12 bg-[#F6F3EF] border-b border-[#ECE5DB] select-none"
    >
      <div className="max-w-5xl mx-auto">
        {/* Compact Section Header */}
        <SensorialReveal delay={0} className="text-center max-w-xl mx-auto mb-10 md:mb-12">
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#736C63] block mb-2">
            THE FRAGRANCES
          </span>
          <h2 className="text-3xl sm:text-4xl font-normal text-[#262422] font-editorial lowercase tracking-[-0.02em] mb-2.5">
            three moods. one back pocket.
          </h2>
          <p className="text-xs sm:text-sm text-[#5E5851] leading-relaxed">
            formulated at 22% concentrated extrait for long-lasting intimate warmth without being overpowering.
          </p>
        </SensorialReveal>

        {/* 
          CONSOLIDATED MOOD-SWITCHER WIDGET:
          Single compact viewport component with 2-panel tactile deck layout
        */}
        <SensorialReveal delay={0.1}>
          <div 
            id="mood-switcher-widget"
            className="w-full rounded-3xl bg-[#FAF7F2] border border-[#E5DFD5] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[480px] lg:h-[500px]"
          >
            {/* 
              LEFT / TOP PANEL:
              The Tactile Interactive "Stage" with gesture dragging, cursor-follow aura, & flacon
            */}
            <div 
              ref={stageRef}
              onMouseEnter={() => setIsHoveringStage(true)}
              onMouseLeave={() => setIsHoveringStage(false)}
              onMouseMove={handleStageMouseMove}
              className="lg:col-span-5 relative bg-[#EFE9DF] p-6 sm:p-8 flex flex-col items-center justify-between border-b lg:border-b-0 lg:border-r border-[#E5DFD5] overflow-hidden group touch-none"
            >
              {/* Dynamic Mood Background Gradient Transition */}
              <div 
                className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: activeMoodStory.stageGradient,
                  opacity: 0.9,
                }}
              />

              {/* Cursor-Follow Micro-Glow Tint on Stage Hover */}
              {!shouldReduceMotion && isHoveringStage && (
                <motion.div
                  className="absolute w-44 h-44 rounded-full pointer-events-none blur-2xl"
                  animate={{
                    x: mousePos.x * 260 - 88,
                    y: mousePos.y * 260 - 88,
                    opacity: [0.3, 0.55, 0.3],
                  }}
                  transition={{
                    x: { type: 'spring', damping: 20, stiffness: 200 },
                    y: { type: 'spring', damping: 20, stiffness: 200 },
                    opacity: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
                  }}
                  style={{
                    backgroundColor: activeScent.accentColor || activeScent.color,
                  }}
                />
              )}

              {/* Top Stage Badges & Mood Indicator */}
              <div className="w-full flex items-center justify-between z-10">
                <div className="flex items-center space-x-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  <span 
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: activeMoodStory.pillColor }}
                  />
                  <span className="text-[9px] tracking-[0.2em] uppercase font-medium text-white/95">
                    MOOD 0{activeMoodIndex + 1} • {activeMoodStory.pillLabel}
                  </span>
                </div>

                <div className="flex items-center space-x-1.5">
                  {SCENTS.map((sc, sIdx) => (
                    <button
                      key={sc.id}
                      onClick={() => handleSelectMood(sIdx)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        sIdx === activeMoodIndex 
                          ? 'w-6 bg-[#262422]' 
                          : 'bg-[#262422]/25 hover:bg-[#262422]/50'
                      }`}
                      aria-label={`Switch to mood ${sc.name}`}
                    />
                  ))}
                </div>
              </div>

              {/* 
                Center Interactive Flacon Deck with Motion Drag & Spring Physics
              */}
              <div className="relative w-full flex-1 flex items-center justify-center my-2 cursor-grab active:cursor-grabbing">
                <AnimatePresence custom={direction} mode="wait">
                  <motion.div
                    key={activeScent.id}
                    custom={direction}
                    variants={deckVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={shouldReduceMotion ? 0 : 0.28}
                    onDragEnd={handleDragEnd}
                    onClick={triggerSpritz}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -3 }}
                    className="relative flex flex-col items-center select-none"
                    style={{
                      width: '58px',
                      height: '240px',
                      filter: 'drop-shadow(0 16px 22px rgba(38,36,34,0.22))',
                    }}
                    title="Drag left/right to flip moods, or click to spritz"
                  >
                    {/* Top Bronze Brushed Metal Cap */}
                    <div className="w-full h-[72px] rounded-t-full bg-gradient-to-r from-[#7D5C3E] via-[#A8825D] to-[#6E4F32] border border-white/30 shadow-md flex flex-col items-center justify-center relative overflow-hidden">
                      <div className="absolute top-0 bottom-0 left-1.5 w-1 bg-white/35 blur-[1px] pointer-events-none" />
                      
                      {/* Spritz Glow Ripple when clicked */}
                      {isSpritzing && (
                        <motion.div 
                          initial={{ scale: 0.2, opacity: 1 }}
                          animate={{ scale: 2.2, opacity: 0 }}
                          transition={{ duration: 0.6, ease: 'easeOut' }}
                          className="absolute -top-3 w-10 h-10 rounded-full border border-white bg-white/40 pointer-events-none"
                        />
                      )}
                    </div>

                    {/* Translucent Amber Glass Barrel with Mood-Shifted Liquid Refraction */}
                    <div 
                      className="w-full flex-1 rounded-b-full flex flex-col items-center justify-end pb-6 border-x border-b border-[#593C1D]/30 shadow-lg bg-gradient-to-r from-[#B87333]/85 via-[#D49B55]/75 to-[#9A5C23]/85 backdrop-blur-[2px] relative overflow-hidden transition-colors duration-500"
                    >
                      {/* Liquid Mood Aura Tint Overlay */}
                      <div 
                        className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: `linear-gradient(to bottom, transparent 20%, ${activeMoodStory.flaconTint} 80%)`,
                          mixBlendMode: 'color-dodge',
                        }}
                      />

                      {/* Glass Specular Highlights */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#704214]/30 via-transparent to-white/20 pointer-events-none" />
                      <div className="absolute top-0 bottom-0 left-2 w-1.5 bg-white/35 blur-[1px] pointer-events-none" />
                      <div className="absolute top-0 bottom-0 right-2 w-1 bg-white/20 blur-[1px] pointer-events-none" />

                      {/* Circular Magnetic Disc */}
                      <div className="absolute bottom-2 w-3.5 h-1.5 rounded-full bg-[#3D2612] border border-[#D49B55]/40" />

                      {/* Lowercase Rhode Wordmark */}
                      <span 
                        className="text-[10px] font-normal tracking-tight text-[#2B1707] select-none z-10 opacity-95"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        rhode
                      </span>
                    </div>

                    {/* Ambient Scent Aura Ring behind Flacon */}
                    <motion.div 
                      animate={{
                        scale: isSpritzing ? [1, 1.35, 1.1] : [0.96, 1.05, 0.96],
                        opacity: isSpritzing ? [0.6, 0.9, 0.5] : [0.35, 0.6, 0.35],
                      }}
                      transition={{
                        duration: isSpritzing ? 0.6 : 3.6,
                        repeat: isSpritzing ? 0 : Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute -inset-4 rounded-full blur-xl -z-10 pointer-events-none"
                      style={{ backgroundColor: activeMoodStory.glowColor }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Stage Bottom Controls / Tactile Gesture Guide */}
              <div className="w-full flex items-center justify-between z-10">
                <button
                  onClick={handlePrevMood}
                  className="p-2 rounded-full bg-[#FAF7F2]/80 hover:bg-[#FAF7F2] border border-[#DED7CB] text-[#262422] transition-colors shadow-2xs cursor-pointer"
                  aria-label="Previous mood"
                >
                  <ChevronLeft size={14} />
                </button>

                <div className="flex items-center space-x-1.5 text-[9px] tracking-[0.18em] uppercase font-medium text-[#736C63]">
                  <MoveHorizontal size={11} className="text-[#262422]" />
                  <span>SWIPE OR DRAG STAGE</span>
                </div>

                <button
                  onClick={handleNextMood}
                  className="p-2 rounded-full bg-[#FAF7F2]/80 hover:bg-[#FAF7F2] border border-[#DED7CB] text-[#262422] transition-colors shadow-2xs cursor-pointer"
                  aria-label="Next mood"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* 
              RIGHT / BOTTOM PANEL:
              Mood Selector Tabs + Scent Details + Kinetic Pyramid + CTA
            */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FAF7F2]">
              
              {/* Top: 3 Compact Mood-Selector Tabs */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#736C63]">
                    PICK YOUR MOOD
                  </span>
                  <span className="text-[11px] text-[#736C63] font-editorial italic lowercase">
                    {activeMoodStory.accentNote}
                  </span>
                </div>

                {/* 3 Interactive Mood Pills */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
                  {SCENTS.map((scent, sIdx) => {
                    const isSelected = activeMoodIndex === sIdx;
                    const moodStory = MOOD_STORIES[scent.id];
                    const isShimmering = shimmerPillId === scent.id;

                    return (
                      <motion.button
                        key={scent.id}
                        id={`mood-pill-${scent.id}`}
                        onClick={() => handleSelectMood(sIdx)}
                        whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -1 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className={`group relative px-3 py-2.5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col sm:flex-row items-center sm:justify-between text-left overflow-hidden ${
                          isSelected
                            ? 'border-[#262422] bg-[#262422] text-[#F6F3EF] shadow-xs'
                            : 'border-[#E0D8CC] bg-[#F6F3EF] text-[#262422] hover:border-[#B5ADA1]'
                        }`}
                      >
                        {/* Shimmer pulse effect on selection */}
                        {isShimmering && !shouldReduceMotion && (
                          <motion.div 
                            initial={{ x: '-100%' }}
                            animate={{ x: '200%' }}
                            transition={{ duration: 0.6, ease: 'easeInOut' }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none"
                          />
                        )}

                        <div className="flex items-center space-x-2">
                          <span 
                            className={`w-3 h-3 rounded-full border shadow-inner transition-transform duration-200 ${
                              isSelected ? 'scale-110 border-white/30' : 'border-black/15'
                            }`}
                            style={{ backgroundColor: moodStory.pillColor }}
                          />
                          <span className="text-xs sm:text-sm font-medium lowercase font-editorial capitalize">
                            {moodStory.pillLabel}
                          </span>
                        </div>

                        <span 
                          className={`text-[9px] uppercase tracking-[0.1em] font-medium hidden sm:inline ${
                            isSelected ? 'text-[#F6F3EF]/70' : 'text-[#736C63]'
                          }`}
                        >
                          {scent.name}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Scent Info & Olfactory Pyramid with Crossfade Transition */}
                <div className="relative min-h-[175px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScent.id}
                      variants={textVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                    >
                      {/* Family & Title */}
                      <div className="flex items-baseline justify-between mb-1.5">
                        <h3 className="text-2xl sm:text-3xl font-normal text-[#262422] font-editorial lowercase tracking-[-0.02em]">
                          {activeScent.name}
                        </h3>
                        <span className="text-[10px] tracking-[0.18em] uppercase font-medium text-[#736C63]">
                          {activeScent.family}
                        </span>
                      </div>

                      {/* Tagline */}
                      <p className="text-xs italic text-[#736C63] font-editorial mb-3">
                        "{activeScent.tagline}"
                      </p>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-[#5E5851] leading-relaxed mb-4 line-clamp-2">
                        {activeScent.description}
                      </p>

                      {/* Compact 3-Tier Olfactory Notes Grid */}
                      <div className="p-3 rounded-xl bg-[#ECE6DC]/75 border border-[#E0D8CC] grid grid-cols-3 gap-2 text-xs mb-2">
                        <div>
                          <span className="text-[9px] tracking-[0.15em] uppercase font-medium text-[#736C63] block mb-0.5">
                            TOP
                          </span>
                          <span className="text-[11px] text-[#262422] font-normal leading-tight line-clamp-1">
                            <KineticText text={activeScent.notes.top} delay={0.05} charDelay={0.015} />
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] tracking-[0.15em] uppercase font-medium text-[#736C63] block mb-0.5">
                            HEART
                          </span>
                          <span className="text-[11px] text-[#262422] font-normal leading-tight line-clamp-1">
                            <KineticText text={activeScent.notes.heart} delay={0.12} charDelay={0.015} />
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] tracking-[0.15em] uppercase font-medium text-[#736C63] block mb-0.5">
                            BASE
                          </span>
                          <span className="text-[11px] text-[#262422] font-normal leading-tight line-clamp-1">
                            <KineticText text={activeScent.notes.base} delay={0.18} charDelay={0.015} />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Action Buttons: Pre-order with Case & Refill Only */}
              <div className="pt-4 border-t border-[#ECE5DB] flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
                <motion.button
                  id={`mood-preorder-case-${activeScent.id}`}
                  onClick={() => onSelectScentForCase(activeScent)}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.015, y: -1 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.985 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full sm:flex-1 py-3 px-4 rounded-full bg-[#262422] text-[#F6F3EF] hover:bg-[#3E3A35] text-[10px] tracking-[0.2em] uppercase font-medium transition-colors cursor-pointer text-center"
                >
                  PRE-ORDER WITH CASE — $58
                </motion.button>

                <motion.button
                  id={`mood-refill-only-${activeScent.id}`}
                  onClick={() => onAddRefillOnly(activeScent)}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.015, y: -1 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.985 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full sm:w-auto py-3 px-5 rounded-full border border-[#262422]/20 hover:border-[#262422] text-[#262422] hover:bg-[#262422]/5 text-[10px] tracking-[0.2em] uppercase font-medium transition-colors cursor-pointer text-center whitespace-nowrap"
                >
                  REFILL ONLY — $32
                </motion.button>
              </div>

            </div>
          </div>
        </SensorialReveal>
      </div>
    </section>
  );
};
