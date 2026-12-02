'use client';

import React from 'react';
import { Truck, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const FreeDeliveryBannerComponent: React.FC = () => {
  const { maxDeliveryRadiusKm } = useApp();
  const radius = maxDeliveryRadiusKm ?? 5;

  const handleShopNow = () => {
    const elem = document.getElementById('products-section');
    if (elem) {
      const navOffset = -110;
      const y = elem.getBoundingClientRect().top + window.pageYOffset + navOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#07172B] via-[#0A2540] to-[#0F3154] rounded-2xl px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-white shadow-sm border border-[#1E3A5F]">
      {/* Top subtle K MART red-to-blue accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E11A22]/80 to-transparent" />

      {/* Left: Icon + Text */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1 relative z-10">
        
        {/* Delivery Van Icon in K MART Red Container */}
        <div className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 bg-[#E11A22] rounded-xl flex items-center justify-center shadow-md">
          <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] sm:text-[11px] font-semibold text-sky-200 bg-sky-500/15 border border-sky-400/30 px-2.5 py-0.5 rounded-md uppercase tracking-wider inline-flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-sky-300" />
              K MART • जलद घरपोच सेवा
            </span>
          </div>
          <p className="text-sm sm:text-base md:text-lg font-bold text-white leading-tight mt-1">
            दैनंदिन किराणा व घरगुती गरजा थेट आपल्या घरी!
          </p>
          <p className="text-[11px] sm:text-xs text-slate-300 font-normal mt-0.5 truncate">
            K MART स्टोअरपासून {radius} किमी अंतरापर्यंत सुरक्षित, अस्सल व जलद घरपोच डिलिव्हरी.
          </p>
        </div>
      </div>

      {/* Right: Service Details + Button */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0 relative z-10">
        <div className="hidden md:block text-right">
          <p className="text-lg sm:text-xl font-bold text-white leading-none tracking-tight">
            घरपोच सेवा
          </p>
          <p className="text-[10px] sm:text-[11px] text-slate-300 font-medium uppercase tracking-wider mt-1">
            सुरक्षित व तत्पर • ≤ {radius} किमी
          </p>
        </div>
        <button
          type="button"
          onClick={handleShopNow}
          className="bg-[#E11A22] hover:bg-[#c8141b] text-white text-xs sm:text-sm font-semibold px-4 py-2 sm:py-2.5 rounded-xl inline-flex items-center gap-1.5 shadow-md transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          <span>खरेदी सुरू करा</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const FreeDeliveryBanner = React.memo(FreeDeliveryBannerComponent);
