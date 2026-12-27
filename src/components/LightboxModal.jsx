import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

export default function LightboxModal({ image, items, currentIndex, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex items-center justify-center p-4 select-none animate-fade-in"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div 
        className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center space-x-3">
          <span className="text-xs bg-gold-500/20 text-gold-300 border border-gold-400/40 px-3 py-1 rounded-full font-bold">
            {image.category || 'Horizon Campus'}
          </span>
          <span className="text-xs text-slate-400">
            {currentIndex + 1} of {items.length}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition focus:outline-none"
          title="Close (Esc)"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Prev / Next Arrows */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-20 focus:outline-none"
        title="Previous Image (←)"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition z-20 focus:outline-none"
        title="Next Image (→)"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Main Image Container */}
      <div 
        className="relative max-w-5xl max-h-[82vh] flex flex-col items-center justify-center z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.image}
          alt={image.title}
          className="max-h-[72vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain border-2 border-slate-700/60"
        />

        {/* Caption Card */}
        <div className="mt-4 text-center max-w-xl px-4">
          <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
            {image.title}
          </h3>
          {image.caption && (
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {image.caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

