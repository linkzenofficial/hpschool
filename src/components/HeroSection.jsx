import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  Users, 
  Award,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1920&q=85",
    badge: "Welcome to Horizon Public School, Barpeta",
    title: "Building Bright Futures,",
    highlight: "Inspiring Young Minds.",
    subtitle: "A Residential cum Day Boarding English Medium School",
    tagline: "Empowering children with academic excellence, moral values, and 21st-century leadership skills in Assam."
  },
  {
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1920&q=85",
    badge: "Smart Education & Holistic Pedagogy",
    title: "Experiential Learning &",
    highlight: "Advanced Smart Labs.",
    subtitle: "CBSE Aligned Curriculum Framework",
    tagline: "Interactive digital classrooms, modern robotics, AI coding, and comprehensive science laboratories."
  },
  {
    image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1920&q=85",
    badge: "Secure Residential & Day Boarding",
    title: "A Home Away From Home,",
    highlight: "Safe & Nurturing.",
    subtitle: "Garia Chatala, Barpeta, Assam – 781312",
    tagline: "Separate hygienic hostels for boys and girls, nutritious meals, sports coaching, and 24/7 pastoral care."
  }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { openAdmissionModal, schoolInfo } = useSchool();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <section id="home" className="relative w-full min-h-[640px] lg:min-h-[720px] bg-navy-950 overflow-hidden flex flex-col justify-between">
      
      {/* Background Slideshow with Smooth Crossfade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
          >
            {/* Multi-layered Royal Blue Dark Overlay for crisp contrast and readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative Gold Accent Elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-royal-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">

          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-500/20 to-royal-800/40 border border-gold-400/40 px-4 py-1.5 rounded-full text-gold-300 text-xs sm:text-sm font-semibold mb-6 backdrop-blur-md shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>{heroSlides[currentSlide].badge}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400"></span>
            <span className="text-white font-bold">Estd. 2026</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-wide"
          >
            {heroSlides[currentSlide].title} <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-500">
              {heroSlides[currentSlide].highlight}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.div 
            key={`sub-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 flex items-center space-x-2 text-slate-200 font-semibold text-lg sm:text-xl"
          >
            <span className="w-8 h-0.5 bg-gold-400 inline-block"></span>
            <span>{heroSlides[currentSlide].subtitle}</span>
          </motion.div>

          {/* Description */}
          <motion.p 
            key={`desc-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed"
          >
            {heroSlides[currentSlide].tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={openAdmissionModal}
              className="relative group overflow-hidden bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 text-navy-950 font-extrabold px-7 py-4 rounded-xl shadow-gold hover:shadow-2xl transition transform hover:-translate-y-0.5 text-sm sm:text-base flex items-center space-x-3"
            >
              <GraduationCap className="w-5 h-5 text-navy-950" />
              <span>Apply for Admission</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            </button>

            <a
              href="#about"
              onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="bg-navy-900/80 hover:bg-navy-800 text-white font-bold px-7 py-4 rounded-xl border border-slate-600/60 hover:border-gold-400/60 transition backdrop-blur-md text-sm sm:text-base flex items-center space-x-2 cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-gold-400" />
              <span>Explore Our School</span>
            </a>
          </motion.div>

          {/* Key Assurance Badges */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-300">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>24/7 CCTV &amp; Guarded Residential Campus</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-gold-400" />
              <span>Qualified CBSE Educators &amp; Mentors</span>
            </div>
          </div>

        </div>
      </div>

      {/* Slider Nav Arrows */}
      <div className="absolute right-6 bottom-28 hidden lg:flex items-center space-x-2 z-20">
        <button
          onClick={prevSlide}
          className="p-3 rounded-full bg-navy-900/80 border border-slate-700 text-white hover:text-gold-400 hover:border-gold-400 transition"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="p-3 rounded-full bg-navy-900/80 border border-slate-700 text-white hover:text-gold-400 hover:border-gold-400 transition"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Floating Statistics Highlight Bar */}
      <div className="relative z-20 bg-navy-900/90 backdrop-blur-md border-t border-gold-500/20 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="p-3">
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-gold-400">
                2026
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                Estd. Foundation Year
              </div>
            </div>

            <div className="p-3 border-l border-slate-800">
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                100%
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                Dedicated Care &amp; Safety
              </div>
            </div>

            <div className="p-3 border-l border-slate-800">
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-gold-400">
                24+
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                Smart Digital Classrooms
              </div>
            </div>

            <div className="p-3 border-l border-slate-800">
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                5+ Acres
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                Lush Green Campus &amp; Arena
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

