'use client';

import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface StoreOffer {
  id: string | number;
  storeLabel: string;
  discountBadge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaCategory: string;
}

const CATEGORY_DEFAULTS = [
  {
    slug: 'personal-care',
    name: 'Personal Care',
    subtitle: 'Daily Hygiene Deals',
    ctaText: 'Shop Personal Care',
    fallbackDiscount: 74,
  },
  {
    slug: 'groceries',
    name: 'Groceries & Staples',
    subtitle: 'Save More Today',
    ctaText: 'Shop Staples',
    fallbackDiscount: 60,
  },
  {
    slug: 'snacks-and-beverages',
    name: 'Snacks & Beverages',
    subtitle: 'Special Offers',
    ctaText: 'Shop Snacks Deals',
    fallbackDiscount: 57,
  },
];

export const StoreOffersSection: React.FC = () => {
  const { products, activeStore, setSelectedCategory } = useApp();

  const storeName = useMemo(() => {
    if (activeStore?.name) {
      return activeStore.name.replace(/\(.*?\)/g, '').trim();
    }
    return 'K MART BARAMATI';
  }, [activeStore]);

  // Compute category-wise offers dynamically according to product discounts
  const storeOffers: StoreOffer[] = useMemo(() => {
    return CATEGORY_DEFAULTS.map((cat) => {
      const catSlugLower = cat.slug.toLowerCase();
      let maxDiscount = cat.fallbackDiscount;

      for (let i = 0; i < (products || []).length; i++) {
        const p = products[i];
        if ((p.category || '').toLowerCase() === catSlugLower) {
          if (p.discountPercent > 0 && p.originalPrice > p.price && p.discountPercent > maxDiscount) {
            maxDiscount = p.discountPercent;
          }
        }
      }

      return {
        id: cat.slug,
        storeLabel: `${storeName.toUpperCase()} • ${cat.name.toUpperCase()}`,
        discountBadge: `${maxDiscount}% OFF*`,
        title: cat.name,
        subtitle: cat.subtitle,
        ctaText: cat.ctaText,
        ctaCategory: cat.slug,
      };
    });
  }, [products, storeName]);

  const handleCta = (category: string) => {
    setSelectedCategory(category);
    const el = document.getElementById('products-section');
    if (el) {
      const navOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + navOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section>
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div>
          <p className="text-xs font-bold text-[#E11A22] uppercase tracking-wider mb-0.5">
            K MART STORES
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] tracking-tight">
            Offers from your nearby stores
          </h2>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {storeOffers.map((offer) => (
          <div
            key={offer.id}
            className="h-full bg-white rounded-2xl border border-gray-200/90 p-5 flex flex-col justify-between gap-3 shadow-2xs hover:shadow-sm transition-shadow relative overflow-hidden group"
          >
            {/* Top Row: Store Label + Discount Badge */}
            <div className="flex items-center justify-between gap-2 z-10">
              <span className="text-[11px] font-bold text-[#E11A22] uppercase tracking-wider truncate">
                {offer.storeLabel}
              </span>
              <span className="shrink-0 bg-[#E11A22] text-white text-[11px] font-black px-2.5 py-1 rounded-full shadow-sm">
                {offer.discountBadge}
              </span>
            </div>

            {/* Content */}
            <div className="space-y-3 text-left z-10">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
                  {offer.title}
                </h3>
                <h4 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
                  {offer.subtitle}
                </h4>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleCta(offer.ctaCategory)}
                  className="bg-[#E11A22] hover:bg-[#c8141b] text-white text-xs font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{offer.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
