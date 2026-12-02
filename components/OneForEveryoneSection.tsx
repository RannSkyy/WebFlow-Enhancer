'use client';

import React from 'react';
import Image from 'next/image';
import { ChevronRight, Dumbbell, Leaf } from 'lucide-react';
import { AnimatedHeadline } from './AnimatedHeadline';
import { MotionCard } from './MotionCard';
import { AthleteEditorialPortrait, ClimberSilhouette } from './ArtworkSVGs';
import { PRODUCT_IMAGES } from '@/lib/product-images';
import { PRODUCTS, type Product } from '@/lib/store-data';

interface OneForEveryoneSectionProps {
  onOpenCatalog: () => void;
  onSelectProduct: (product: Product) => void;
}

export function OneForEveryoneSection({
  onOpenCatalog,
  onSelectProduct,
}: OneForEveryoneSectionProps) {
  const varietyPack =
    PRODUCTS.find((p) => p.id === 'variety-fuel-pack') ?? PRODUCTS[0];
  const pbLovers =
    PRODUCTS.find((p) => p.id === 'peanut-butter-lovers') ?? PRODUCTS[0];

  return (
    <section
      id="protein-benefits"
      className="relative bg-trail-pattern text-white py-14 sm:py-20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Headline + inline Shop Now + Fitness Coach */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <AnimatedHeadline
                as="h2"
                className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[40px] sm:text-[52px] text-white"
                segments={[
                  { text: 'ONE', className: 'font-normal text-white/95' },
                  { text: 'PROTEIN', className: 'text-white', breakAfter: true },
                  { text: 'FOR', className: 'text-white' },
                ]}
              />
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="btn-one-yellow inline-flex items-center gap-1.5 px-5 py-2.5 rounded font-display font-extrabold text-sm sm:text-base uppercase tracking-wider cursor-pointer whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ChevronRight className="w-4 h-4 stroke-[2.75]" aria-hidden="true" />
                </button>
                <span className="font-display font-extrabold uppercase tracking-tight leading-none text-[40px] sm:text-[52px] text-white">
                  EVERYONE!
                </span>
              </div>
            </div>

            {/* Fitness Coach Portrait Card */}
            <MotionCard delay={0.1} hoverLift={-4} className="relative max-w-[260px]">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#6B422E] to-[#3B2014] border border-white/10 pt-4 px-4">
                <div className="h-[220px] w-full">
                  <AthleteEditorialPortrait variant="coach" />
                </div>
                <div className="absolute bottom-4 right-3 bg-white text-[#2B170E] rounded-lg px-3 py-1.5 shadow-lg flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#FFE600] flex items-center justify-center shrink-0">
                    <Dumbbell className="w-3.5 h-3.5 text-[#2B170E]" aria-hidden="true" />
                  </span>
                  <span className="font-display font-extrabold text-xs uppercase tracking-wider whitespace-nowrap">
                    Fitness Coach
                  </span>
                </div>
              </div>
            </MotionCard>
          </div>

          {/* Center Column: Stacked Tower of Protein Bars */}
          <div className="lg:col-span-4 flex justify-center">
            <MotionCard delay={0.15} hoverLift={-6} className="w-full max-w-[360px]">
              <button
                type="button"
                onClick={() => onSelectProduct(varietyPack)}
                aria-label="Inspect All-Star Variety Pack"
                className="group relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.35)] border border-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFE600]"
              >
                <Image
                  src={PRODUCT_IMAGES.stackedBars}
                  alt="Stacked tower of colorful ONE protein bars on a vibrant blue pedestal"
                  fill
                  sizes="(max-width: 1024px) 90vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </MotionCard>
          </div>

          {/* Right Column: Climber + 20G Protein + Muscle Fuel Card */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="flex justify-end pr-6">
              <ClimberSilhouette className="w-16 sm:w-20 h-auto text-[#28150C]" />
            </div>

            <div className="space-y-2">
              <p className="font-display font-extrabold italic uppercase text-2xl sm:text-3xl tracking-tight text-[#FFE600]">
                20G Protein
              </p>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-sm">
                A premium protein bar to push your limits, build strength, and improve recovery.
              </p>
            </div>

            {/* Muscle Fuel White Card */}
            <MotionCard delay={0.2} hoverLift={-5}>
              <button
                type="button"
                onClick={() => onSelectProduct(pbLovers)}
                className="group w-full max-w-[300px] bg-white text-[#2B170E] rounded-2xl p-5 shadow-xl text-center relative overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFE600]"
              >
                <h3 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#2B170E]">
                  Muscle Fuel
                </h3>
                <p className="mt-1 text-xs text-[#6B5044] max-w-[190px] mx-auto leading-snug">
                  Protein that built for gains, made for taste
                </p>

                <div className="mt-4 relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#FCEEE3]">
                  <Image
                    src={PRODUCT_IMAGES.heroBar}
                    alt="Muscle Fuel orange protein bar"
                    fill
                    sizes="280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <span
                  className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#247A4B] text-white flex items-center justify-center shadow"
                  aria-hidden="true"
                >
                  <Leaf className="w-4 h-4" />
                </span>
              </button>
            </MotionCard>
          </div>
        </div>
      </div>
    </section>
  );
}
