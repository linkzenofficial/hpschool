import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, GraduationCap, Lock, Sparkles } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Academics', href: '#academics' },
  { name: 'Admissions', href: '#admissions' },
  { name: 'Facilities', href: '#facilities' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Notices', href: '#notices' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenAdminModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { openAdmissionModal, schoolInfo } = useSchool();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section on scroll
      const sections = ['home', 'about', 'academics', 'facilities', 'admissions', 'notices', 'gallery', 'contact'];
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(targetId);
    }
  };

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
      isScrolled 
        ? 'bg-navy-950/95 backdrop-blur-md shadow-royal border-b border-gold-500/30 py-2.5' 
        : 'bg-navy-900 border-b border-navy-800 py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* School Brand & Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center space-x-3 group"
          >
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 transition-transform group-hover:scale-105 duration-300">
              <img 
                src="/logo.svg" 
                alt="Horizon Public School Crest" 
                className="w-full h-full object-contain filter drop-shadow-md" 
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-2xl font-bold tracking-wider text-white group-hover:text-gold-400 transition">
                HORIZON <span className="text-gold-400 font-extrabold">PUBLIC SCHOOL</span>
              </span>
              <span className="text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-slate-300 -mt-0.5">
                Residential cum Day Boarding • Barpeta, Assam
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 shadow-md font-bold'
                      : 'text-slate-200 hover:text-white hover:bg-navy-800/80'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={openAdmissionModal}
              className="relative group overflow-hidden bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 text-navy-950 font-bold px-4 py-2.5 rounded-xl shadow-gold hover:shadow-lg transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm flex items-center space-x-2"
            >
              <GraduationCap className="w-4 h-4 text-navy-950" />
              <span>Apply for Admission</span>
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex items-center space-x-2 xl:hidden">
            <button
              onClick={openAdmissionModal}
              className="sm:hidden bg-gold-500 text-navy-950 text-xs font-bold px-3 py-1.5 rounded-lg"
            >
              Apply
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-200 hover:text-white hover:bg-navy-800 transition focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="xl:hidden bg-navy-950 border-b border-gold-500/30 px-4 pt-3 pb-6 animate-fade-in shadow-2xl">
          <div className="space-y-1.5 pt-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block px-4 py-2.5 rounded-xl text-base font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 font-bold'
                      : 'text-slate-200 hover:bg-navy-800 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800 space-y-3">
            <button
              onClick={() => {
                setIsOpen(false);
                openAdmissionModal();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-gold-400 to-amber-500 text-navy-950 font-bold py-3 rounded-xl shadow-md text-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply for Admission (2026-27)</span>
            </button>

            <a
              href={`tel:${schoolInfo.contact}`}
              className="w-full flex items-center justify-center space-x-2 bg-navy-850 hover:bg-navy-800 text-slate-200 font-semibold py-2.5 rounded-xl border border-slate-700 text-sm transition"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span>Call: {schoolInfo.contact}</span>
            </a>

            {onOpenAdminModal && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenAdminModal();
                }}
                className="w-full flex items-center justify-center space-x-2 text-xs text-slate-400 hover:text-gold-400 py-2"
              >
                <Lock className="w-3.5 h-3.5 text-gold-400" />
                <span>Admin Management Portal</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
