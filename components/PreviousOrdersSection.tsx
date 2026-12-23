'use client';

import React, { useMemo } from 'react';
import { History, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { ProductCard } from './ProductCard';

export const PreviousOrdersSection: React.FC = () => {
  const { orders, products, setIsOrdersModalOpen } = useApp();

  // Only show to returning customers with at least 1 valid past order
  const previousProducts = useMemo(() => {
    if (!orders || orders.length === 0) return [];
    const validOrders = orders.filter(
      (o) => o.status !== 'CANCELLED' && o.status !== 'FAILED'
    );
    if (validOrders.length === 0) return [];

    const productById = new Map<string, Product>();
    for (const p of products) {
      productById.set(p.id, p);
    }

    const seen = new Set<string>();
    const list: Product[] = [];

    for (const order of validOrders) {
      for (const item of order.items || []) {
        const prodId = item.product?.id;
        if (!prodId || seen.has(prodId)) continue;
        // Strictly match against the assigned store's live in-stock products (with valid images)
        const liveProduct = productById.get(prodId);
        if (!liveProduct || !liveProduct.image) continue;
        seen.add(prodId);
        list.push(liveProduct);
        if (list.length >= 10) return list;
      }
    }
    return list;
  }, [orders, products]);

  // Do not render for new customers or if no previously ordered products exist
  if (previousProducts.length === 0) return null;

  return (
    <section id="previous-orders-section" className="pt-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-[#E11A22]" />
          <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] tracking-tight">
            Previously Ordered Products
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setIsOrdersModalOpen(true)}
          className="text-xs font-bold text-[#E11A22] hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          <span>View Orders</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex gap-3 sm:gap-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-2">
        {previousProducts.map((product) => (
          <div key={`prev-${product.id}`} className="shrink-0 w-44 sm:w-48 flex [&>*]:w-full">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};
