'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SlideItem {
  id: number;
  image: string;
  mobileImage: string;
  alt: string;
  ctaCategory: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    image: '/banner-hero-essentials-wide.jpg',
    mobileImage: '/banner-hero-essentials.jpg',
    alt: 'Fresh Essentials Right at Your Doorstep - K MART Daily Essentials',
    ctaCategory: 'groceries',
  },
  {
    id: 2,
    image: '/banner-hero-staples-wide.jpg',
    mobileImage: '/banner-hero-staples.jpg',
    alt: 'Pure Kitchen Staples Packed with Quality - K MART Groceries',
    ctaCategory: 'groceries',
  },
  {
    id: 3,
    image: '/banner-hero-snacks-wide.jpg',
    mobileImage: '/banner-hero-snacks.jpg',
    alt: 'Tasty Snacks & Traditional Sweets - K MART Snacks & Beverages',
    ctaCategory: 'snacks-and-beverages',
  },
  {
    id: 4,
    image: '/banner-hero-homecare-wide.jpg',
    mobileImage: '/banner-hero-homecare.jpg',
    alt: 'Home & Personal Care For a Sparkling Home - K MART Household',
    ctaCategory: 'household',
  },
];

export const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { setSelectedCategory } = useApp();

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const slides = SLIDES;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const handleCta = (cat: string) => {
    setSelectedCategory(cat);
    const elem = document.getElementById('products-section');
    if (elem) {
      const navOffset = -110;
      const y = elem.getBoundingClientRect().top + window.pageYOffset + navOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-sm border border-stone-200/70 w-full h-[235px] xs:h-[260px] sm:h-[300px] md:h-[335px] lg:h-[360px] group select-none bg-[#F7F4EE]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="K MART बॅनर"
    >
      {/* Sliding Track */}
      <div
        className="flex h-full w-full min-w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            onClick={() => handleCta(slide.ctaCategory)}
            className="w-full min-w-full basis-full shrink-0 h-full relative overflow-hidden flex items-center cursor-pointer bg-[#F7F4EE]"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              quality={80}
              priority={i === 0}
              className="hidden md:block object-cover object-center transform group-hover:scale-[1.01] transition-transform duration-700"
            />
            <Image
              src={slide.mobileImage}
              alt={slide.alt}
              fill
              sizes="100vw"
              quality={75}
              priority={i === 0}
              className="block md:hidden object-cover object-center transform group-hover:scale-[1.01] transition-transform duration-700"
            />
          </div>
        ))}
      </div>

      {/* Prev Navigation Arrow */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          prevSlide();
        }}
        className="absolute left-2 sm:left-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-[#E11A22] text-stone-700 hover:text-white shadow-md border border-stone-200/80 flex items-center justify-center transition-all opacity-90 sm:opacity-80 group-hover:opacity-100 hover:scale-105 cursor-pointer"
        aria-label="Previous banner"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Next Navigation Arrow */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          nextSlide();
        }}
        className="absolute right-2 sm:right-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-[#E11A22] text-stone-700 hover:text-white shadow-md border border-stone-200/80 flex items-center justify-center transition-all opacity-90 sm:opacity-80 group-hover:opacity-100 hover:scale-105 cursor-pointer"
        aria-label="Next banner"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Slide Indicators / Dots */}
      <div className="absolute bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 bg-white/75 backdrop-blur-sm px-2.5 py-1.5 rounded-full shadow-xs border border-stone-200/60">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentSlide(idx);
            }}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentSlide
                ? 'w-5 sm:w-6 bg-[#E11A22]'
                : 'w-1.5 sm:w-2 bg-stone-300 hover:bg-stone-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
