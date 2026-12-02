'use client';

import React, { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SmoothScrollProvider } from './SmoothScrollProvider';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { BenefitsStrip } from './BenefitsStrip';
import { OneForEveryoneSection } from './OneForEveryoneSection';
import { PopularFlavoursSection } from './PopularFlavoursSection';
import { DigitalPathSection } from './DigitalPathSection';
import { CrunchFireSection } from './CrunchFireSection';
import { FooterSection } from './FooterSection';
import { BackToTopButton } from './BackToTopButton';
import { CartDrawer } from './CartDrawer';
import { CatalogModal, ProductDetailModal } from './CatalogAndProductModals';
import {
  StoreLocatorModal,
  FaqModal,
  ContactModal,
  ProteinNutritionModal,
  LegalModal,
} from './InfoModals';
import {
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart,
  type CartItem,
} from '@/lib/cart-logic';
import { type Product, type ProductCategory } from '@/lib/store-data';

const STORAGE_KEY = 'one_protein_cart_v1';
const EMPTY_CART: CartItem[] = [];
let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;
const cartListeners = new Set<() => void>();

function readCartSnapshot(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as CartItem[];
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function writeCartSnapshot(next: CartItem[]) {
  if (typeof window === 'undefined') return;
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage write errors
  }
  cartListeners.forEach((listener) => listener());
}

function subscribeCart(callback: () => void) {
  cartListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    cartListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

export function OneProteinApp() {
  const cartItems = useSyncExternalStore(
    subscribeCart,
    readCartSnapshot,
    () => EMPTY_CART
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogCategory, setCatalogCategory] = useState<ProductCategory | 'All'>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [storeLocatorOpen, setStoreLocatorOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [proteinModalOpen, setProteinModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const handleAddToCart = useCallback(
    (product: Product, qty = 1) => {
      const current = readCartSnapshot();
      writeCartSnapshot(addItemToCart(current, product, qty));
      showToast(`Added ${qty}x ${product.name} to cart`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((productId: string, delta: number) => {
    const current = readCartSnapshot();
    writeCartSnapshot(updateItemQuantity(current, productId, delta));
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    const current = readCartSnapshot();
    writeCartSnapshot(removeItemFromCart(current, productId));
  }, []);

  const handleClearCart = useCallback(() => {
    writeCartSnapshot([]);
  }, []);

  const handleOpenCatalog = useCallback((category: ProductCategory | 'All' = 'All') => {
    setCatalogCategory(category);
    setCatalogOpen(true);
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#2B170E]">
        <Navbar
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenStoreLocator={() => setStoreLocatorOpen(true)}
          onOpenFaq={() => setFaqOpen(true)}
          onOpenContact={() => setContactOpen(true)}
          onOpenProteinModal={() => setProteinModalOpen(true)}
          onOpenCatalog={handleOpenCatalog}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        <main className="flex-1">
          <HeroSection onSelectProduct={(p) => setSelectedProduct(p)} />

          <BenefitsStrip onOpenProteinModal={() => setProteinModalOpen(true)} />

          <OneForEveryoneSection
            onOpenCatalog={() => handleOpenCatalog('All')}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />

          <PopularFlavoursSection
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onOpenCatalog={() => handleOpenCatalog('All')}
          />

          <DigitalPathSection />

          <CrunchFireSection
            onOpenCatalog={() => handleOpenCatalog('All')}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        </main>

        <FooterSection
          onOpenContact={() => setContactOpen(true)}
          onOpenStoreLocator={() => setStoreLocatorOpen(true)}
          onOpenFaq={() => setFaqOpen(true)}
          onOpenProteinModal={() => setProteinModalOpen(true)}
          onOpenLegal={(doc) => setLegalDoc(doc)}
          onOpenSocialNotice={(platform) =>
            showToast(`Follow ONE Protein on ${platform} for weekly flavor drops!`)
          }
        />

        <BackToTopButton />

        {/* Interactive Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="fixed bottom-5 left-5 z-50 bg-[#2B170E] text-white border border-[#FFE600]/40 rounded-xl px-4 py-3 shadow-2xl flex items-center gap-3 max-w-sm"
            >
              <span className="w-6 h-6 rounded-full bg-[#FFE600] text-[#1C100A] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold">{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                aria-label="Dismiss notification"
                className="text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modals & Drawers */}
        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onBrowseFlavors={() => handleOpenCatalog('All')}
        />

        <CatalogModal
          open={catalogOpen}
          category={catalogCategory}
          onCategoryChange={setCatalogCategory}
          onClose={() => setCatalogOpen(false)}
          onAddToCart={handleAddToCart}
          onSelectProduct={(p) => {
            setCatalogOpen(false);
            setSelectedProduct(p);
          }}
        />

        <ProductDetailModal
          key={selectedProduct?.id ?? 'none'}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />

        <StoreLocatorModal
          open={storeLocatorOpen}
          onClose={() => setStoreLocatorOpen(false)}
        />

        <FaqModal open={faqOpen} onClose={() => setFaqOpen(false)} />

        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

        <ProteinNutritionModal
          open={proteinModalOpen}
          onClose={() => setProteinModalOpen(false)}
        />

        <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </SmoothScrollProvider>
  );
}
