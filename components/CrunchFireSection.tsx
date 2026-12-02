'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronRight, Leaf, Zap } from 'lucide-react';
import { AnimatedHeadline } from './AnimatedHeadline';
import { MotionCard } from './MotionCard';
import { SkaterSilhouette } from './ArtworkSVGs';
import { PRODUCT_IMAGES } from '@/lib/product-images';
import { PRODUCTS, type Product } from '@/lib/store-data';

interface CrunchFireSectionProps {
  onOpenCatalog: () => void;
  onSelectProduct: (product: Product) => void;
}

export function CrunchFireSection({
  onOpenCatalog,
  onSelectProduct,
}: CrunchFireSectionProps) {
  const cookiesCreme =
    PRODUCTS.find((p) => p.id === 'cookies-and-creme') ?? PRODUCTS[0];
  const chocoAlmond =
    PRODUCTS.find((p) => p.id === 'chocolate-almond') ?? PRODUCTS[0];
  const pbLovers =
    PRODUCTS.find((p) => p.id === 'peanut-butter-lovers') ?? PRODUCTS[0];

  return (
    <section
      id="crunch"
      className="relative bg-white text-[#2B170E] py-16 sm:py-24 overflow-hidden"
    >
      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Skater silhouette left */}
        <div className="hidden md:block absolute left-8 lg:left-16 top-16 text-[#2B170E] pointer-events-none">
          <SkaterSilhouette className="w-16 lg:w-20 h-auto" />
        </div>

        {/* Centered Headline + Yellow CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <AnimatedHeadline
            as="h2"
            className="font-display font-extrabold uppercase tracking-tight leading-[0.96] text-[36px] sm:text-[48px] lg:text-[54px] text-[#3A1F14]"
            segments={[
              { text: 'THE CRUNCH THAT FUELS', breakAfter: true },
              { text: 'YOUR INNER FIRE' },
            ]}
          />

          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="btn-one-yellow inline-flex items-center gap-2 px-7 py-3 rounded font-display font-extrabold text-sm sm:text-base uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              <span>Grab Your&apos;s</span>
              <ChevronRight className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3-Card Bento Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Card 1: Trainer Tested */}
          <MotionCard delay={0.05} hoverLift={-5} className="md:col-span-3">
            <div className="h-full rounded-2xl bg-[#FAF4EF] border border-[#EDE1D8] p-5 flex flex-col justify-between text-center">
              <div>
                <h3 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#2B170E]">
                  Trainer Tested
                </h3>

                {/* 3 Trainer Initial Avatars */}
                <div className="mt-3 flex items-center justify-center -space-x-2">
                  <span className="w-8 h-8 rounded-full bg-[#4A2B1D] text-white text-[11px] font-bold flex items-center justify-center border-2 border-white">
                    MK
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#FF6B00] text-white text-[11px] font-bold flex items-center justify-center border-2 border-white">
                    JR
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#247A4B] text-white text-[11px] font-bold flex items-center justify-center border-2 border-white">
                    AL
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#3A1F14] hover:text-[#FF6B00] transition-colors cursor-pointer"
                >
                  <span>Explore Flavors</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectProduct(chocoAlmond)}
                className="group relative mt-4 w-full aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                aria-label="Inspect Chocolate Almond Trainer Tested bar"
              >
                <Image
                  src={PRODUCT_IMAGES.chocoAlmond}
                  alt="Chocolate Almond protein bar"
                  fill
                  sizes="260px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-[#247A4B] text-white flex items-center justify-center shadow"
                  aria-hidden="true"
                >
                  <Leaf className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </MotionCard>

          {/* Card 2: Hands Breaking Bars Visual */}
          <MotionCard delay={0.12} hoverLift={-5} className="md:col-span-5">
            <button
              type="button"
              onClick={() => onSelectProduct(cookiesCreme)}
              aria-label="Inspect Cookies & Creme and Peanut Butter Crunch bars"
              className="group relative w-full h-full min-h-[240px] rounded-2xl overflow-hidden shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
            >
              <Image
                src={PRODUCT_IMAGES.crunchHands}
                alt="Hands breaking open orange Peanut Butter and blue Cookies and Creme protein bars"
                fill
                sizes="(max-width: 768px) 94vw, 480px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </MotionCard>

          {/* Card 3: Baking Clean Bar */}
          <MotionCard delay={0.18} hoverLift={-5} className="md:col-span-4">
            <button
              type="button"
              onClick={() => onSelectProduct(pbLovers)}
              className="group w-full h-full rounded-2xl bg-[#FAF4EF] border border-[#EDE1D8] p-5 flex items-center gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
            >
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3A1F14]">
                  <span className="w-5 h-5 rounded-full bg-[#FF6B00] text-white flex items-center justify-center">
                    <Zap className="w-3 h-3 fill-current" aria-hidden="true" />
                  </span>
                  <span>20G Protein</span>
                </div>

                <h3 className="mt-4 font-display font-extrabold uppercase text-2xl sm:text-[26px] leading-[1.02] tracking-tight text-[#2B170E] group-hover:text-[#FF6B00] transition-colors">
                  Baking Clean Bar For Protein Hungry People
                </h3>
              </div>

              <div className="relative w-28 sm:w-32 aspect-[3/4] rounded-xl overflow-hidden shrink-0 shadow-md border border-[#E5D5C8]">
                <Image
                  src={PRODUCT_IMAGES.stackedBars}
                  alt="ONE protein bars stacked tower"
                  fill
                  sizes="140px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </button>
          </MotionCard>
        </div>
      </div>
    </section>
  );
}
