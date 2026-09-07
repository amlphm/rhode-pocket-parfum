import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SCENTS, 
  CASE_COLORWAYS, 
  PHONE_OPTIONS, 
  Scent, 
  CaseColorway, 
  PhoneOption, 
  CartItem 
} from './data/fragranceData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TheIdeaSection } from './components/TheIdeaSection';
import { ProductCustomizer } from './components/ProductCustomizer';
import { ScentTrioSection } from './components/ScentTrioSection';
import { SpecsSection } from './components/SpecsSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Check } from 'lucide-react';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'initial-preorder-set',
      scentId: 'skin',
      scentName: 'skin',
      caseColorName: 'rhode gray',
      caseColorHex: '#D7D1C7',
      phoneModel: 'iPhone 16 Pro',
      price: 58,
      quantity: 1,
      type: 'set',
    },
  ]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddCustomSetToCart = (customSet: {
    scent: Scent;
    caseColor: CaseColorway;
    phoneModel: PhoneOption;
  }) => {
    const newItem: CartItem = {
      id: `custom-set-${Date.now()}`,
      scentId: customSet.scent.id,
      scentName: customSet.scent.name,
      caseColorName: customSet.caseColor.name,
      caseColorHex: customSet.caseColor.hex,
      phoneModel: customSet.phoneModel.name,
      price: customSet.scent.price,
      quantity: 1,
      type: 'set',
    };

    setCartItems((prev) => [newItem, ...prev]);
    showToast(`Added ${customSet.scent.name} Pocket Parfum Set to Bag`);
    setIsCartOpen(true);
  };

  const handleAddRefillOnly = (scent: Scent) => {
    const newItem: CartItem = {
      id: `refill-${scent.id}-${Date.now()}`,
      scentId: scent.id,
      scentName: scent.name,
      caseColorName: '',
      caseColorHex: scent.color,
      phoneModel: '',
      price: scent.refillPrice,
      quantity: 1,
      type: 'refill',
    };

    setCartItems((prev) => [newItem, ...prev]);
    showToast(`Added ${scent.name} Refill Pod (8ml) to Bag`);
    setIsCartOpen(true);
  };

  const handleSelectScentForCase = (scent: Scent) => {
    handleScrollToSection('customizer');
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3EF] text-[#262422] selection:bg-[#E2DDD5] selection:text-[#1F1D1B]">
      {/* Navigation */}
      <Navbar
        cartCount={totalItemCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Single Scrolling Landing Experience */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          onPreOrderClick={() => handleScrollToSection('customizer')}
          onExploreClick={() => handleScrollToSection('scents')}
        />

        {/* The Idea Section */}
        <TheIdeaSection onBuildSetClick={() => handleScrollToSection('customizer')} />

        {/* Product Customizer (Hero Interactive Visualizer) */}
        <ProductCustomizer onAddToCart={handleAddCustomSetToCart} />

        {/* The Scent Trio Section */}
        <ScentTrioSection
          onSelectScentForCase={handleSelectScentForCase}
          onAddRefillOnly={handleAddRefillOnly}
        />

        {/* Industrial Design & Specs Section */}
        <SpecsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-out Bag Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Minimal Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            id="toast-notification"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-50 bg-[#262422] text-[#F6F3EF] px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-medium border border-white/10"
          >
            <Check size={14} className="text-[#C3B2BA]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
