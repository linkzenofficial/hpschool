import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, GraduationCap, IdCard, Sparkles } from 'lucide-react';
import { api } from '../../services/api';
import { useSchool } from '../../context/SchoolContext';
import { SkeletonHero } from '../ui/FeedbackStates';
import { isValidImageUrl } from '../../utils/formatters';

function getAlignmentClasses(position) {
  switch ((position || 'left').toLowerCase()) {
    case 'center':
      return 'items-center text-center mx-auto';
    case 'right':
      return 'items-end text-right ml-auto';
    case 'left':
    default:
      return 'items-start text-left mr-auto';
  }
}

export default function HeroCarousel() {
  const { schoolName, contactInfo, bundleSynced } = useSchool();
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [brokenImages, setBrokenImages] = useState({});

  const fetchSlides = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getSliders();
      const activeSlides = data.filter(
        (s) => s.active === undefined || s.active === true || s.active === 1 || s.active === '1'
      );
      setSlides(activeSlides);
      setCurrent(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSlides();
  }, [fetchSlides]);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (loading) {
    return <SkeletonHero />;
  }

  const displaySlides =
    slides.length > 0
      ? slides
      : [
          {
            id: 'fallback-hero',
            title: `Welcome to ${schoolName}`,
            subtitle:
              bundleSynced === false
                ? `Content syncing soon — Explore Online Admissions and Student Portal services at ${schoolName}, ${
                    contactInfo.address || 'Gariya'
                  }.`
                : `Empowering young minds with excellence, values, and modern education at ${
                    contactInfo.address || 'Gariya'
                  }.`,
            image_url: null,
            position: 'left',
          },
        ];

  const activeSlide = displaySlides[current % displaySlides.length];
  const alignClasses = getAlignmentClasses(activeSlide.position);
  const hasValidImg =
    isValidImageUrl(activeSlide.image_url) && !brokenImages[activeSlide.id];

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + displaySlides.length) % displaySlides.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % displaySlides.length);
  };

  return (
    <section
      aria-label="Featured School Banners"
      className="relative min-h-[440px] sm:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden bg-navy-950 text-white"
    >
      {/* Background image or luxury gradient fallback */}
      {hasValidImg ? (
        <>
          <img
            src={activeSlide.image_url}
            alt={activeSlide.title || schoolName}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onError={() =>
              setBrokenImages((prev) => ({ ...prev, [activeSlide.id]: true }))
            }
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/50" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.22),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.28),transparent_50%)] bg-navy-950" />
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className={`max-w-2xl flex flex-col ${alignClasses}`}>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-gold-500/20 text-gold-300 border border-gold-400/30 mb-4 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>
              {schoolName} • {contactInfo.address || 'Gariya'}
            </span>
          </span>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white drop-shadow-md">
            {activeSlide.title || schoolName}
          </h1>

          {activeSlide.subtitle && (
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {activeSlide.subtitle}
            </p>
          )}

          <div
            className={`mt-8 flex flex-wrap gap-3 ${
              activeSlide.position === 'center'
                ? 'justify-center'
                : activeSlide.position === 'right'
                ? 'justify-end'
                : 'justify-start'
            }`}
          >
            <Link
              to="/admission"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-amber-400 text-navy-950 font-bold px-6 py-3.5 rounded-xl shadow-gold text-sm transition transform hover:-translate-y-0.5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Online Admission</span>
            </Link>
            <Link
              to="/student-portal"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 font-semibold px-6 py-3.5 rounded-xl text-sm transition"
            >
              <IdCard className="w-4 h-4 text-gold-400" />
              <span>Student Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Controls */}
      {displaySlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-navy-950/60 hover:bg-gold-500 text-white hover:text-navy-950 border border-white/20 items-center justify-center backdrop-blur-sm transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-navy-950/60 hover:bg-gold-500 text-white hover:text-navy-950 border border-white/20 items-center justify-center backdrop-blur-sm transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {displaySlides.map((slide, idx) => (
              <button
                key={slide.id ?? idx}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === current
                    ? 'w-8 bg-gold-400'
                    : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
