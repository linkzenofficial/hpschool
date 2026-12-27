import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight, GraduationCap, Lock } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ENV } from '../../config/env';

export default function Footer() {
  const { schoolName, schoolLogo, contactInfo } = useSchool();
  const [logoSrc, setLogoSrc] = useState(schoolLogo);

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'Notices & Events', to: '/news' },
    { label: 'Academic Results', to: '/academics' },
    { label: 'Principal & Management', to: '/leadership' },
    { label: 'Teachers & Staff Directory', to: '/teachers' },
    { label: 'Photo & Video Gallery', to: '/gallery' },
    { label: 'Contact & Location', to: '/contact' },
  ];

  const portalLinks = [
    { label: 'Online Admission Form', to: '/admission' },
    { label: 'Admission Status Tracker', to: '/admission-status' },
    { label: 'Admit Card Lookup', to: '/admit-card' },
    { label: 'Student Marksheet Portal', to: '/marksheet' },
    { label: 'Student Portal Hub', to: '/student-portal' },
  ];

  return (
    <footer className="bg-navy-950 text-slate-300 border-t-2 border-gold-500/40 print:hidden">
      <div className="h-1 w-full bg-gradient-to-r from-royal-600 via-gold-400 to-amber-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* School Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl bg-white/95 p-1 flex items-center justify-center shadow-md flex-shrink-0 overflow-hidden">
                <img
                  src={logoSrc}
                  alt={`${schoolName} Logo`}
                  onError={() => setLogoSrc('/logo.svg')}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-heading text-lg font-bold tracking-wide text-white group-hover:text-gold-400 transition block">
                  {schoolName}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                  {contactInfo.address || 'Gariya'}
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              Dedicated to nurturing academic excellence, disciplined character, and holistic growth
              for every learner at {schoolName}.
            </p>

            <Link
              to="/admission"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-400 to-amber-500 hover:from-gold-300 hover:to-amber-400 text-navy-950 font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-md"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Apply for Admission</span>
            </Link>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold-400">
              Explore School
            </h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-gold-300 transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Student & Admission Portals */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold-400">
              Quick Portals
            </h4>
            <ul className="space-y-2 text-sm">
              {portalLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-gold-300 transition"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={ENV.ADMIN_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-gold-300 transition"
                >
                  <Lock className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                  <span>Admin Login</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info (populated from /contact) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold-400">
              Contact Information
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">{contactInfo.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-slate-200 hover:text-gold-300 font-semibold transition"
                >
                  {contactInfo.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-slate-300 hover:text-gold-300 transition break-all"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {schoolName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/admit-card" className="hover:text-gold-400 transition">
              Admit Card
            </Link>
            <span>•</span>
            <Link to="/marksheet" className="hover:text-gold-400 transition">
              Marksheet
            </Link>
            <span>•</span>
            <Link to="/admission-status" className="hover:text-gold-400 transition">
              Admission Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
