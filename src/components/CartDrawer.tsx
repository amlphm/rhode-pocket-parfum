import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Trash2, Plus, Minus, ArrowRight, Check } from 'lucide-react';
import { CartItem } from '../data/fragranceData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        setCheckoutComplete(false);
        onClearCart();
        onClose();
      }, 2500);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            onClick={onClose}
          />

          {/* Drawer */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div 
              initial={{ x: shouldReduceMotion ? 0 : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: shouldReduceMotion ? 0 : '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-md bg-[#F6F3EF] border-l border-[#E5DFD5] shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 md:p-8 border-b border-[#ECE5DB] flex items-center justify-between">
                <div>
                  <span className="text-[10px] tracking-[0.25em] uppercase font-medium text-[#736C63] block">
                    YOUR BAG
                  </span>
                  <h3 className="text-xl font-medium text-[#262422] font-editorial lowercase mt-0.5">
                    {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                  </h3>
                </div>
                <button
                  id="cart-drawer-close-button"
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-black/5 text-[#262422] transition-colors cursor-pointer"
                  aria-label="Close Bag"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body Content */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                {checkoutComplete ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#4B5E43] text-white flex items-center justify-center mx-auto shadow-md">
                      <Check size={26} />
                    </div>
                    <h4 className="text-2xl font-normal text-[#262422] font-editorial lowercase">
                      pre-order reserved.
                    </h4>
                    <p className="text-xs text-[#5E5851] max-w-xs mx-auto leading-relaxed">
                      thank you. your pocket parfum pre-order has been secured and you will receive email dispatch updates.
                    </p>
                  </div>
                ) : cartItems.length === 0 ? (
                  <div className="text-center py-20 space-y-4">
                    <p className="text-sm text-[#736C63]">
                      your bag is currently empty.
                    </p>
                    <motion.button
                      onClick={onClose}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="px-6 py-2.5 rounded-full border border-[#262422] text-[10px] tracking-[0.2em] uppercase font-medium text-[#262422] hover:bg-[#262422] hover:text-[#F6F3EF] transition-colors cursor-pointer"
                    >
                      CONTINUE BROWSING
                    </motion.button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        id={`cart-item-${item.id}`}
                        className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#ECE5DB] flex gap-4 items-start"
                      >
                        {/* Visual Color Pill */}
                        <div 
                          className="w-12 h-16 rounded-xl border border-black/10 flex items-center justify-center shadow-inner shrink-0"
                          style={{ backgroundColor: item.caseColorHex || '#D7D1C7' }}
                        >
                          <div className="w-4 h-10 rounded-full bg-white/40 border border-white/60" />
                        </div>

                        {/* Item Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="text-sm font-medium text-[#262422] font-editorial lowercase">
                                {item.type === 'set' 
                                  ? `pocket parfum set (${item.scentName})` 
                                  : `parfum refill pod (${item.scentName})`}
                              </h5>
                              {item.type === 'set' && (
                                <p className="text-[11px] text-[#736C63] truncate">
                                  {item.caseColorName} • {item.phoneModel}
                                </p>
                              )}
                              <p className="text-xs font-medium text-[#262422] mt-1">
                                ${item.price}
                              </p>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-[#9E968D] hover:text-[#262422] transition-colors p-1 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>

                          {/* Quantity Stepper */}
                          <div className="flex items-center space-x-2.5 mt-3">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="w-6 h-6 rounded-full border border-[#D5CEC4] flex items-center justify-center text-[#262422] hover:border-[#262422] transition-colors text-xs cursor-pointer"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-xs font-medium text-[#262422] px-1">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="w-6 h-6 rounded-full border border-[#D5CEC4] flex items-center justify-center text-[#262422] hover:border-[#262422] transition-colors text-xs cursor-pointer"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer & Checkout */}
              {!checkoutComplete && cartItems.length > 0 && (
                <div className="p-6 md:p-8 border-t border-[#ECE5DB] bg-[#FAF7F2] space-y-4">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#736C63]">
                      <span>SUBTOTAL</span>
                      <span className="font-medium text-[#262422]">${subtotal}</span>
                    </div>
                    <div className="flex justify-between text-[#736C63]">
                      <span>ESTIMATED SHIPPING</span>
                      <span className="text-[#4B5E43] font-medium">COMPLIMENTARY</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#ECE5DB] flex justify-between items-baseline">
                    <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#262422]">
                      ESTIMATED TOTAL
                    </span>
                    <span className="text-lg font-medium text-[#262422]">
                      ${subtotal}
                    </span>
                  </div>

                  <motion.button
                    id="cart-checkout-button"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    whileHover={shouldReduceMotion ? {} : { scale: 1.015, y: -1 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.985 }}
                    transition={{ duration: 0.2 }}
                    className="w-full py-4 rounded-full bg-[#262422] text-[#F6F3EF] hover:bg-[#3E3A35] text-[11px] tracking-[0.25em] uppercase font-medium transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    {isCheckingOut ? (
                      <span>RESERVING PRE-ORDER...</span>
                    ) : (
                      <>
                        <span>PRE-ORDER CHECKOUT</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </motion.button>

                  <p className="text-[10px] text-center text-[#736C63] tracking-[0.1em] uppercase">
                    SHIPS IN BATCH 01 • CANCEL ANYTIME BEFORE DISPATCH
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
