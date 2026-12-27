import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronDown, Phone, Lock } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ENV } from '../../config/env';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Notices', to: '/news' },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'Academic Results & Toppers', to: '/academics' },
      { label: 'Principal & Management', to: '/leadership' },
      { label: 'Teachers & Staff Directory', to: '/teachers' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  {
    label: 'Admissions',
    to: '/admission',
    children: [
      { label: 'Apply Online', to: '/admission' },
      { label: 'Track Admission Status', to: '/admission-status' },
    ],
  },
  {
    label: 'Student Portal',
    to: '/student-portal',
    children: [
      { label: 'Portal Overview', to: '/student-portal' },
      { label: 'Admit Card Lookup', to: '/admit-card' },
      { label: 'Marksheet & PDF', to: '/marksheet' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { schoolName, schoolLogo, contactInfo } = useSchool();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [logoSrc, setLogoSrc] = useState(schoolLogo);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isGroupActive = (item) => {
    if (item.children) {
      return item.children.some((c) => location.pathname === c.to || location.pathname.startsWith(`${c.to}/`));
    }
    if (item.end) return location.pathname === item.to;
    return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 print:hidden ${
        isScrolled
          ? 'bg-navy-950/95 backdrop-blur-md shadow-royal border-b border-gold-500/30 py-2.5'
          : 'bg-navy-900 border-b border-navy-800 py-3'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/95 p-1 flex items-center justify-center shadow-md flex-shrink-0 overflow-hidden">
              <img
                src={logoSrc}
                alt={`${schoolName} Logo`}
                onError={() => setLogoSrc('/logo.svg')}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-shrink-0">
              <span className="font-heading text-sm sm:text-base lg:text-lg font-bold tracking-wide text-white group-hover:text-gold-400 transition block whitespace-nowrap leading-tight">
                {schoolName}
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-slate-300 block whitespace-nowrap">
                {contactInfo.address || 'Gariya'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isGroupActive(item);
              if (!item.children) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.end}
                    className={`px-2.5 2xl:px-3 py-2 rounded-lg text-[13px] 2xl:text-sm font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-gold-500 text-navy-950 shadow-sm font-bold'
                        : 'text-slate-200 hover:text-white hover:bg-navy-800/80'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                    }
                    aria-expanded={openDropdown === item.label}
                    className={`inline-flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-lg text-[13px] 2xl:text-sm font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-gold-500 text-navy-950 shadow-sm font-bold'
                        : 'text-slate-200 hover:text-white hover:bg-navy-800/80'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                  </button>

                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                      <div className="bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 overflow-hidden">
                        {item.children.map((sub) => (
                          <NavLink
                            key={sub.to}
                            to={sub.to}
                            className={({ isActive }) =>
                              `block px-4 py-2.5 text-sm font-medium transition ${
                                isActive
                                  ? 'bg-gold-50 text-navy-950 font-bold border-l-4 border-gold-500'
                                  : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Apply CTA + Login + Mobile Toggle */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href={ENV.ADMIN_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 bg-navy-850 hover:bg-navy-800 text-slate-100 hover:text-gold-400 border border-slate-700 hover:border-gold-500/50 font-semibold px-3 py-2 rounded-xl text-xs xl:text-[13px] whitespace-nowrap transition"
            >
              <Lock className="w-3.5 h-3.5 text-gold-400" />
              <span>Login</span>
            </a>

            <Link
              to="/admission"
              className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-amber-400 text-navy-950 font-bold px-3.5 py-2 rounded-xl shadow-gold text-xs xl:text-[13px] whitespace-nowrap transition transform hover:-translate-y-0.5"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply Now</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden p-2 rounded-xl text-slate-200 hover:text-white hover:bg-navy-800 transition focus:outline-none focus:ring-2 focus:ring-gold-400"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-navy-950 border-t border-navy-800 px-4 pt-3 pb-6 shadow-2xl max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                        isActive
                          ? 'bg-gold-500 text-navy-950 font-bold'
                          : 'text-slate-200 hover:bg-navy-800 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.label} className="pt-1">
                  <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-400">
                    {item.label}
                  </div>
                  <div className="space-y-1 pl-2">
                    {item.children.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        className={({ isActive }) =>
                          `block px-4 py-2 rounded-xl text-sm font-medium transition ${
                            isActive
                              ? 'bg-gold-500 text-navy-950 font-bold'
                              : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                          }`
                        }
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-slate-800 space-y-2.5">
            <Link
              to="/admission"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold-400 to-amber-500 text-navy-950 font-bold py-3 rounded-xl shadow-md text-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply Now</span>
            </Link>
            <a
              href={ENV.ADMIN_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-slate-100 hover:text-gold-400 font-semibold py-2.5 rounded-xl border border-slate-700 text-sm transition"
            >
              <Lock className="w-4 h-4 text-gold-400" />
              <span>Admin Login</span>
            </a>
            <a
              href={`tel:${contactInfo.phone}`}
              className="w-full flex items-center justify-center gap-2 bg-navy-850 text-slate-200 font-semibold py-2.5 rounded-xl border border-slate-700 text-sm"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span>Call {contactInfo.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
