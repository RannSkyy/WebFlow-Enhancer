'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  MapPin,
  Clock,
  Phone,
  Search,
  ChevronDown,
  Check,
  AlertCircle,
  Send,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  STORE_LOCATIONS,
  FAQ_ITEMS,
  PROTEIN_SPECS,
} from '@/lib/store-data';
import { filterStores, validateContactForm } from '@/lib/cart-logic';

function ModalShell({
  open,
  title,
  onClose,
  children,
  maxWidth = 'max-w-2xl',
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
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
            className={`relative z-10 w-full ${maxWidth} max-h-[88vh] bg-white text-[#2B170E] rounded-2xl shadow-2xl flex flex-col overflow-hidden`}
          >
            <div className="px-6 py-4 bg-[#4A2B1D] text-white flex items-center justify-between">
              <h2 className="font-display font-extrabold text-2xl uppercase tracking-wide">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function StoreLocatorModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const stores = filterStores(STORE_LOCATIONS, query);

  return (
    <ModalShell open={open} title="Find a Store Near You" onClose={onClose}>
      <div className="space-y-4">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#8A7469] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city, state, or ZIP (e.g. Austin, NY, 10012)"
            aria-label="Search store locations"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
          />
        </div>

        {stores.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#6B5044]">
            No retail partners matched &ldquo;{query}&rdquo;. Try New York, Los Angeles, Austin, Chicago, or Miami.
          </p>
        ) : (
          <ul className="space-y-3">
            {stores.map((store) => {
              const isSelected = selectedStoreId === store.id;
              return (
                <li
                  key={store.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    isSelected
                      ? 'border-[#FF6B00] bg-[#FFF8F2]'
                      : 'border-[#EDE1D8] bg-[#FAF4EF]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display font-extrabold text-lg uppercase text-[#2B170E]">
                        {store.name}
                      </h3>
                      <p className="text-xs text-[#6B5044] flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" aria-hidden="true" />
                        <span>{store.address}</span>
                      </p>
                    </div>
                    <span
                      className={`self-start text-[11px] font-bold uppercase px-2.5 py-1 rounded ${
                        store.stockStatus === 'In Stock'
                          ? 'bg-[#E3F3EA] text-[#1C643C]'
                          : 'bg-[#FFF0D6] text-[#9A5B00]'
                      }`}
                    >
                      {store.stockStatus} · {store.flavorsAvailable} Flavors
                    </span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#E5D5C8] flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B5044]">
                    <div className="flex flex-wrap gap-4">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {store.hours}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        {store.phone}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedStoreId(store.id)}
                      className="text-xs font-bold uppercase text-[#FF6B00] hover:underline cursor-pointer"
                    >
                      {isSelected ? 'Preferred Store Saved' : 'Set as My Store'}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </ModalShell>
  );
}

export function FaqModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <ModalShell open={open} title="Frequently Asked Questions" onClose={onClose}>
      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[#EDE1D8] bg-[#FAF4EF] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#2B170E] cursor-pointer hover:bg-[#F3EAE2]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#FF6B00]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 text-sm text-[#5A3A29] leading-relaxed border-t border-[#E5D5C8] pt-3 bg-white">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </ModalShell>
  );
}

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product & Nutrition');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({ name, email, topic, message });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Product & Nutrition');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <ModalShell open={open} title="Contact ONE Protein" onClose={onClose} maxWidth="max-w-lg">
      {submitted ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#247A4B] text-white mx-auto flex items-center justify-center">
            <Check className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
          </div>
          <h3 className="font-display font-extrabold text-2xl uppercase">
            Message Received
          </h3>
          <p className="text-sm text-[#6B5044]">
            Thanks, <span className="font-semibold text-[#2B170E]">{name}</span>. Our nutrition &amp; support team will reply to{' '}
            <span className="font-semibold text-[#2B170E]">{email}</span> within 1 business day.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-lg border border-[#D8C9BE] text-xs font-bold uppercase cursor-pointer"
            >
              Send Another
            </button>
            <button
              type="button"
              onClick={() => {
                handleReset();
                onClose();
              }}
              className="btn-one-yellow px-5 py-2 rounded font-display font-extrabold text-sm uppercase cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-[#6B5044]">
            Questions about orders, macros, or gym wholesale? Send us a message below.
          </p>

          <div>
            <label htmlFor="contact-name" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-700 inline-flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700 inline-flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm bg-white focus:outline-none focus:border-[#FF6B00]"
            >
              <option value="Product & Nutrition">Product &amp; Nutrition</option>
              <option value="Order Support">Order Support</option>
              <option value="Gym & Retail Wholesale">Gym &amp; Retail Wholesale</option>
              <option value="Athlete Partnerships">Athlete Partnerships</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-bold uppercase text-[#3A1F14] mb-1">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can help..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9BE] text-sm focus:outline-none focus:border-[#FF6B00]"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-700 inline-flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn-one-yellow w-full py-3 rounded font-display font-extrabold text-base uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Message</span>
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function ProteinNutritionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <ModalShell open={open} title="Our Protein & Clean Formula" onClose={onClose}>
      <div className="space-y-4">
        <p className="text-sm text-[#4A2B1D] leading-relaxed">
          Every ONE Protein Bar is engineered around cold-filtered grass-fed whey isolate and real culinary ingredients—giving you bakery-level taste with strict athletic macros.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {PROTEIN_SPECS.map((spec) => (
            <div
              key={spec.title}
              className="rounded-xl bg-[#FAF4EF] border border-[#EDE1D8] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-extrabold text-lg uppercase text-[#2B170E]">
                  {spec.title}
                </h3>
                <span className="text-xs font-bold text-[#FF6B00] tabular-nums whitespace-nowrap">
                  {spec.metric}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#6B5044] leading-relaxed">
                {spec.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

export function LegalModal({
  doc,
  onClose,
}: {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={doc !== null}
      title={doc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
      onClose={onClose}
      maxWidth="max-w-lg"
    >
      {doc === 'privacy' ? (
        <div className="space-y-3 text-sm text-[#4A2B1D] leading-relaxed">
          <p>
            ONE Protein respects your privacy. Information submitted through our newsletter, cart checkout, or contact forms is used solely to fulfill orders and answer customer inquiries.
          </p>
          <p>
            We never sell personal contact information to third-party data brokers. You can unsubscribe from flavor drop alerts at any time.
          </p>
        </div>
      ) : (
        <div className="space-y-3 text-sm text-[#4A2B1D] leading-relaxed">
          <p>
            All ONE Protein bar boxes are sold in 12-count packs and ship within 24 business hours. Orders over $75 qualify automatically for free express shipping.
          </p>
          <p>
            Promo codes such as ONE20 apply to eligible boxes prior to shipping calculation and cannot be combined with wholesale pricing.
          </p>
        </div>
      )}
    </ModalShell>
  );
}
