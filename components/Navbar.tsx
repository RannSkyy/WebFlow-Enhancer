'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  MapPin,
  ChevronDown,
  Search,
  ShoppingCart,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { OneLogo } from './ArtworkSVGs';
import { useSmoothScroll } from './SmoothScrollProvider';
import { PRODUCTS, type Product, type ProductCategory } from '@/lib/store-data';
import { PRODUCT_IMAGES } from '@/lib/product-images';
import { filterProducts } from '@/lib/cart-logic';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenStoreLocator: () => void;
  onOpenFaq: () => void;
  onOpenContact: () => void;
  onOpenProteinModal: () => void;
  onOpenCatalog: (category?: ProductCategory | 'All') => void;
  onSelectProduct: (product: Product) => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  onOpenStoreLocator,
  onOpenFaq,
  onOpenContact,
  onOpenProteinModal,
  onOpenCatalog,
  onSelectProduct,
}: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [openDropdown, setOpenDropdown] = useState<'products' | 'proteins' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const searchResults = searchQuery.trim()
    ? filterProducts(PRODUCTS, searchQuery).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setSearchFocused(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSearchFocused(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavScroll = (target: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    scrollTo(target);
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#4A2B1D] text-white border-b border-white/10 shadow-sm"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand + Primary Links */}
        <div className="flex items-center gap-5 lg:gap-6">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              setMobileMenuOpen(false);
              scrollTo(0);
            }}
            className="text-white hover:text-[#FFE600] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFE600] rounded"
            aria-label="ONE Protein Home"
          >
            <OneLogo className="h-6 sm:h-7 w-auto" />
          </button>

          <button
            type="button"
            onClick={onOpenStoreLocator}
            className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-white/90 hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" aria-hidden="true" />
            <span>Store Location</span>
          </button>

          <span className="hidden lg:block h-4 w-px bg-white/20" aria-hidden="true" />

          <nav className="hidden lg:flex items-center gap-5 text-[11px] font-semibold tracking-wider uppercase">
            {/* OUR PRODUCTS Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'products'}
                onClick={() =>
                  setOpenDropdown(openDropdown === 'products' ? null : 'products')
                }
                className="inline-flex items-center gap-1 text-white/90 hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                <span>Our Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'products' ? 'rotate-180 text-[#FFE600]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'products' && (
                <div className="absolute left-0 top-full mt-1 w-60 rounded-lg bg-[#3A1F14] border border-white/15 shadow-xl py-2 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onOpenCatalog('All');
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#FF6B00] hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>All Protein Bars</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavScroll('#flavours')}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-white/90 hover:bg-[#FF6B00] hover:text-white transition-colors"
                  >
                    Most Popular Flavours
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onOpenCatalog('Variety Packs');
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-white/90 hover:bg-[#FF6B00] hover:text-white transition-colors"
                  >
                    Variety Fuel Packs
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onOpenCatalog('Low Sugar');
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-white/90 hover:bg-[#FF6B00] hover:text-white transition-colors"
                  >
                    1g Sugar Collection
                  </button>
                </div>
              )}
            </div>

            {/* OUR PROTEINS Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'proteins'}
                onClick={() =>
                  setOpenDropdown(openDropdown === 'proteins' ? null : 'proteins')
                }
                className="inline-flex items-center gap-1 text-white/90 hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
              >
                <span>Our Proteins</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openDropdown === 'proteins' ? 'rotate-180 text-[#FFE600]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'proteins' && (
                <div className="absolute left-0 top-full mt-1 w-60 rounded-lg bg-[#3A1F14] border border-white/15 shadow-xl py-2 z-50">
                  <button
                    type="button"
                    onClick={() => handleNavScroll('#ingredients')}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#FF6B00] transition-colors"
                  >
                    Clean Ingredients
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavScroll('#protein-benefits')}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-white/90 hover:bg-[#FF6B00] transition-colors"
                  >
                    20g Grass-Fed Whey
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(null);
                      onOpenProteinModal();
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#FFE600] hover:bg-[#FF6B00] hover:text-white transition-colors flex items-center justify-between"
                  >
                    <span>Nutrition &amp; Macros Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenFaq}
              className="text-white/90 hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
            >
              FAQ
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="text-white/90 hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 py-2 cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>

        {/* Right: Search + Cart + Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Desktop Search Bar */}
          <div className="relative hidden sm:block w-48 md:w-56 lg:w-64">
            <label htmlFor="navbar-search" className="sr-only">
              Search protein bars
            </label>
            <Search
              className="w-3.5 h-3.5 text-[#5A3A29] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="navbar-search"
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search"
              className="w-full bg-white text-[#2B170E] placeholder:text-[#7D665B] text-xs font-medium pl-8 pr-3 py-1.5 rounded border border-transparent focus:border-[#FFE600] focus:outline-none"
            />

            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-lg bg-white text-[#2B170E] shadow-2xl border border-[#E5DAD2] overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <ul className="divide-y divide-[#F0E6DF]">
                    {searchResults.map((product) => (
                      <li key={product.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setSearchFocused(false);
                            onSelectProduct(product);
                          }}
                          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-left hover:bg-[#FAF5F0] transition-colors"
                        >
                          <div className="relative w-11 h-9 rounded overflow-hidden shrink-0 bg-[#F5EFEA]">
                            <Image
                              src={PRODUCT_IMAGES[product.imageKey]}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="44px"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#2B170E] truncate">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-[#6B5044] truncate">
                              {product.proteinGrams}g Protein · ${product.price.toFixed(2)}
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-3 text-xs text-[#6B5044]">
                    No flavors found for &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart (${cartCount} items)`}
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-white hover:text-[#FFE600] transition-colors whitespace-nowrap shrink-0 py-1.5 px-2 rounded cursor-pointer"
          >
            <span>Cart</span>
            <span className="relative inline-flex items-center">
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  data-testid="cart-badge"
                  className="ml-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#FFE600] text-[#1C100A] text-[10px] font-extrabold tabular-nums"
                >
                  {cartCount}
                </span>
              )}
            </span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#3A1F14] border-t border-white/10 px-4 py-4 space-y-3">
          {/* Mobile Search */}
          <div className="relative sm:hidden">
            <label htmlFor="mobile-search" className="sr-only">
              Search flavors
            </label>
            <Search
              className="w-4 h-4 text-[#5A3A29] absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="mobile-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flavors..."
              className="w-full bg-white text-[#2B170E] text-sm pl-9 pr-3 py-2.5 rounded"
            />
            {searchQuery.trim().length > 0 && (
              <div className="mt-2 rounded bg-white text-[#2B170E] divide-y divide-[#F0E6DF]">
                {searchResults.length > 0 ? (
                  searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setMobileMenuOpen(false);
                        onSelectProduct(p);
                      }}
                      className="w-full text-left px-3 py-2.5 text-sm font-semibold flex justify-between"
                    >
                      <span>{p.name}</span>
                      <span className="text-[#FF6B00] tabular-nums">
                        ${p.price.toFixed(2)}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-2 text-xs text-[#6B5044]">No matching flavors.</p>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStoreLocator();
              }}
              className="flex items-center gap-2 py-2.5 px-2 text-left text-white hover:text-[#FFE600] min-h-[44px]"
            >
              <MapPin className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
              <span>Store Location</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('#flavours')}
              className="py-2.5 px-2 text-left text-white hover:text-[#FFE600] min-h-[44px]"
            >
              Our Products — Popular Flavours
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCatalog('All');
              }}
              className="py-2.5 px-2 text-left text-white/85 hover:text-[#FFE600] min-h-[44px]"
            >
              View All Flavors Catalog
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('#protein-benefits')}
              className="py-2.5 px-2 text-left text-white hover:text-[#FFE600] min-h-[44px]"
            >
              Our Proteins — 20g Whey
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProteinModal();
              }}
              className="py-2.5 px-2 text-left text-white/85 hover:text-[#FFE600] min-h-[44px]"
            >
              Nutrition &amp; Macros Guide
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenFaq();
              }}
              className="py-2.5 px-2 text-left text-white hover:text-[#FFE600] min-h-[44px]"
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="py-2.5 px-2 text-left text-[#FFE600] hover:underline min-h-[44px]"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
