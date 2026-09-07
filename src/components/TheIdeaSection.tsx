import React from 'react';
import { SensorialReveal } from './SensorialReveal';
import honeyBottleImg from '../assets/images/rhode_honeycomb_amber_stick_1787266578697.jpg';

interface TheIdeaSectionProps {
  onBuildSetClick?: () => void;
}

export const TheIdeaSection: React.FC<TheIdeaSectionProps> = ({ onBuildSetClick }) => {
  return (
    <section 
      id="the-idea"
      className="w-full py-20 md:py-32 px-6 md:px-12 bg-[#FAF7F2] border-b border-[#ECE5DB]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <SensorialReveal delay={0} className="text-center md:text-left mb-12 md:mb-16">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#736C63]">
            THE IDEA
          </span>
        </SensorialReveal>

        {/* 2-Column Clean Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Honeycomb & Amber Glass Bottle Reference Photograph */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <SensorialReveal delay={0.1}>
              <div 
                onClick={onBuildSetClick}
                className="rounded-2xl overflow-hidden bg-[#24170D] border border-[#E0D8CC] shadow-xl relative group aspect-[4/5] cursor-pointer"
              >
                <img
                  src={honeyBottleImg}
                  alt="rhode pocket parfum amber glass bottle nestled in glistening honeycomb with honey drip"
                  className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />

                {/* Rhode Poetic Sensory Lowercase Caption */}
                <div className="absolute bottom-5 left-6 pointer-events-none z-20 select-none">
                  <p className="text-xs sm:text-sm font-normal text-[#F6F3EF]/95 tracking-[-0.01em] lowercase bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-xs">
                    infused with warm honey nectar.
                  </p>
                </div>
              </div>
            </SensorialReveal>
          </div>

          {/* Right Column: Quiet, Minimalist Rhode Campaign Copy & Pill CTA */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center text-left">
            <SensorialReveal delay={0.08}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#262422] leading-[1.18] tracking-[-0.02em] font-editorial lowercase mb-8">
                why should your signature scent stay on your vanity?
              </h2>
            </SensorialReveal>

            <div className="space-y-6 text-[#5E5851] text-base md:text-lg leading-relaxed max-w-xl">
              <SensorialReveal delay={0.16}>
                <p>
                  we carry our phones everywhere — into meetings, late dinners, flights, and spontaneous nights out. fragrance belongs where life happens.
                </p>
              </SensorialReveal>
              
              <SensorialReveal delay={0.24}>
                <p>
                  pocket parfum is an ultra-slim magnetic case sleeve that holds an 8ml concentrated fine fragrance stick flush against the back of your phone. no bulky bottles in your bag, no spills, no second thoughts.
                </p>
              </SensorialReveal>

              <SensorialReveal delay={0.32}>
                <p className="text-[#262422] font-medium pt-1">
                  just slide, tap onto pulse points, and snap back into place.
                </p>
              </SensorialReveal>
            </div>

            {/* Pill-Shaped CTA matching site buttons */}
            <SensorialReveal delay={0.36} className="pt-6">
              <div>
                <button
                  onClick={onBuildSetClick}
                  className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#262422] text-[#F6F3EF] hover:bg-[#3D3A37] text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-200 cursor-pointer shadow-xs"
                >
                  build your set
                </button>
              </div>
            </SensorialReveal>

            {/* 3 Core Minimalist Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 mt-10 border-t border-[#E5DFD5]">
              {[
                {
                  number: '01 / FORM',
                  title: 'Flush magnetic dock',
                  desc: 'Sits flat in your pocket with zero added bulk.',
                },
                {
                  number: '02 / FORMULA',
                  title: 'Concentrated parfum',
                  desc: 'Intimate skin-warmth payoff that lasts 8+ hours.',
                },
                {
                  number: '03 / FUTURE',
                  title: 'Endlessly refillable',
                  desc: 'Recyclable aluminum stick pods swap in seconds.',
                },
              ].map((pillar, idx) => (
                <SensorialReveal 
                  key={pillar.number}
                  delay={0.4 + idx * 0.08}
                >
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#736C63] block mb-1">
                      {pillar.number}
                    </span>
                    <p className="text-sm font-medium text-[#262422]">
                      {pillar.title}
                    </p>
                    <p className="text-xs text-[#736C63] mt-1 leading-normal">
                      {pillar.desc}
                    </p>
                  </div>
                </SensorialReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

