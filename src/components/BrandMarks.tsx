import React from 'react';

export const DceLogoMark: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <div className={`rounded-xl overflow-hidden bg-black border border-white/15 shrink-0 ${className}`}>
    <img
      src="/assets/dce-logo.jpg"
      alt="Defence Career Expo 2027"
      className="w-full h-full object-contain"
    />
  </div>
);

export const DceAccentStripe: React.FC<{ heightClass?: string }> = ({ heightClass = 'h-1.5' }) => (
  <div className={`w-full grid grid-cols-3 ${heightClass}`} aria-hidden="true">
    <div className="bg-[#cc332e]" />
    <div className="bg-[#ffffff]" />
    <div className="bg-[#252525]" />
  </div>
);
