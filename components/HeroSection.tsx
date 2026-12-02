'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedHeadline } from './AnimatedHeadline';
import {
  BikerSilhouette,
  ClimberSilhouette,
  HighQualityStamp,
} from './ArtworkSVGs';
import { useSmoothScroll } from './SmoothScrollProvider';
import { PRODUCT_IMAGES } from '@/lib/product-images';
import { PRODUCTS, type Product } from '@/lib/store-data';

interface HeroSectionProps {
  onSelectProduct: (product: Product) => void;
}

export function HeroSection({ onSelectProduct }: HeroSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const pbLovers = PRODUCTS.find((p) => p.id === 'peanut-butter-lovers') ?? PRODUCTS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FF6E08] via-[#FF5E00] to-[#F34B00] text-white pt-10 sm:pt-14 pb-20 sm:pb-24"
    >
      {/* Subtle warm radial glow behind centerpiece */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(255,214,0,0.22)_0%,rgba(255,107,0,0)_58%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top-left athletic climber silhouette */}
        <div className="hidden md:block absolute left-6 lg:left-14 top-0 text-[#2B170E] opacity-90 pointer-events-none">
          <ClimberSilhouette className="w-14 lg:w-20 h-auto" />
        </div>

        {/* Hero Headline — GSAP word-by-word reveal on mount */}
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <AnimatedHeadline
            as="h1"
            triggerMode="mount"
            stagger={0.06}
            className="font-display font-extrabold uppercase tracking-tight leading-[0.94] text-[44px] sm:text-[68px] md:text-[84px] lg:text-[98px] drop-shadow-[0_2px_10px_rgba(90,30,0,0.2)]"
            segments={[
              { text: 'PURE', className: 'text-white' },
              { text: 'PROTEIN,', className: 'text-[#FFE600]' },
              { text: 'CLEAN', className: 'text-white', breakAfter: true },
              { text: 'INGREDIENTS', className: 'text-white' },
            ]}
          />
        </div>

        {/* Center Hero Composition */}
        <div className="relative mt-4 sm:mt-6 flex flex-col items-center">
          {/* High Quality Circular Stamp Left */}
          <motion.div
            initial={{ opacity: 0, rotate: -20, scale: 0.9 }}
            animate={{ opacity: 1, rotate: -10, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="hidden sm:block absolute left-2 md:left-10 lg:left-20 top-1/2 -translate-y-1/2 z-20 text-white drop-shadow"
          >
            <HighQualityStamp className="w-20 h-20 lg:w-24 lg:h-24" />
          </motion.div>

          {/* Hero Product Visual */}
          <motion.button
            type="button"
            onClick={() => onSelectProduct(pbLovers)}
            initial={{ y: 12, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.02 }}
            aria-label="Inspect Peanut Butter Lovers Protein Bar"
            className="group relative z-10 w-full max-w-[680px] aspect-[16/9] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(120,38,0,0.38)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFE600]"
          >
            <Image
              src={PRODUCT_IMAGES.heroBar}
              alt="Hand holding ONE Peanut Butter Chocolate protein bar with chocolate chips and peanut butter swirl"
              fill
              priority
              loading="eager"
              sizes="(max-width: 768px) 94vw, 680px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_14px_#FF5E00]"
              aria-hidden="true"
            />
            <span className="sr-only">View nutrition facts</span>
          </motion.button>

          {/* Primary Yellow CTA Button */}
          <div className="relative z-20 -mt-5 sm:-mt-6">
            <button
              type="button"
              onClick={() => scrollTo('#flavours')}
              className="btn-one-yellow inline-flex items-center gap-2 px-7 sm:px-9 py-3 sm:py-3.5 rounded font-display font-extrabold text-base sm:text-lg uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              <span>Grab Your&apos;s</span>
              <ChevronRight className="w-5 h-5 stroke-[2.75]" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom-Right 20G Protein + Biker Silhouette */}
          <div className="mt-6 md:mt-0 md:absolute md:right-4 lg:right-12 md:bottom-0 flex items-center gap-3 z-20">
            <span className="font-display font-extrabold italic text-2xl sm:text-3xl tracking-tight text-white uppercase drop-shadow">
              20G Protein
            </span>
            <BikerSilhouette className="w-20 sm:w-24 h-auto text-[#2B170E]" />
          </div>
        </div>
      </div>

      {/* Serrated White Wrapper Edge */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[14px] serrated-top-white rotate-180 pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
