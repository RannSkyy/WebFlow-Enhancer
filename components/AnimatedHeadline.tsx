'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface WordSegment {
  text: string;
  className?: string;
  breakAfter?: boolean;
}

interface AnimatedHeadlineProps {
  segments: WordSegment[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  triggerMode?: 'mount' | 'scroll';
  stagger?: number;
}

export function AnimatedHeadline({
  segments,
  as: Tag = 'h2',
  className = '',
  triggerMode = 'scroll',
  stagger = 0.055,
}: AnimatedHeadlineProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const words = el.querySelectorAll<HTMLElement>('.gsap-word-inner');
    if (words.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (triggerMode === 'mount') {
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [triggerMode, stagger]);

  return (
    <Tag ref={containerRef} className={className}>
      {segments.map((segment, segIdx) => {
        const words = segment.text.trim().split(/\s+/);
        return (
          <React.Fragment key={segIdx}>
            {words.map((word, wordIdx) => (
              <span
                key={`${segIdx}-${wordIdx}`}
                className="inline-block overflow-hidden align-bottom mr-[0.22em] last:mr-0 py-[0.06em] -my-[0.06em]"
              >
                <span
                  className={`gsap-word-inner inline-block will-change-transform ${segment.className ?? ''}`}
                >
                  {word}
                </span>
              </span>
            ))}
            {segment.breakAfter && <br />}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
