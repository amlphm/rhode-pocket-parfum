import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setIsSubscribed(false);
    }, 4000);
  };

  return (
    <footer 
      id="site-footer"
      className="w-full bg-[#ECE6DC] border-t border-[#DFD7CC] pt-16 md:pt-24 pb-12 px-6 md:px-12 text-[#262422]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Newsletter Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#DFD7CC]">
          
          {/* Left Column: Brand & Newsletter */}
          <div className="lg:col-span-6 space-y-6">
            <span 
              className="text-3xl font-medium tracking-tight text-[#262422] block"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              rhode
            </span>
            <p className="text-sm text-[#5E5851] max-w-md leading-relaxed">
              be the first to know about pocket parfum drop dates, limited batch restocks, and future formula releases.
            </p>

            <form onSubmit={handleSubscribe} className="max-w-md space-y-3">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter your email"
                  required
                  className="flex-1 bg-[#FAF7F2] border border-[#D5CEC4] rounded-full px-5 py-3 text-xs text-[#262422] placeholder:text-[#999] focus:outline-none focus:border-[#262422]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#262422] text-[#F6F3EF] hover:bg-[#3E3A35] text-[10px] tracking-[0.2em] uppercase font-medium transition-colors cursor-pointer shrink-0"
                >
                  {isSubscribed ? <Check size={14} /> : 'JOIN'}
                </button>
              </div>
              {isSubscribed && (
                <p className="text-xs text-[#4B5E43] font-medium pl-2">
                  you are on the early access list.
                </p>
              )}
            </form>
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
          <span>© 2026 rhode. all rights reserved.</span>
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
