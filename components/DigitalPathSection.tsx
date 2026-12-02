'use client';

import React from 'react';
import { Waves } from 'lucide-react';
import { AnimatedHeadline } from './AnimatedHeadline';
import { MotionCard } from './MotionCard';
import { AthleteEditorialPortrait } from './ArtworkSVGs';

export function DigitalPathSection() {
  return (
    <section
      id="athletes"
      className="relative bg-trail-pattern text-white py-14 sm:py-20 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Top-Left: Novak Djokovic Testimonial Card */}
          <div className="lg:col-span-6">
            <MotionCard delay={0.05} hoverLift={-4}>
              <div className="bg-[#F5EFEA] text-[#2B170E] rounded-2xl p-6 sm:p-7 shadow-xl max-w-xl">
                <p className="text-sm sm:text-base font-medium leading-relaxed text-[#3A1F14]">
                  &ldquo;ONE hit gold with this 18g of raw quality protein, peanut butter, smooth
                  texture, and delicious flavour... Amazing !&rdquo;
                </p>

                <div className="mt-5 pt-4 border-t border-[#E1D5CB] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#4A2B1D] text-[#FFE600] font-display font-extrabold text-sm flex items-center justify-center shrink-0">
                      ND
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2B170E]">Novak Djokovic</p>
                      <p className="text-xs text-[#7A5E51]">Sportsman | Wellness Coach</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-extrabold text-3xl text-[#2B170E] tabular-nums">
                      5.0
                    </span>
                  </div>
                </div>
              </div>
            </MotionCard>
          </div>

          {/* Top-Right: OUR ONE-DERFUL DIGITAL PATH Headline */}
          <div className="lg:col-span-6 lg:pl-6">
            <AnimatedHeadline
              as="h2"
              className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[40px] sm:text-[54px] lg:text-[60px]"
              segments={[
                { text: 'OUR', className: 'text-white' },
                { text: 'ONE-DERFUL', className: 'text-[#FF6B00]', breakAfter: true },
                { text: 'DIGITAL PATH', className: 'text-white' },
              ]}
            />
          </div>

          {/* Bottom-Left: Mountain Trekker + Quote */}
          <div className="lg:col-span-6">
            <MotionCard delay={0.12} hoverLift={-4}>
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 bg-[#3D2216]/70 border border-white/10 rounded-2xl p-5">
                <div className="w-40 h-44 shrink-0 rounded-xl overflow-hidden bg-gradient-to-b from-[#66412E] to-[#3A1F14]">
                  <AthleteEditorialPortrait variant="trekker" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-display font-bold uppercase text-lg sm:text-xl leading-tight tracking-wide text-white">
                    &ldquo;ALL-IN-ONE PROTEIN FUEL, MADE TO MATCH YOUR NON-STOP SCHEDULE&rdquo;
                  </p>
                  <div className="mt-4">
                    <p className="text-sm font-bold text-white">Natasha Romanoff</p>
                    <p className="text-xs text-white/75">Mountain Trekker</p>
                  </div>
                </div>
              </div>
            </MotionCard>
          </div>

          {/* Bottom-Right: Wave Surfers Visual */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <MotionCard delay={0.18} hoverLift={-4} className="w-full max-w-[400px]">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#633E2B] to-[#3A1F14] border border-white/10 pt-4 px-6 flex items-end justify-center min-h-[240px]">
                <div className="w-56 h-56">
                  <AthleteEditorialPortrait variant="surfer" />
                </div>
                <div className="absolute bottom-5 right-5 bg-white text-[#2B170E] rounded-lg px-3.5 py-2 shadow-lg flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#2596E8] text-white flex items-center justify-center shrink-0">
                    <Waves className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display font-extrabold text-xs uppercase tracking-wider whitespace-nowrap">
                    Wave Surfers
                  </span>
                </div>
              </div>
            </MotionCard>
          </div>
        </div>
      </div>
    </section>
  );
}
