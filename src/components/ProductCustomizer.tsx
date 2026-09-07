import React, { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { 
  SCENTS, 
  CASE_COLORWAYS, 
  PHONE_OPTIONS, 
  Scent, 
  CaseColorway, 
  PhoneOption 
} from '../data/fragranceData';
import { Check, MoveRight, Layers, ShieldCheck } from 'lucide-react';
import { SensorialReveal } from './SensorialReveal';
import { ScentCursorMist } from './ScentCursorMist';
import { IridescentCapSheen } from './IridescentCapSheen';

interface ProductCustomizerProps {
  onAddToCart: (customSet: {
    scent: Scent;
    caseColor: CaseColorway;
    phoneModel: PhoneOption;
  }) => void;
}

export const ProductCustomizer: React.FC<ProductCustomizerProps> = ({ onAddToCart }) => {
  const shouldReduceMotion = useReducedMotion();
  const visualizerContainerRef = useRef<HTMLDivElement>(null);
  const [selectedScent, setSelectedScent] = useState<Scent>(SCENTS[0]);
  const [selectedCaseColor, setSelectedCaseColor] = useState<CaseColorway>(CASE_COLORWAYS[0]);
  const [selectedPhone, setSelectedPhone] = useState<PhoneOption>(PHONE_OPTIONS[0]);
  const [isStickDocked, setIsStickDocked] = useState<boolean>(true);
  const [isAddedAnimation, setIsAddedAnimation] = useState<boolean>(false);

  // Hero micro-interaction: On first page visit, slide out the stick smoothly once
  useEffect(() => {
    if (shouldReduceMotion) return;

    const hasRevealed = sessionStorage.getItem('rhode_pocket_revealed');
    if (!hasRevealed) {
      const timer = setTimeout(() => {
        setIsStickDocked(false);
        sessionStorage.setItem('rhode_pocket_revealed', 'true');
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [shouldReduceMotion]);

  const handleAddToCart = () => {
    setIsAddedAnimation(true);
    onAddToCart({
      scent: selectedScent,
      caseColor: selectedCaseColor,
      phoneModel: selectedPhone,
    });
    setTimeout(() => setIsAddedAnimation(false), 1200);
  };

  return (
    <section 
      id="customizer"
      className="w-full py-20 md:py-32 px-6 md:px-12 bg-[#FAF7F2] border-b border-[#ECE5DB]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header with Blur-to-Focus reveal */}
        <SensorialReveal delay={0} className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#736C63] block mb-3">
            STUDIO PREVIEW
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#262422] font-editorial lowercase tracking-[-0.02em] mb-4">
            build your pocket parfum.
          </h2>
          <p className="text-sm md:text-base text-[#5E5851] leading-relaxed">
            select your phone model, silicone case shade, and signature fragrance stick.
          </p>
        </SensorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left / Top: Interactive Live 2.5D Phone & Stick Visualizer */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <SensorialReveal delay={0.1} className="w-full max-w-md">
              <div 
                ref={visualizerContainerRef}
                className="relative w-full aspect-[3/4] bg-[#EFE9DF] rounded-3xl p-6 sm:p-8 flex items-center justify-center border border-[#E2DBD0] shadow-sm overflow-hidden select-none group"
              >
                {/* Scent-linked cursor mist trail confined to product container */}
                <ScentCursorMist 
                  scentId={selectedScent.id} 
                  containerRef={visualizerContainerRef} 
                />
                
                {/* Subtle background ambient glow matching selected scent and case */}
                <div 
                  className="absolute inset-0 opacity-40 blur-3xl transition-colors duration-700 pointer-events-none"
                  style={{ backgroundColor: selectedCaseColor.hex }}
                />

                {/* iPhone 3D Representation */}
                <div 
                  className="relative w-[230px] sm:w-[260px] h-[460px] sm:h-[500px] rounded-[44px] p-2.5 transition-colors duration-500 shadow-xl flex flex-col"
                  style={{
                    backgroundColor: selectedCaseColor.hex,
                    boxShadow: `0 24px 48px -12px rgba(38,36,34,0.18), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(0,0,0,0.15)`
                  }}
                >
                  {/* Camera Bump Housing */}
                  <div className="w-[100px] h-[100px] rounded-[26px] bg-black/10 backdrop-blur-xs p-2.5 grid grid-cols-2 gap-2 mb-4 border border-black/5 shadow-inner">
                    <div className="w-8 h-8 rounded-full bg-[#1A1918] border-2 border-[#33312E] shadow-md flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#0D0D0D] border border-[#444]" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#1A1918] border-2 border-[#33312E] shadow-md flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#0D0D0D] border border-[#444]" />
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#1A1918] border-2 border-[#33312E] shadow-md flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#0D0D0D] border border-[#444]" />
                    </div>
                    <div className="w-3 h-3 rounded-full bg-[#FAF7F2]/80 self-center justify-self-center shadow-xs" />
                  </div>

                  {/* Flush Magnetic Dock Cavity */}
                  <div className="flex-1 w-full relative flex items-center justify-center">
                    
                    {/* Flush Dock Recess on Phone */}
                    <div 
                      className="w-[68px] h-[260px] rounded-full border border-black/10 bg-black/5 flex flex-col items-center justify-between py-4 transition-all duration-300 shadow-inner"
                    >
                      <span className="text-[8px] tracking-[0.2em] uppercase text-[#262422]/30 rotate-90 my-auto select-none font-medium">
                        rhode dock
                      </span>
                    </div>

                    {/* The Fragrance Stick with Soft Luxury Ease */}
                    <motion.div
                      id="interactive-fragrance-stick"
                      onClick={() => setIsStickDocked(!isStickDocked)}
                      animate={
                        isStickDocked 
                          ? { x: 0, y: 0, rotate: 0, scale: 1 } 
                          : { x: 62, y: -24, rotate: 6, scale: 1.04 }
                      }
                      transition={{
                        duration: 0.95,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={shouldReduceMotion ? {} : { scale: isStickDocked ? 1.015 : 1.055 }}
                      className="absolute cursor-pointer flex flex-col items-center select-none z-10"
                      style={{
                        width: '64px',
                        height: '254px',
                        filter: isStickDocked 
                          ? 'drop-shadow(0 10px 15px rgba(0,0,0,0.15))' 
                          : 'drop-shadow(0 20px 25px rgba(0,0,0,0.25))',
                      }}
                      title="Click to slide out or dock"
                    >
                      {/* Master Product Spec v2: Brushed Warm Bronze Metal Cap (30% height) */}
                      <div 
                        className="w-full h-[76px] rounded-t-full bg-gradient-to-r from-[#7D5C3E] via-[#A8825D] to-[#6E4F32] border border-white/30 shadow-md flex flex-col items-center justify-center relative overflow-hidden"
                      >
                        {/* Metallic subtle highlight */}
                        <div className="absolute top-0 bottom-0 left-1.5 w-1 bg-white/35 blur-[1px] pointer-events-none" />
                      </div>

                      {/* Master Product Spec v2: Translucent Amber/Honey Glass Barrel (Lower 70%) */}
                      <div 
                        className="w-full flex-1 rounded-b-full flex flex-col items-center justify-end pb-7 border-x border-b border-[#593C1D]/30 shadow-lg bg-gradient-to-r from-[#B87333]/85 via-[#D49B55]/75 to-[#9A5C23]/85 backdrop-blur-[2px] relative overflow-hidden"
                      >
                        {/* Glass refraction & liquid highlight */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#704214]/30 via-transparent to-white/20 pointer-events-none" />
                        <div className="absolute top-0 bottom-0 left-2 w-1.5 bg-white/35 blur-[1px] pointer-events-none" />
                        <div className="absolute top-0 bottom-0 right-2 w-1 bg-white/20 blur-[1px] pointer-events-none" />

                        {/* Circular Magnetic Disc Indicator at Base */}
                        <div className="absolute bottom-2 w-4 h-1.5 rounded-full bg-[#3D2612] border border-[#D49B55]/40" />

                        {/* Wordmark: lowercase "rhode," thin geometric sans-serif in dark espresso ink, lower third, ~40% width */}
                        <span 
                          className="text-[10px] font-normal tracking-tight text-[#2B1707] select-none z-10 opacity-95"
                          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                        >
                          rhode
                        </span>
                      </div>

                      {/* Pulse-Point Breathing Glow near the tip */}
                      {!shouldReduceMotion && (
                        <div 
                          className="absolute -top-3 w-8 h-8 rounded-full pointer-events-none animate-pulse-breathe"
                          style={{
                            background: `radial-gradient(circle, ${selectedScent.accentColor || selectedScent.color} 0%, transparent 70%)`,
                            filter: 'blur(8px)',
                          }}
                        />
                      )}

                      {/* Subtle Dock Status Pin */}
                      <div 
                        className={`absolute -top-3 px-2 py-0.5 rounded-full text-[8px] tracking-[0.15em] uppercase font-medium transition-all duration-300 ${
                          isStickDocked 
                            ? 'bg-[#262422] text-[#F6F3EF] opacity-0' 
                            : 'bg-[#262422] text-[#F6F3EF] opacity-100 shadow-md'
                        }`}
                      >
                        {isStickDocked ? 'DOCKED' : 'SLID OUT'}
                      </div>
                    </motion.div>
                  </div>

                  {/* Case Bottom Subtle Rhode Engraving */}
                  <div className="w-full text-center py-2">
                    <span className="text-[9px] tracking-[0.25em] uppercase font-medium text-[#262422]/40">
                      rhode
                    </span>
                  </div>
                </div>

                {/* Interaction Hint Button */}
                <motion.button
                  id="toggle-dock-button"
                  onClick={() => setIsStickDocked(!isStickDocked)}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -1 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-4 bg-[#F6F3EF]/90 hover:bg-[#F6F3EF] border border-[#DCD5C9] text-[#262422] text-[10px] tracking-[0.18em] uppercase font-medium px-4 py-2 rounded-full transition-colors duration-200 shadow-xs cursor-pointer flex items-center space-x-2 z-10"
                >
                  <span>{isStickDocked ? 'CLICK TO SLIDE OUT STICK' : 'CLICK TO DOCK FLACON'}</span>
                  <MoveRight size={12} className={`transition-transform duration-300 ${isStickDocked ? '' : 'rotate-180'}`} />
                </motion.button>
              </div>
            </SensorialReveal>

            {/* Quick Spec Highlights */}
            <div className="flex items-center space-x-6 mt-6 text-[11px] tracking-[0.15em] uppercase font-medium text-[#736C63]">
              <span className="flex items-center gap-1.5">
                <Layers size={13} />
                FLUSH SILICONE DOCK
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} />
                MAGSAFE COMPATIBLE
              </span>
            </div>
          </div>

          {/* Right / Bottom: Studio Selector Controls with Generous Spacing */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-10 sm:space-y-12">
            
            {/* Step 1: Scent Selection */}
            <SensorialReveal delay={0.12}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#736C63]">
                    1. SELECT SCENT
                  </span>
                  <span className="text-xs text-[#262422] font-medium lowercase font-editorial italic">
                    {selectedScent.tagline}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3.5">
                  {SCENTS.map((scent) => {
                    const isSelected = selectedScent.id === scent.id;
                    return (
                      <motion.button
                        key={scent.id}
                        id={`scent-option-${scent.id}`}
                        onClick={() => setSelectedScent(scent)}
                        whileHover={shouldReduceMotion ? {} : { scale: 1.015, y: -1 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className={`p-4 rounded-2xl border text-left transition-colors duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                          isSelected
                            ? 'border-[#262422] bg-[#ECE6DC] shadow-xs'
                            : 'border-[#E0D8CC] bg-[#F6F3EF] hover:border-[#B5ADA1]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[#262422] lowercase font-editorial">
                            {scent.name}
                          </span>
                          <div 
                            className="w-3.5 h-3.5 rounded-full border border-black/10 shadow-inner"
                            style={{ backgroundColor: scent.color }}
                          />
                        </div>
                        <span className="text-[10px] text-[#736C63] uppercase tracking-[0.1em] line-clamp-1">
                          {scent.family.split('/')[0]}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Scent Note Detail Banner */}
                <div className="mt-4 p-4 rounded-xl bg-[#ECE6DC]/70 border border-[#E3DBD0] flex items-center justify-between text-xs text-[#5E5851] relative overflow-hidden">
                  <div className="flex items-center gap-2 z-10">
                    <span className="font-medium text-[#262422] capitalize">
                      {selectedScent.name}:
                    </span>
                    <span className="text-[11px]">
                      {selectedScent.signatureNote}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-[#736C63] z-10 hidden sm:inline">
                    22% EXTRAIT
                  </span>
                </div>
              </div>
            </SensorialReveal>

            {/* Step 2: Case Colorway Selection */}
            <SensorialReveal delay={0.2}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#736C63]">
                    2. SELECT CASE COLOR
                  </span>
                  <span className="text-xs text-[#262422] font-medium lowercase">
                    {selectedCaseColor.name}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {CASE_COLORWAYS.map((colorway) => {
                    const isSelected = selectedCaseColor.id === colorway.id;
                    return (
                      <motion.button
                        key={colorway.id}
                        id={`case-color-${colorway.id}`}
                        onClick={() => setSelectedCaseColor(colorway)}
                        whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -1 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className={`group flex items-center space-x-2.5 px-4 py-2.5 rounded-full border transition-colors duration-300 cursor-pointer ${
                          isSelected 
                            ? 'border-[#262422] bg-[#262422] text-[#F6F3EF]' 
                            : 'border-[#DDD7CE] bg-[#F6F3EF] text-[#262422] hover:border-[#999]'
                        }`}
                      >
                        <span 
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-inner"
                          style={{ backgroundColor: colorway.hex }}
                        />
                        <span className="text-[11px] tracking-[0.15em] uppercase font-medium">
                          {colorway.name}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </SensorialReveal>

            {/* Step 3: iPhone Model Selection */}
            <SensorialReveal delay={0.28}>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#736C63]">
                    3. SELECT IPHONE MODEL
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {PHONE_OPTIONS.map((phone) => {
                    const isSelected = selectedPhone.id === phone.id;
                    return (
                      <motion.button
                        key={phone.id}
                        id={`phone-model-${phone.id}`}
                        onClick={() => setSelectedPhone(phone)}
                        whileHover={shouldReduceMotion ? {} : { scale: 1.015 }}
                        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className={`py-3 px-3.5 rounded-xl border text-center text-[11px] tracking-[0.1em] font-medium transition-colors duration-300 cursor-pointer ${
                          isSelected
                            ? 'border-[#262422] bg-[#262422] text-[#F6F3EF]'
                            : 'border-[#E0D8CC] bg-[#F6F3EF] text-[#262422] hover:border-[#999]'
                        }`}
                      >
                        {phone.name}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </SensorialReveal>

            {/* Price & Add to Bag CTA with Generous Margins */}
            <SensorialReveal delay={0.34} className="pt-2">
              <div className="p-7 rounded-3xl bg-[#ECE6DC] border border-[#E0D8CC]">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#736C63] block mb-1">
                      POCKET PARFUM SET
                    </span>
                    <p className="text-sm font-medium text-[#262422]">
                      Includes case + {selectedScent.name} parfum stick (8ml)
                    </p>
                  </div>
                  <span className="text-xl font-medium text-[#262422]">
                    $58
                  </span>
                </div>

                <motion.button
                  id="customizer-add-to-bag-button"
                  onClick={handleAddToCart}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.01, y: -1 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full py-4 rounded-full text-[11px] tracking-[0.25em] uppercase font-medium transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-2 ${
                    isAddedAnimation 
                      ? 'bg-[#4B5E43] text-white' 
                      : 'bg-[#262422] text-[#F6F3EF] hover:bg-[#3E3A35]'
                  }`}
                >
                  {isAddedAnimation ? (
                    <>
                      <Check size={16} />
                      <span>ADDED TO BAG</span>
                    </>
                  ) : (
                    <span>PRE-ORDER SET — $58</span>
                  )}
                </motion.button>

                <p className="text-[10px] text-center text-[#736C63] tracking-[0.1em] uppercase mt-3.5">
                  SHIPS NEXT MONTH • FREE PRE-ORDER RETURNS
                </p>
              </div>
            </SensorialReveal>

          </div>
        </div>
      </div>
    </section>
  );
};
