'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Plus, Minus, Check, Search, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PRODUCTS,
  type Product,
  type ProductCategory,
} from '@/lib/store-data';
import { PRODUCT_IMAGES } from '@/lib/product-images';
import { filterProducts } from '@/lib/cart-logic';

const CATEGORIES: Array<ProductCategory | 'All'> = [
  'All',
  'Protein Bars',
  'Best Sellers',
  'Low Sugar',
  'Variety Packs',
];

interface CatalogModalProps {
  open: boolean;
  category: ProductCategory | 'All';
  onCategoryChange: (cat: ProductCategory | 'All') => void;
  onClose: () => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onSelectProduct: (product: Product) => void;
}

export function CatalogModal({
  open,
  category,
  onCategoryChange,
  onClose,
  onAddToCart,
  onSelectProduct,
}: CatalogModalProps) {
  const [query, setQuery] = useState('');
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  const filtered = filterProducts(PRODUCTS, query, category);

  const handleAdd = (product: Product) => {
    onAddToCart(product, 1);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] bg-white text-[#2B170E] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-6 py-4 bg-[#4A2B1D] text-white flex items-center justify-between">
              <h2 id="catalog-modal-title" className="font-display font-extrabold text-2xl uppercase tracking-wide">
                All ONE Protein Flavors
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close flavors catalog"
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Filter Controls */}
            <div className="px-6 py-4 border-b border-[#EDE1D8] bg-[#FAF4EF] flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      category === cat
                        ? 'bg-[#FF6B00] text-white'
                        : 'bg-white text-[#3A1F14] border border-[#E5D5C8] hover:border-[#FF6B00]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-56">
                <Search className="w-3.5 h-3.5 text-[#8A7469] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter flavors..."
                  aria-label="Filter flavors"
                  className="w-full bg-white text-xs font-medium pl-8 pr-3 py-2 rounded-lg border border-[#D8C9BE] focus:outline-none focus:border-[#FF6B00]"
                />
              </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1 overflow-y-auto p-6">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#6B5044]">
                  No flavors match your current filter.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filtered.map((product) => {
                    const isAdded = addedId === product.id;
                    return (
                      <div
                        key={product.id}
                        className="rounded-xl border border-[#EDE1D8] bg-white p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="group relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#FAF4EF] mb-3 cursor-pointer"
                          >
                            <Image
                              src={PRODUCT_IMAGES[product.imageKey]}
                              alt={product.name}
                              fill
                              sizes="(max-width: 640px) 90vw, 280px"
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </button>

                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                            {product.proteinGrams}g Protein · {product.sugarGrams}g Sugar
                          </p>
                          <h3 className="mt-0.5 font-display font-extrabold text-xl uppercase text-[#2B170E]">
                            {product.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#6B5044] line-clamp-2">
                            {product.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#F0E6DF] flex items-center justify-between gap-2">
                          <span className="font-bold text-sm tabular-nums text-[#2B170E]">
                            ${product.price.toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAdd(product)}
                            className={`px-3.5 py-2 rounded-lg font-display font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer transition-colors ${
                              isAdded
                                ? 'bg-[#FFE600] text-[#1C100A] border border-[#1C100A]'
                                : 'bg-[#4A2B1D] hover:bg-[#FF6B00] text-white'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <span>Add Box</span>
                                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-2xl bg-white text-[#2B170E] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 bg-[#4A2B1D] text-white flex items-center justify-between">
              <h2 id="product-modal-title" className="font-display font-extrabold text-2xl uppercase tracking-wide">
                {product.name}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#FAF4EF] border border-[#EDE1D8]">
                <Image
                  src={PRODUCT_IMAGES[product.imageKey]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 320px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    {product.subtitle}
                  </p>
                  <p className="mt-1 font-display font-extrabold text-3xl text-[#2B170E] tabular-nums">
                    ${product.price.toFixed(2)}
                  </p>
                </div>

                <p className="text-sm text-[#4A2B1D] leading-relaxed">
                  {product.description}
                </p>

                {/* Macros Strip */}
                <div className="grid grid-cols-4 gap-2 text-center bg-[#FAF4EF] rounded-xl p-3 border border-[#EDE1D8]">
                  <div>
                    <p className="font-display font-extrabold text-lg text-[#2B170E] tabular-nums">
                      {product.proteinGrams}g
                    </p>
                    <p className="text-[11px] text-[#6B5044]">Protein</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg text-[#2B170E] tabular-nums">
                      {product.sugarGrams}g
                    </p>
                    <p className="text-[11px] text-[#6B5044]">Sugar</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg text-[#2B170E] tabular-nums">
                      {product.calories}
                    </p>
                    <p className="text-[11px] text-[#6B5044]">Calories</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg text-[#2B170E] tabular-nums">
                      {product.fiberGrams}g
                    </p>
                    <p className="text-[11px] text-[#6B5044]">Fiber</p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B5044]">
                    Clean Ingredients
                  </p>
                  <p className="mt-1 text-xs text-[#4A2B1D] leading-relaxed">
                    {product.ingredients}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <div className="inline-flex items-center border-2 border-[#2B170E] rounded-lg bg-white">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease box quantity"
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#FAF4EF] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="px-3 font-bold text-sm tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase box quantity"
                      className="w-10 h-10 flex items-center justify-center hover:bg-[#FAF4EF] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, qty);
                      setAdded(true);
                      window.setTimeout(() => setAdded(false), 1500);
                    }}
                    className="btn-one-yellow flex-1 py-2.5 px-5 rounded font-display font-extrabold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer tabular-nums"
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <span>Add — ${(product.price * qty).toFixed(2)}</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
