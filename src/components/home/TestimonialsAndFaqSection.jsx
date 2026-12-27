import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MessageSquareHeart,
  HelpCircle,
} from 'lucide-react';
import { api } from '../../services/api';
import { useSchool } from '../../context/SchoolContext';
import { useJsonLd } from '../../hooks/useSeo';
import { AvatarFallback } from '../ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../ui/FeedbackStates';
import { stripHtml } from '../../utils/formatters';

function StarRating({ rank = 5 }) {
  const rating = Math.max(1, Math.min(5, Number(rank) || 5));
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating ? 'text-gold-400 fill-gold-400' : 'text-slate-300'
          }`}
        />
      ))}
    </div>
  );
}

export default function TestimonialsAndFaqSection() {
  const { bundleSynced } = useSchool();
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [loadingFaqs, setLoadingFaqs] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaqId, setOpenFaqId] = useState(null);

  const loadTestimonials = useCallback(async () => {
    try {
      setLoadingTestimonials(true);
      const data = await api.getTestimonials();
      setTestimonials(data);
      setActiveSlide(0);
    } finally {
      setLoadingTestimonials(false);
    }
  }, []);

  const loadFaqs = useCallback(async () => {
    try {
      setLoadingFaqs(true);
      const data = await api.getFaqs();
      setFaqs(data);
      if (data.length > 0) {
        setOpenFaqId(data[0].id ?? 0);
      }
    } finally {
      setLoadingFaqs(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
    loadFaqs();
  }, [loadTestimonials, loadFaqs]);

  const currentTestimonial =
    testimonials.length > 0 ? testimonials[activeSlide % testimonials.length] : null;

  const faqSchema = useMemo(() => {
    if (!faqs || faqs.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs
        .filter((f) => f.title && f.description)
        .map((f) => ({
          '@type': 'Question',
          name: stripHtml(f.title),
          acceptedAnswer: {
            '@type': 'Answer',
            text: stripHtml(f.description),
          },
        })),
    };
  }, [faqs]);

  useJsonLd('home-faq', faqSchema);

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Testimonials Carousel */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700 bg-gold-100 px-3 py-1 rounded-full">
                Community Voices
              </span>
              <h2 className="mt-3 font-heading text-2xl sm:text-4xl font-extrabold text-navy-950">
                Parent &amp; Student Testimonials
              </h2>
            </div>

            {testimonials.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide(
                      (prev) => (prev - 1 + testimonials.length) % testimonials.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-navy-900 flex items-center justify-center text-navy-900 transition shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % testimonials.length)
                  }
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-navy-900 flex items-center justify-center text-navy-900 transition shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {loadingTestimonials ? (
            <SkeletonGrid count={2} hasImage={false} colsClass="grid-cols-1 md:grid-cols-2" />
          ) : bundleSynced === false && !currentTestimonial ? (
            <SyncPendingState />
          ) : !currentTestimonial ? (
            <EmptyState
              icon={MessageSquareHeart}
              title="No testimonials yet"
              message="Parent and alumni stories will appear here soon."
            />
          ) : (
            <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-10 shadow-royal relative overflow-hidden">
              <Quote className="w-16 h-16 text-gold-500/15 absolute top-6 right-8 pointer-events-none" />
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <AvatarFallback
                  src={currentTestimonial.image_url}
                  name={currentTestimonial.name}
                  surname={currentTestimonial.surname}
                  className="w-20 h-20 border-2 border-gold-400"
                  textClassName="text-xl"
                />
                <div className="flex-1">
                  <StarRating rank={currentTestimonial.rank} />
                  <p className="mt-3 text-base sm:text-lg text-slate-100 leading-relaxed italic">
                    “{stripHtml(currentTestimonial.description)}”
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-white text-base">
                        {currentTestimonial.name}
                      </div>
                      {currentTestimonial.surname && (
                        <div className="text-xs text-gold-300 font-medium">
                          {currentTestimonial.surname}
                        </div>
                      )}
                    </div>

                    {testimonials.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        {testimonials.map((t, idx) => (
                          <button
                            key={t.id ?? idx}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            aria-label={`View testimonial ${idx + 1}`}
                            className={`h-2 rounded-full transition-all ${
                              idx === activeSlide
                                ? 'w-6 bg-gold-400'
                                : 'w-2 bg-slate-600 hover:bg-slate-400'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FAQ Accordion */}
        <div>
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-royal-800 bg-royal-50 px-3 py-1 rounded-full border border-royal-200">
              Helpful Answers
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-4xl font-extrabold text-navy-950">
              Frequently Asked Questions
            </h2>
          </div>

          {loadingFaqs ? (
            <SkeletonGrid count={2} hasImage={false} colsClass="grid-cols-1" />
          ) : bundleSynced === false && faqs.length === 0 ? (
            <SyncPendingState />
          ) : faqs.length === 0 ? (
            <EmptyState
              icon={HelpCircle}
              title="No FAQs available"
              message="Frequently asked questions will appear here soon."
            />
          ) : (
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const faqKey = faq.id ?? idx;
                const isOpen = openFaqId === faqKey;
                return (
                  <div
                    key={faqKey}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faqKey)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faqKey}`}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition"
                    >
                      <span className="font-sans text-sm sm:text-base font-bold text-navy-950">
                        {faq.title}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gold-600 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faqKey}`}
                        className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100"
                      >
                        {stripHtml(faq.description)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
