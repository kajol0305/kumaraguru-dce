import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DceRoute, GALLERY_PHOTOS } from '../data/dceData';

interface GalleryPageProps {
  onNavigate: (route: DceRoute) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = () => {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setLightboxSrc(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxSrc]);

  return (
    <>
      <header className="band grid-bg">
        <div className="wrap py-14">
          <h1 className="h-page">Gallery</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/75">
            Officer sessions, cultural performances, equipment displays and competitions from previous Defence Career Expos.
          </p>
        </div>
        <div className="h-2 bg-red" />
      </header>

      <div className="wrap columns-2 gap-3 py-10 md:columns-3">
        {GALLERY_PHOTOS.map((src, i) => (
          <button key={src} type="button" onClick={() => setLightboxSrc(src)} className="mb-3 block w-full overflow-hidden rounded-xl" aria-label={`Enlarge photo ${i + 1} of ${GALLERY_PHOTOS.length}`}>
            <img src={src} alt="" loading="lazy" className="w-full transition-opacity hover:opacity-80" />
          </button>
        ))}
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-ink overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-ink text-white hover:bg-red transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSrc}
              alt="Scene from a previous Defence Career Expo"
              className="w-full max-h-[82vh] object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
};
