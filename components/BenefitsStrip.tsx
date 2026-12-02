'use client';

import React from 'react';
import { MotionCard } from './MotionCard';
import { IngredientMedallion } from './ArtworkSVGs';

interface BenefitsStripProps {
  onOpenProteinModal: () => void;
}

const BENEFITS = [
  {
    kind: 'whey' as const,
    label: '20g Grass-fed Whey Protein',
  },
  {
    kind: 'palm' as const,
    label: 'No Fillers & Palm Oil',
  },
  {
    kind: 'sugar' as const,
    label: 'Zero added Sugar',
  },
  {
    kind: 'chocolate' as const,
    label: 'Organic Chocolate',
  },
  {
    kind: 'powder' as const,
    label: 'Tasted Dessert Fuels Protein',
  },
];

export function BenefitsStrip({ onOpenProteinModal }: BenefitsStripProps) {
  return (
    <section
      id="ingredients"
      className="relative bg-white text-[#2B170E] pt-10 sm:pt-14 pb-16 sm:pb-20"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 items-start justify-items-center">
          {BENEFITS.map((item, idx) => (
            <MotionCard
              key={item.kind}
              delay={idx * 0.06}
              hoverLift={-5}
              className={`w-full max-w-[180px] ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <button
                type="button"
                onClick={onOpenProteinModal}
                className="group w-full flex flex-col items-center text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B00] rounded-xl p-2"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-sm border border-[#EADFD6] transition-transform duration-200 group-hover:scale-105">
                  <IngredientMedallion kind={item.kind} />
                </div>
                <span className="mt-3.5 text-sm sm:text-[15px] font-bold leading-snug text-[#2B170E] group-hover:text-[#FF6B00] transition-colors">
                  {item.label}
                </span>
              </button>
            </MotionCard>
          ))}
        </div>
      </div>

      {/* Serrated edge into brown section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[14px] serrated-bottom-white pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
