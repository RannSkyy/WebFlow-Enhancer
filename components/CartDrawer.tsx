'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Check,
  Tag,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  type CartItem,
  calculateCartTotals,
  FREE_SHIPPING_THRESHOLD,
} from '@/lib/cart-logic';
import { PRODUCT_IMAGES } from '@/lib/product-images';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onBrowseFlavors: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseFlavors,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrderId, setConfirmedOrderId] = useState('');

  // Checkout fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [zip, setZip] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const totals = calculateCartTotals(items, appliedCode);
  const shippingProgress = Math.min(
    100,
    Math.round(((totals.subtotal - totals.discountAmount) / FREE_SHIPPING_THRESHOLD) * 100)
  );

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const check = calculateCartTotals(items, promoInput);
    if (check.appliedPromo) {
      setAppliedCode(check.appliedPromo);
      setPromoFeedback(`Promo ${check.appliedPromo} applied (${Math.round(check.discountRate * 100)}% off).`);
    } else {
      setPromoFeedback('Invalid code. Try ONE20 or FIRST15.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setCheckoutError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setCheckoutError('Please enter a valid email address.');
      return;
    }
    if (address.trim().length < 5 || zip.trim().length < 3) {
      setCheckoutError('Please enter a complete shipping address and postal code.');
      return;
    }
    setCheckoutError(null);
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrderId(`ONE-${randomNum}`);
    onClearCart();
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('cart');
    setCheckoutError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          {/* Panel */}
          <motion.aside
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-white text-[#2B170E] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-[#4A2B1D] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#FFE600]" aria-hidden="true" />
                <h2 id="cart-drawer-title" className="font-display font-extrabold text-xl uppercase tracking-wide">
                  {step === 'cart' && `Your Cart (${totals.itemCount})`}
                  {step === 'checkout' && 'Express Checkout'}
                  {step === 'confirmed' && 'Order Confirmed'}
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close cart"
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {step === 'confirmed' ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#247A4B] text-white mx-auto flex items-center justify-center shadow-lg">
                    <Check className="w-8 h-8 stroke-[2.5]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-extrabold text-3xl uppercase text-[#2B170E]">
                    Order #{confirmedOrderId} Confirmed
                  </h3>
                  <p className="text-sm text-[#6B5044] max-w-xs mx-auto leading-relaxed">
                    Thank you, {fullName}. Your confirmation receipt has been sent to{' '}
                    <span className="font-semibold text-[#2B170E]">{email}</span> and your bars are being packed.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="btn-one-yellow px-6 py-3 rounded font-display font-extrabold text-sm uppercase tracking-wider cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FAF4EF] text-[#FF6B00] mx-auto flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-extrabold text-2xl uppercase">
                    Your Cart Is Empty
                  </h3>
                  <p className="text-sm text-[#6B5044] max-w-xs mx-auto">
                    Add a 12-bar box of our grass-fed protein bars to unlock free shipping at $75.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      resetAndClose();
                      onBrowseFlavors();
                    }}
                    className="btn-one-yellow px-6 py-3 rounded font-display font-extrabold text-sm uppercase tracking-wider cursor-pointer"
                  >
                    Explore Flavors
                  </button>
                </div>
              ) : step === 'checkout' ? (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
                  <div className="rounded-xl bg-[#FAF4EF] p-4 text-xs space-y-1 border border-[#EDE1D8]">
                    <div className="flex justify-between font-bold text-[#2B170E]">
                      <span>Items ({totals.itemCount})</span>
                      <span className="tabular-nums">${totals.total.toFixed(2)}</span>
                    </div>
                    <p className="text-[#6B5044]">
                      Free express shipping {totals.shipping === 0 ? 'unlocked!' : `at $${FREE_SHIPPING_THRESHOLD}`}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-email" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-address" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
                      Street Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="742 Evergreen Terrace, Apt 4B"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-zip" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
                      Postal Code
                    </label>
                    <input
                      id="checkout-zip"
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder="10012"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>

                  {checkoutError && (
                    <p role="alert" className="text-xs font-semibold text-red-700 bg-red-50 px-3 py-2 rounded">
                      {checkoutError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="text-xs font-bold text-[#6B5044] hover:text-[#2B170E] underline cursor-pointer"
                  >
                    &larr; Back to Cart Items
                  </button>
                </form>
              ) : (
                <>
                  {/* Free Shipping Bar */}
                  <div className="rounded-xl bg-[#FAF4EF] border border-[#EDE1D8] p-3.5">
                    <p className="text-xs font-semibold text-[#3A1F14]">
                      {totals.freeShippingRemaining === 0
                        ? 'You unlocked FREE express shipping!'
                        : `Add $${totals.freeShippingRemaining.toFixed(2)} more for FREE shipping`}
                    </p>
                    <div className="mt-2 h-2 w-full rounded-full bg-[#E5D5C8] overflow-hidden">
                      <div
                        className="h-full bg-[#FF6B00] transition-all duration-300"
                        style={{ width: `${shippingProgress}%` }}
                      />
                    </div>
                  </div>

                  {/* Items List */}
                  <ul className="divide-y divide-[#EFE4DC]">
                    {items.map(({ product, quantity }) => (
                      <li key={product.id} className="py-4 flex gap-3.5 items-center">
                        <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-[#FAF4EF] border border-[#EDE1D8]">
                          <Image
                            src={PRODUCT_IMAGES[product.imageKey]}
                            alt={product.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-display font-extrabold text-base uppercase truncate">
                            {product.name}
                          </h4>
                          <p className="text-xs text-[#6B5044] truncate">
                            {product.subtitle}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="inline-flex items-center border border-[#D8C9BE] rounded-md">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="w-7 h-7 flex items-center justify-center hover:bg-[#FAF4EF] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span className="px-2.5 text-xs font-bold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="w-7 h-7 flex items-center justify-center hover:bg-[#FAF4EF] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`Remove ${product.name} from cart`}
                              className="p-1.5 text-[#8A7469] hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="font-bold text-sm tabular-nums">
                            ${(product.price * quantity).toFixed(2)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Promo Code */}
                  <form onSubmit={handleApplyPromo} className="pt-2">
                    <label htmlFor="promo-code-input" className="block text-xs font-bold uppercase text-[#6B5044] mb-1.5">
                      Promo Code (Try ONE20)
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-[#8A7469] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                        <input
                          id="promo-code-input"
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="ONE20"
                          className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#D8C9BE] text-xs font-semibold uppercase focus:outline-none focus:border-[#FF6B00]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#4A2B1D] hover:bg-[#3A1F14] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p className="mt-1.5 text-xs font-medium text-[#FF6B00]">
                        {promoFeedback}
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="p-6 border-t border-[#EDE1D8] bg-[#FAF4EF] space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#6B5044]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-semibold">${totals.subtotal.toFixed(2)}</span>
                  </div>
                  {totals.discountAmount > 0 && (
                    <div className="flex justify-between text-[#247A4B] font-semibold">
                      <span>Discount ({totals.appliedPromo})</span>
                      <span className="tabular-nums">-${totals.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6B5044]">
                    <span>Shipping</span>
                    <span className="tabular-nums font-semibold">
                      {totals.shipping === 0 ? 'FREE' : `$${totals.shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#E5D5C8] flex justify-between text-base font-extrabold text-[#2B170E]">
                    <span>Total</span>
                    <span className="tabular-nums">${totals.total.toFixed(2)}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="btn-one-yellow w-full py-3.5 rounded font-display font-extrabold text-base uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="btn-one-yellow w-full py-3.5 rounded font-display font-extrabold text-base uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Place Order — ${totals.total.toFixed(2)}</span>
                    <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
