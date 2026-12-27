import React, { useState } from 'react';
import { Camera, ZoomIn, Sparkles, ChevronRight } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import LightboxModal from './LightboxModal';

const categories = ['All', 'Campus', 'Classrooms', 'Laboratories', 'Library', 'Residential', 'Sports', 'Activities'];

export default function GallerySection() {
  const { gallery } = useSchool();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = gallery.filter(item => {
    if (activeCategory === 'All') return true;
    return item.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevLightbox = () => {
    setLightboxIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
  };
  const nextLightbox = () => {
    setLightboxIndex(prev => (prev + 1) % filteredItems.length);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-amber-50 border border-amber-200 text-gold-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-gold-600" />
            <span>Campus Life &amp; Infrastructure</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            Life at <span className="gold-gradient-text">Horizon Public School</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Take a visual tour through our dynamic classrooms, advanced science and AI labs, lush green campus, and vibrant student activities.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-navy-950 text-gold-400 shadow-md border border-gold-500/40 scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.slice(0, 8).map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl cursor-pointer bg-navy-950 border border-slate-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Top Category Badge */}
              <div className="absolute top-3 left-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-navy-950/80 text-gold-400 border border-gold-400/30 px-2.5 py-1 rounded-md backdrop-blur-sm">
                  {item.category}
                </span>
              </div>

              {/* Center Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                  <ZoomIn className="w-6 h-6" />
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-3 left-3 right-3">
                <h4 className="font-heading text-sm font-bold text-white leading-snug line-clamp-1">
                  {item.title}
                </h4>
                {item.caption && (
                  <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
                    {item.caption}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setActiveCategory('All')}
            className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-navy-950 font-bold px-6 py-3 rounded-xl transition text-sm shadow-sm"
          >
            <span>View All Campus Photographs ({gallery.length} Photos)</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <LightboxModal
          image={filteredItems[lightboxIndex]}
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevLightbox}
          onNext={nextLightbox}
        />
      )}
    </section>
  );
}

