import React from 'react';

export const DceCrest: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path
      d="M32 4L56 12V30C56 45.5 45.6 56.2 32 60C18.4 56.2 8 45.5 8 30V12L32 4Z"
      fill="#0F172A"
      stroke="#CBD5E1"
      strokeWidth="2"
    />
    {/* Tri-Service Top Accent Band */}
    <path d="M13 15.5L25.5 11.4V20H13V15.5Z" fill="#D91E27" />
    <path d="M25.5 11.4L32 9.2L38.5 11.4V20H25.5V11.4Z" fill="#002D62" />
    <path d="M38.5 11.4L51 15.5V20H38.5V11.4Z" fill="#5EB6E4" />
    {/* Inner Star / Compass */}
    <path
      d="M32 23L34.9 31.2L43.5 31.4L36.7 36.6L39.1 45L32 40.1L24.9 45L27.3 36.6L20.5 31.4L29.1 31.2L32 23Z"
      fill="#F97316"
    />
    <circle cx="32" cy="35" r="3" fill="#FFFFFF" />
  </svg>
);

export const TriServiceStripe: React.FC<{ heightClass?: string }> = ({ heightClass = 'h-3' }) => (
  <div className={`w-full grid grid-cols-3 ${heightClass}`} aria-hidden="true">
    <div className="bg-[#D91E27]" />
    <div className="bg-[#002D62]" />
    <div className="bg-[#5EB6E4]" />
  </div>
);
