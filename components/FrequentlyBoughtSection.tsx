'use client';

import React, { useMemo } from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { DealCardSkeleton } from './ProductCardSkeleton';

const FREQUENTLY_BOUGHT_LIMIT = 10;

export const FrequentlyBoughtSection: React.FC = () => {
  const { products, isLoadingProducts } = useApp();

  const frequentProducts = useMemo(() => {
    if (!products || products.length === 0) return [];
    return [...products]
      .sort((a, b) => {
        const salesDiff = (b.salesCount ?? 0) - (a.salesCount ?? 0);
        if (salesDiff !== 0) return salesDiff;
        return (b.popularityScore ?? 0) - (a.popularityScore ?? 0);
      })
      .slice(0, FREQUENTLY_BOUGHT_LIMIT);
  }, [products]);

  if (frequentProducts.length === 0 && !isLoadingProducts) return null;

  return (
    <section id="frequently-bought-section" className="pt-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#E11A22]" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] tracking-tight">
            Frequently Bought
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            const elem = document.getElementById('products-section');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-xs font-bold text-[#E11A22] hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          <span>View All Products</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex gap-3 sm:gap-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-2">
        {isLoadingProducts && products.length === 0
          ? Array.from({ length: 6 }).map((_, idx) => (
              <DealCardSkeleton key={`freq-skeleton-${idx}`} />
            ))
          : frequentProducts.map((product) => (
              <div key={`freq-${product.id}`} className="shrink-0 w-44 sm:w-48 flex [&>*]:w-full">
                <ProductCard product={product} />
              </div>
            ))}
      </div>
    </section>
  );
};
