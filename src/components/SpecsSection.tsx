import React from 'react';
import { SensorialReveal } from './SensorialReveal';

export const SpecsSection: React.FC = () => {
  const specs = [
    {
      num: '01 / DIMENSIONS',
      title: '6.5cm slim profile',
      desc: 'Engineered at exactly 6.5cm tall and 1.4cm diameter to sit flush against your phone camera bump with zero added pocket bulk.',
    },
    {
      num: '02 / DOCKING',
      title: 'flat-edge magnetic dock',
      desc: 'Flat-sided on one edge with an embedded neodymium magnetic disc at the base for instant, secure alignment with your case.',
    },
    {
      num: '03 / MATERIAL',
      title: 'translucent amber glass',
      desc: 'Translucent amber and honey-toned glass barrel revealing the warm liquid within, topped with a brushed warm bronze metal cap.',
    },
    {
      num: '04 / SUSTAINABILITY',
      title: 'infinitely refillable',
      desc: 'Keep the case for life. Switch scent flacons whenever your mood shifts or order 8ml recyclable refill pods in skin, sunset, or salt.',
    },
  ];

  return (
    <section 
      id="specs"
      className="w-full py-20 md:py-32 px-6 md:px-12 bg-[#FAF7F2] border-b border-[#ECE5DB]"
    >
      <div className="max-w-6xl mx-auto">
        <SensorialReveal delay={0} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#736C63] block mb-3">
            THE CRAFT
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#262422] font-editorial lowercase tracking-[-0.02em] mb-4">
            considered down to the millimeter.
          </h2>
          <p className="text-sm md:text-base text-[#5E5851] leading-relaxed">
            designed using the exact same tactile object language as our pocket blush and lip cases.
          </p>
        </SensorialReveal>

        {/* 4 Architectural Points with blur-to-focus reveals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {specs.map((item, idx) => (
            <SensorialReveal 
              key={item.num}
              delay={0.12 + idx * 0.08}
            >
              <div className="p-6 rounded-2xl bg-[#F6F3EF] border border-[#E5DFD5] transition-colors duration-300 hover:border-[#C4BCB1] h-full">
                <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#736C63] block mb-3">
                  {item.num}
                </span>
                <h4 className="text-lg font-medium text-[#262422] font-editorial lowercase mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-[#5E5851] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </SensorialReveal>
          ))}
        </div>

        {/* Clean Standard Pill Highlights */}
        <SensorialReveal delay={0.36} className="mt-14 pt-8 border-t border-[#E5DFD5] flex flex-wrap items-center justify-center gap-6 md:gap-12 text-[11px] tracking-[0.18em] uppercase font-medium text-[#736C63]">
          <span>• VEGAN & CRUELTY-FREE</span>
          <span>• PHTHALATE-FREE</span>
          <span>• TSA CARRY-ON APPROVED</span>
          <span>• DERMATOLOGIST TESTED</span>
        </SensorialReveal>
      </div>
    </section>
  );
};
