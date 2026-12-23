import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer 
      id="site-footer"
      className="w-full bg-[#ECE6DC] border-t border-[#DFD7CC] pt-16 md:pt-24 pb-12 px-6 md:px-12 text-[#262422]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#DFD7CC]">
          
          {/* Left Column: Brand & Concept Note */}
          <div className="lg:col-span-6 space-y-6">
            <span 
              className="text-3xl font-medium tracking-tight text-[#262422] block"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              rhode
            </span>
            <p className="text-sm text-[#5E5851] max-w-md leading-relaxed">
              this is a concept shop designed by Amelie Pham. it is not affiliated with, sponsored by or endorsed by rhode, and nothing here is for sale.
            </p>
          </div>

          {/* Right Column: Links */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#736C63] block">
                SHOP
              </span>
              <ul className="space-y-2 text-[#5E5851]">
                <li><a href="#customizer" className="hover:text-[#262422] transition-colors">pocket parfum case</a></li>
                <li><a href="#scents" className="hover:text-[#262422] transition-colors">skin stick</a></li>
                <li><a href="#scents" className="hover:text-[#262422] transition-colors">sunset stick</a></li>
                <li><a href="#scents" className="hover:text-[#262422] transition-colors">salt stick</a></li>
                <li><a href="#scents" className="hover:text-[#262422] transition-colors">refill pods</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#736C63] block">
                ABOUT
              </span>
              <ul className="space-y-2 text-[#5E5851]">
                <li><a href="#the-idea" className="hover:text-[#262422] transition-colors">the idea</a></li>
                <li><a href="#specs" className="hover:text-[#262422] transition-colors">clean standards</a></li>
                <li><a href="#specs" className="hover:text-[#262422] transition-colors">sustainability</a></li>
                <li><a href="#" className="hover:text-[#262422] transition-colors">rhode futures</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#736C63] block">
                CARE
              </span>
              <ul className="space-y-2 text-[#5E5851]">
                <li><a href="#" className="hover:text-[#262422] transition-colors">contact us</a></li>
                <li><a href="#" className="hover:text-[#262422] transition-colors">pre-order faq</a></li>
                <li><a href="#" className="hover:text-[#262422] transition-colors">shipping & returns</a></li>
                <li><a href="#" className="hover:text-[#262422] transition-colors">device compatibility</a></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.15em] uppercase text-[#736C63]">
          <span>© 2026 Amelie Pham. unofficial concept.</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[#262422] transition-colors">privacy policy</a>
            <a href="#" className="hover:text-[#262422] transition-colors">terms of service</a>
            <a href="#" className="hover:text-[#262422] transition-colors">accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
