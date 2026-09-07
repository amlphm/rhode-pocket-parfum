import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, Sparkles, Image as ImageIcon, Rotate3d, Sparkle } from 'lucide-react';
import { SensorialReveal } from './SensorialReveal';
import { ScentCursorMist } from './ScentCursorMist';
import { FragranceSprayMist } from './FragranceSprayMist';
import amberGlassRefImg from '../assets/images/rhode_amber_glass_stick_ref_1787251487226.jpg';
import heroMochaDockedImg from '../assets/images/hero_mocha_docked_1787251089155.jpg';

interface HeroSectionProps {
  onPreOrderClick: () => void;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onPreOrderClick,
  onExploreClick,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const visualizerRef = useRef<HTMLDivElement>(null);
  const [heroViewMode, setHeroViewMode] = useState<'reference' | 'interactive' | 'docked'>('reference');

  // Scroll scrubbing linked directly to the hero section scroll offset
  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth scroll-driven kinematics for the fragrance stick (docked -> undocked progression)
  const stickY = useTransform(
    scrollYProgress,
    [0, 0.25, 0.6, 0.95],
    shouldReduceMotion ? [0, 0, 0, 0] : [0, -36, -78, -108]
  );
  
  const stickX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.6, 0.95],
    shouldReduceMotion ? [0, 0, 0, 0] : [0, 48, 86, 110]
  );

  const stickRotate = useTransform(
    scrollYProgress,
    [0, 0.25, 0.6, 0.95],
    shouldReduceMotion ? [0, 0, 0, 0] : [0, 3.5, 7.5, 9]
  );

  const stickScale = useTransform(
    scrollYProgress,
    [0, 0.4, 0.85],
    shouldReduceMotion ? [1, 1, 1] : [1, 1.035, 1.07]
  );

  const capGleamOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    shouldReduceMotion ? [0.4, 0.4, 0.4, 0.4] : [0.15, 0.65, 0.85, 0.3]
  );

  const capGleamX = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-30, 45]
  );

  return (
    <section 
      id="hero-section"
      ref={heroSectionRef}
      className="relative w-full overflow-hidden pt-8 md:pt-16 pb-20 md:pb-32 border-b border-[#ECE5DB]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        
        {/* Welcome Title with Blur-to-Focus reveal */}
        <SensorialReveal delay={0}>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal text-[#262422] tracking-[-0.035em] max-w-4xl leading-[0.98] mb-3 sm:mb-4 font-editorial">
            Hi, Honey
          </h1>
        </SensorialReveal>

        {/* Introducing Sub-heading with Blur-to-Focus reveal */}
        <SensorialReveal delay={0.08}>
          <span className="text-[11px] sm:text-[13px] md:text-[14px] font-medium tracking-[0.25em] uppercase text-[#736C63] mb-6 inline-block">
            introducing rhode pocket parfum
          </span>
        </SensorialReveal>

        {/* Minimalist Subtitle */}
        <SensorialReveal delay={0.16}>
          <p className="text-base sm:text-lg text-[#5E5851] max-w-xl font-normal leading-relaxed mb-8 sm:mb-10 mx-auto">
            a 6.5cm slim magnetic travel stick engineered for your phone. translucent amber glass, warm bronze cap, flush docking, ready whenever you are.
          </p>
        </SensorialReveal>

        {/* Action Buttons */}
        <SensorialReveal delay={0.24}>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-10 sm:mb-12 w-full sm:w-auto">
            <motion.button
              id="hero-preorder-button"
              onClick={onPreOrderClick}
              whileHover={shouldReduceMotion ? {} : { scale: 1.015, y: -1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full sm:w-auto bg-[#262422] text-[#F6F3EF] hover:bg-[#3E3A35] hover:shadow-md transition-colors duration-200 px-8 py-3.5 rounded-full text-[11px] tracking-[0.2em] font-medium uppercase cursor-pointer"
            >
              PRE-ORDER SET — $58
            </motion.button>
            <motion.button
              id="hero-explore-button"
              onClick={onExploreClick}
              whileHover={shouldReduceMotion ? {} : { scale: 1.015, y: -1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full sm:w-auto border border-[#262422]/30 text-[#262422] hover:border-[#262422] hover:bg-[#262422]/5 hover:shadow-xs transition-colors duration-200 px-8 py-3.5 rounded-full text-[11px] tracking-[0.2em] font-medium uppercase cursor-pointer"
            >
              EXPLORE THE 3 SCENTS
            </motion.button>
          </div>
        </SensorialReveal>

        {/* View Mode Toggle Pill: Clean Reference Shot vs Interactive Kinematics vs Studio on Phone */}
        <SensorialReveal delay={0.28}>
          <div className="flex items-center gap-1.5 p-1 mb-8 rounded-full bg-[#EAE4DC] border border-[#DCD5C9] flex-wrap justify-center">
            <button
              onClick={() => setHeroViewMode('reference')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] tracking-[0.18em] uppercase font-medium transition-all duration-200 cursor-pointer ${
                heroViewMode === 'reference'
                  ? 'bg-[#262422] text-[#F6F3EF] shadow-xs'
                  : 'text-[#736C63] hover:text-[#262422]'
              }`}
            >
              <Sparkle size={12} />
              Reference Shot
            </button>
            <button
              onClick={() => setHeroViewMode('interactive')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] tracking-[0.18em] uppercase font-medium transition-all duration-200 cursor-pointer ${
                heroViewMode === 'interactive'
                  ? 'bg-[#262422] text-[#F6F3EF] shadow-xs'
                  : 'text-[#736C63] hover:text-[#262422]'
              }`}
            >
              <Rotate3d size={12} />
              Interactive Dock
            </button>
            <button
              onClick={() => setHeroViewMode('docked')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] tracking-[0.18em] uppercase font-medium transition-all duration-200 cursor-pointer ${
                heroViewMode === 'docked'
                  ? 'bg-[#262422] text-[#F6F3EF] shadow-xs'
                  : 'text-[#736C63] hover:text-[#262422]'
              }`}
            >
              <ImageIcon size={12} />
              Docked on Case
            </button>
          </div>
        </SensorialReveal>

        {/* 
          HERO MAIN STAGE:
          Switchable between Clean Reference Shot, Studio E-commerce Shot & Living Scroll-Scrubbed Assembly
        */}
        {heroViewMode === 'reference' ? (
          <div className="relative w-full max-w-4xl bg-white rounded-3xl p-6 sm:p-10 border border-[#E0D8CC] shadow-sm flex flex-col items-center justify-center overflow-hidden group">
            <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden bg-white flex items-center justify-center">
              <img
                src={amberGlassRefImg}
                alt="rhode pocket parfum travel-size fragrance atomizer stick clean reference product shot in translucent amber glass and bronze metal cap on pure white background"
                className="w-full h-full object-contain select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25">
                <span className="text-[9px] tracking-[0.2em] uppercase font-medium text-white/95">
                  6.5CM • TRANSLUCENT AMBER GLASS • BRONZE CAP
                </span>
              </div>
            </div>
          </div>
        ) : heroViewMode === 'docked' ? (
          <div className="relative w-full max-w-4xl bg-white rounded-3xl p-4 sm:p-8 border border-[#E0D8CC] shadow-sm flex flex-col items-center justify-center overflow-hidden group">
            <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden bg-white flex items-center justify-center">
              <img
                src={heroMochaDockedImg}
                alt="rhode pocket parfum travel stick floating at 3/4 angle magnetically docked to phone case"
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                <span className="text-[9px] tracking-[0.2em] uppercase font-medium text-white/95">
                  6.5CM • MAGNETIC FLUSH DOCK
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div 
            ref={visualizerRef}
            className="relative w-full max-w-4xl bg-[#EDE6DC] rounded-3xl p-6 sm:p-12 md:p-16 border border-[#E0D8CC] shadow-sm flex flex-col items-center justify-center overflow-hidden group select-none"
          >
            {/* Scent-linked cursor mist trail confined to visualizer */}
            <ScentCursorMist scentId="skin" containerRef={visualizerRef} />

            {/* Pulse-Point Warmth Breathing Glow behind the assembly */}
            {!shouldReduceMotion && (
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none animate-pulse-breathe"
                style={{
                  background: 'radial-gradient(circle, rgba(184, 115, 51, 0.22) 0%, rgba(184, 115, 51, 0.06) 50%, transparent 75%)',
                  filter: 'blur(28px)',
                }}
              />
            )}

            {/* Background Ambient Reflection */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/5 pointer-events-none" />

            {/* The Phone + MagSafe Case Frame */}
            <div 
              className="relative w-[240px] sm:w-[270px] h-[480px] sm:h-[530px] rounded-[48px] bg-[#D7D1C7] p-3 shadow-2xl flex flex-col transition-colors duration-500 border border-white/40"
              style={{
                boxShadow: '0 28px 60px -15px rgba(38,36,34,0.22), inset 0 2px 4px rgba(255,255,255,0.6), inset 0 -3px 6px rgba(0,0,0,0.12)'
              }}
            >
              {/* Top Camera Bump */}
              <div className="w-[105px] h-[105px] rounded-[28px] bg-[#C8C1B7]/60 backdrop-blur-xs p-2.5 grid grid-cols-2 gap-2 mb-2 border border-black/5 shadow-inner">
                <div className="w-8 h-8 rounded-full bg-[#1F1E1D] border-2 border-[#383533] shadow-md flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#0D0D0D] border border-[#555]" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#1F1E1D] border-2 border-[#383533] shadow-md flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#0D0D0D] border border-[#555]" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#1F1E1D] border-2 border-[#383533] shadow-md flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#0D0D0D] border border-[#555]" />
                </div>
                <div className="w-3 h-3 rounded-full bg-[#FAF7F2]/90 self-center justify-self-center shadow-xs" />
              </div>

              {/* Middle Recessed Flush Dock Area */}
              <div className="flex-1 w-full relative flex items-center justify-center">
                
                {/* The Recessed Silicone Dock Cavity on Phone Case */}
                <div 
                  className="w-[66px] h-[280px] rounded-full border border-black/15 bg-black/10 flex flex-col items-center justify-between py-4 shadow-inner relative"
                >
                  {/* Internal MagSafe Passthrough Ring outline */}
                  <div className="w-10 h-10 rounded-full border border-white/20 absolute top-1/2 -translate-y-1/2 opacity-40 pointer-events-none" />
                  <span className="text-[8px] tracking-[0.25em] uppercase text-[#262422]/35 rotate-90 my-auto select-none font-medium">
                    rhode dock
                  </span>
                </div>

                {/* 
                  THE HERO SCROLL-SCRUBBED FRAGRANCE STICK (MASTER PRODUCT SPEC v2):
                  - 6.5cm tall, 1.4cm diameter slim cylindrical barrel with flat docking side
                  - Translucent amber/honey-toned glass barrel, warm liquid faintly visible
                  - Brushed matte warm bronze metal cap (30% height), seamless join
                  - Lowercase "rhode" in dark espresso ink on lower third (40% width)
                  - Circular magnetic disc visible at base of flat edge
                  - No other text, numbers, or icons
                */}
                <motion.div
                  id="scroll-scrubbed-fragrance-stick"
                  style={{
                    y: stickY,
                    x: stickX,
                    rotate: stickRotate,
                    scale: stickScale,
                    width: '60px',
                    height: '272px',
                    zIndex: 30,
                    filter: 'drop-shadow(0 18px 24px rgba(38,36,34,0.3))',
                  }}
                  className="absolute flex flex-col items-center select-none"
                >
                  {/* Top 30% Brushed Matte Warm Bronze Metal Cap */}
                  <div 
                    className="w-full h-[82px] rounded-t-full bg-gradient-to-r from-[#7D5C3E] via-[#A8825D] to-[#6E4F32] border border-white/30 shadow-md flex flex-col items-center justify-center relative overflow-hidden"
                  >
                    {/* Metallic fine grain highlight */}
                    <motion.div 
                      style={{
                        x: capGleamX,
                        opacity: capGleamOpacity,
                      }}
                      className="absolute top-0 bottom-0 w-3 bg-white/45 blur-[1.5px] pointer-events-none" 
                    />
                    <div className="absolute top-0 bottom-0 left-1.5 w-1 bg-white/30 blur-[1px] pointer-events-none" />
                  </div>

                  {/* Translucent Amber/Honey Glass Barrel with Warm Liquid Refraction (Lower 70%) */}
                  <div 
                    className="w-full flex-1 rounded-b-full flex flex-col items-center justify-end pb-8 border-x border-b border-[#593C1D]/30 shadow-lg bg-gradient-to-r from-[#B87333]/85 via-[#D49B55]/75 to-[#9A5C23]/85 backdrop-blur-[2px] relative overflow-hidden"
                  >
                    {/* Glass Refraction & Specular Highlights */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#704214]/40 via-transparent to-white/20 pointer-events-none" />
                    <div className="absolute top-0 bottom-0 left-2 w-1.5 bg-white/40 blur-[1px] pointer-events-none" />
                    <div className="absolute top-0 bottom-0 right-2 w-1 bg-white/25 blur-[1px] pointer-events-none" />

                    {/* Circular Magnetic Disc at Base */}
                    <div className="absolute bottom-2 w-4 h-1.5 rounded-full bg-[#3D2612] border border-[#D49B55]/40" />

                    {/* Wordmark: lowercase "rhode," thin geometric sans-serif in dark espresso ink, lower third, ~40% width */}
                    <span 
                      className="text-[11px] font-normal tracking-tight text-[#2B1707] select-none z-10 opacity-95"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      rhode
                    </span>
                  </div>

                  {/* Interactive Fine Mist Spray Burst from Flacon Tip */}
                  <FragranceSprayMist
                    origin={{ x: 50, y: 0 }}
                    sprayAngle={-90}
                    coneAngle={40}
                    tintColor="rgba(245, 240, 235, 0.9)"
                    hoverRadius={85}
                    containerRef={visualizerRef}
                    autoWelcomeDelay={600}
                  />
                </motion.div>

              </div>

              {/* Bottom Subtle Rhode Engraving on Silicone Case */}
              <div className="w-full text-center py-2.5">
                <span className="text-[10px] tracking-[0.25em] uppercase font-medium text-[#262422]/40">
                  rhode
                </span>
              </div>
            </div>

            {/* Clean Scroll Sequence Indicator */}
            <div className="mt-8 flex items-center justify-center z-10">
              <div className="bg-[#F6F3EF]/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-[#DED7CB] flex items-center space-x-2.5 shadow-xs">
                <Sparkles size={13} className="text-[#A8825D]" />
                <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium text-[#262422]">
                  SCROLL TO SCRUB DOCK SEQUENCE
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Minimalist Down Indicator */}
        <div className="mt-12 flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity">
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#736C63] mb-2">
            SCROLL TO DISCOVER
          </span>
          <ArrowDown size={14} className="text-[#736C63] animate-bounce" />
        </div>
      </div>
    </section>
  );
};
