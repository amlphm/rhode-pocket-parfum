import React, { useState, useEffect } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onScrollToSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Subtle Top Announcement Bar */}
      <div 
        id="announcement-bar"
        className="bg-[#262422] text-[#ECE6DC] py-2 px-4 text-center text-[10px] md:text-[11px] tracking-[0.25em] uppercase font-medium"
      >
        <span>POCKET PARFUM — NOW OPEN FOR PRE-ORDER • COMPLIMENTARY US SHIPPING</span>
      </div>

      {/* Main Nav Header */}
      <nav 
        id="main-navigation"
        className={`w-full px-6 md:px-12 py-4 md:py-5 flex items-center justify-between border-b transition-colors duration-300 ${
          isScrolled 
            ? 'bg-[#F6F3EF]/95 backdrop-blur-md border-[#E5DFD5]' 
            : 'bg-[#F6F3EF] border-[#ECE5DB]'
        }`}
      >
        {/* Left Links */}
        <div className="flex items-center space-x-6 md:space-x-8">
          <button
            id="nav-shop-button"
            onClick={() => onScrollToSection('customizer')}
            className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#262422]/80 hover:text-[#262422] transition-colors cursor-pointer"
          >
            SHOP
          </button>
          <button
            id="nav-the-idea-button"
            onClick={() => onScrollToSection('the-idea')}
            className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#262422]/80 hover:text-[#262422] transition-colors cursor-pointer"
          >
            THE IDEA
          </button>
          <button
            id="nav-scents-button"
            onClick={() => onScrollToSection('scents')}
            className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#262422]/80 hover:text-[#262422] transition-colors cursor-pointer hidden sm:inline-block"
          >
            SCENTS
          </button>
        </div>

        {/* Center: Authentic lowercase 'rhode' wordmark */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <a
            href="#"
            className="text-2xl md:text-[28px] font-medium tracking-[-0.04em] text-[#262422] select-none hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            rhode
          </a>
        </div>

        {/* Right: Bag button */}
        <div className="flex items-center space-x-4">
          <button
            id="nav-bag-button"
            onClick={onOpenCart}
            className="group flex items-center space-x-2 py-1.5 px-3 rounded-full border border-[#262422]/20 hover:border-[#262422] hover:bg-[#262422] hover:text-[#F6F3EF] transition-all duration-200 cursor-pointer"
            aria-label="View Shopping Bag"
          >
            <span className="text-[11px] tracking-[0.18em] uppercase font-medium">
              BAG
            </span>
            <span className="text-[11px] font-medium ml-1">
              ({cartCount})
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
};
