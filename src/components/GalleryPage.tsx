import React, { useState } from 'react';
import { ArrowLeft, Image as ImageIcon, X } from 'lucide-react';
import { DceRoute, GALLERY_PHOTOS } from '../data/dceData';

interface GalleryPageProps {
  onNavigate: (route: DceRoute) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; caption: string } | null>(null);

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
            <span>2,000+ Footfall Legacy</span>
          </span>
        </div>

        <div>
          <h1 className="text-3xl sm:text-5xl font-black">Moments from Kumaraguru DCE</h1>
          <p className="mt-2 text-sm text-white/75 max-w-2xl">
            Highlights from officer conclaves, Armed Forces weapon &amp; equipment stalls, Drill contingents, and Warfare awards at Kumaraguru Institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxSrc({ src: photo.src, caption: photo.caption })}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 hover:border-[#cc332e] text-left transition-all"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <span className="inline-block px-2 py-0.5 rounded bg-[#cc332e] text-[10px] font-extrabold uppercase mb-1">
                  {photo.tag}
                </span>
                <div className="text-xs font-bold leading-snug">{photo.caption}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-w-4xl w-full bg-[#252525] rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-[#ffffff] hover:bg-[#cc332e] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.caption}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-6 py-4 text-sm font-bold text-[#ffffff] border-t border-white/10">
              {lightboxSrc.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
