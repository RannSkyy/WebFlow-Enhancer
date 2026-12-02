'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronRight, Check } from 'lucide-react';
import { AnimatedHeadline } from './AnimatedHeadline';
import { MotionCard } from './MotionCard';
import { PRODUCT_IMAGES } from '@/lib/product-images';
import { PRODUCTS, type Product } from '@/lib/store-data';

interface PopularFlavoursSectionProps {
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onOpenCatalog: () => void;
}

export function PopularFlavoursSection({
  onAddToCart,
  onSelectProduct,
  onOpenCatalog,
}: PopularFlavoursSectionProps) {
  const popularProducts = PRODUCTS.filter((p) => p.featuredInPopular);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  return (
    <section
      id="flavours"
      className="relative bg-white text-[#2B170E] pt-14 sm:pt-20 pb-24 sm:pb-28 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Title + View Flavors CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 sm:mb-14">
          <div className="relative inline-block">
            <AnimatedHeadline
              as="h2"
              className="font-display font-extrabold uppercase tracking-tight leading-none text-[36px] sm:text-[46px] text-[#3A1F14]"
              segments={[{ text: 'MOST POPULAR FLAVOURS' }]}
            />
          </div>

          <button
            type="button"
            onClick={onOpenCatalog}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#FF6B00] hover:bg-[#E55E00] text-white border-2 border-[#2B170E] shadow-[0_3px_0_#2B170E] font-display font-extrabold text-sm uppercase tracking-wider transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
          >
            <span>View Flavors</span>
            <ChevronRight className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
          </button>
        </div>

        {/* 3 Spotlighted Flavour Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-6 items-center">
          {popularProducts.map((product, idx) => {
            const isCenter = idx === 1;
            const isAdded = recentlyAddedId === product.id;
            const tiltClass =
              idx === 0
                ? 'md:-rotate-2 md:translate-y-2'
                : idx === 1
                ? 'md:z-10 md:scale-[1.06] md:-translate-y-2'
                : 'md:rotate-2 md:translate-y-2';

            return (
              <MotionCard
                key={product.id}
                delay={idx * 0.08}
                hoverLift={-8}
                className={`relative ${tiltClass}`}
              >
                <article
                  className={`group rounded-2xl bg-gradient-to-br ${product.accentGradient} p-4 sm:p-5 text-white shadow-[0_18px_38px_rgba(43,23,14,0.2)] flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View ${product.name} details`}
                    className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFE600] rounded-xl"
                  >
                    {/* Product Visual */}
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black/10 mb-4">
                      <Image
                        src={PRODUCT_IMAGES[product.imageKey]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 92vw, 360px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Product Title & Subtitle */}
                    <h3 className="font-display font-extrabold uppercase tracking-tight text-2xl sm:text-[26px] leading-none text-white group-hover:text-[#FFE600] transition-colors">
                      {product.shortTitle}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-white/90">
                      {product.subtitle}
                    </p>
                  </button>

                  {/* Add To Cart Button */}
                  <button
                    type="button"
                    onClick={(e) => handleQuickAdd(e, product)}
                    className={`mt-4 w-full py-2.5 px-4 rounded-lg font-display font-extrabold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer tabular-nums ${
                      isAdded
                        ? 'bg-[#FFE600] text-[#1C100A] border border-[#1C100A]'
                        : 'bg-white text-[#2B170E] hover:bg-[#FFE600] border border-transparent hover:border-[#1C100A]'
                    } ${isCenter ? 'shadow-md' : ''}`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <span>Add to Cart - ${product.price.toFixed(2)}</span>
                        <ChevronRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </article>
              </MotionCard>
            );
          })}
        </div>
      </div>

      {/* Serrated Edge into Digital Path brown section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[14px] serrated-bottom-white pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
