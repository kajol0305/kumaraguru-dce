import React, { useState } from 'react';
import { ArrowLeft, Image as ImageIcon, X } from 'lucide-react';
import { DceRoute, GALLERY_PHOTOS } from '../data/dceData';

interface GalleryPageProps {
  onNavigate: (route: DceRoute) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  return (
    <div className="animate-page-enter bg-[#252525] text-[#ffffff] min-h-screen pt-24 sm:pt-28 pb-24 lg:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-20 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Front Page</span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>{GALLERY_PHOTOS.length} Event Moments</span>
          </span>
        </div>

        <div>
          <h1 className="text-3xl sm:text-5xl font-black">Gallery</h1>
          <p className="mt-2 text-sm text-white/75 max-w-2xl">
            Moments from Kumaraguru Defence Career Expo — officer sessions, cultural performances, equipment exhibits, and competitions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightboxSrc(src)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 hover:border-[#cc332e] transition-all bg-black"
            >
              <img
                src={src}
                alt="Kumaraguru Defence Career Expo Gallery"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full bg-[#1b1b1b] rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/75 text-[#ffffff] hover:bg-[#cc332e] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSrc}
              alt="Kumaraguru Defence Career Expo"
              className="w-full max-h-[82vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};
