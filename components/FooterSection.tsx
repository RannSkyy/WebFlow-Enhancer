'use client';

import React, { useState } from 'react';
import { Mail, Check, AlertCircle } from 'lucide-react';
import { HighQualityStamp, OneLogo } from './ArtworkSVGs';
import { useSmoothScroll } from './SmoothScrollProvider';
import { validateNewsletterEmail } from '@/lib/cart-logic';

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenStoreLocator: () => void;
  onOpenFaq: () => void;
  onOpenProteinModal: () => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
  onOpenSocialNotice: (platform: string) => void;
}

export function FooterSection({
  onOpenContact,
  onOpenStoreLocator,
  onOpenFaq,
  onOpenProteinModal,
  onOpenLegal,
  onOpenSocialNotice,
}: FooterSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateNewsletterEmail(email);
    if (!check.valid) {
      setStatus('error');
      setMessage(check.error ?? 'Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage(`Welcome aboard! Check ${email.trim()} for 15% off your first box.`);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#3A1F14] text-white pt-12 sm:pt-16 overflow-hidden">
      {/* Subtle orange contour accent behind footer middle */}
      <svg
        viewBox="0 0 1200 180"
        fill="none"
        className="pointer-events-none absolute left-0 right-0 bottom-20 w-full h-40 opacity-25"
        aria-hidden="true"
      >
        <path
          d="M0 150C180 70 320 40 480 95C640 150 780 30 960 75C1080 105 1150 85 1200 60"
          stroke="#FF6B00"
          strokeWidth="3"
        />
        <path
          d="M0 170C200 100 350 75 510 120C670 165 820 65 990 105C1100 130 1160 115 1200 95"
          stroke="#FF6B00"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Row */}
        <div className="pb-10 border-b border-white/15 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-4 max-w-md">
            <h2 className="font-display font-extrabold uppercase tracking-tight text-2xl sm:text-[28px] leading-[1.05] text-white">
              Be The First To Get Exclusive Access To New Flavors &amp; Deals!
            </h2>
            <span
              className="hidden sm:inline-flex w-11 h-11 rounded-xl bg-[#FFE600] text-[#1C100A] items-center justify-center shrink-0 -rotate-6 shadow"
              aria-hidden="true"
            >
              <Mail className="w-5 h-5" />
            </span>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[420px]">
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="newsletter-email" className="sr-only">
                Your Email Address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your Email Address"
                className="flex-1 bg-white text-[#2B170E] placeholder:text-[#8A7469] text-sm font-medium px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-[#FFE600]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded bg-[#FF6B00] hover:bg-[#E55E00] text-white font-display font-extrabold text-sm uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </form>

            {status === 'error' && (
              <p role="alert" className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#FFD0C2]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{message}</span>
              </p>
            )}
            {status === 'success' && (
              <p role="status" className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFE600]">
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Middle Brand + Navigation Links */}
        <div className="py-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={() => scrollTo('#top')}
              className="text-white hover:text-[#FFE600] transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <OneLogo className="h-8 w-auto" />
            </button>

            <span className="font-display font-bold uppercase text-sm sm:text-base tracking-wide leading-tight text-white/95">
              Pure Protein,
              <br />
              Natural Taste
            </span>

            <HighQualityStamp className="w-16 h-16 text-white/95" />
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-3 gap-x-8 sm:gap-x-12 gap-y-3 text-xs sm:text-sm font-semibold text-white/85"
          >
            <button
              type="button"
              onClick={() => scrollTo('#flavours')}
              className="text-left hover:text-[#FFE600] transition-colors cursor-pointer"
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#athletes')}
              className="text-left hover:text-[#FFE600] transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={onOpenProteinModal}
              className="text-left hover:text-[#FFE600] transition-colors cursor-pointer"
            >
              Our Proteins
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="text-left hover:text-[#FFE600] transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={onOpenStoreLocator}
              className="text-left hover:text-[#FFE600] transition-colors cursor-pointer"
            >
              Store Locator
            </button>
            <button
              type="button"
              onClick={onOpenFaq}
              className="text-left hover:text-[#FFE600] transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="pt-4 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenSocialNotice('Instagram (@oneprotein)')}
              aria-label="ONE Protein on Instagram"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6B00] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-instagram-line text-base" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenSocialNotice('Facebook (/oneproteinbars)')}
              aria-label="ONE Protein on Facebook"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6B00] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-facebook-fill text-base" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenSocialNotice('TikTok (@oneprotein)')}
              aria-label="ONE Protein on TikTok"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6B00] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-tiktok-fill text-base" aria-hidden="true" />
            </button>
          </div>

          <p>All rights reserved 2025</p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Full Uncropped Yellow Bottom Wordmark */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-8 sm:pb-10 select-none pointer-events-none text-center">
        <p className="font-display font-extrabold uppercase tracking-tight text-[#FFE600] text-[clamp(2.75rem,11.5vw,9.75rem)] leading-[0.95]">
          ONE PROTEIN
        </p>
      </div>
    </footer>
  );
}
