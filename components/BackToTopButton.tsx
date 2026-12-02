'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSmoothScroll } from './SmoothScrollProvider';

export function BackToTopButton() {
  const { scrollTo } = useSmoothScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => scrollTo(0)}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#FFE600] text-[#1C100A] border-2 border-[#1C100A] shadow-[0_4px_0_#1C100A] hover:bg-[#FFF04D] hover:-translate-y-0.5 active:translate-y-0.5 flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
