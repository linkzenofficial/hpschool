import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  ClipboardCheck,
  IdCard,
  Award,
  ArrowRight,
  BookOpen,
  Users,
  MapPin,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { ENV } from '../config/env';
import HeroCarousel from '../components/home/HeroCarousel';
import LatestNoticesSection from '../components/home/LatestNoticesSection';
import AcademicToppersSection from '../components/home/AcademicToppersSection';
import PrincipalHighlightSection from '../components/home/PrincipalHighlightSection';
import ManagementPreviewSection from '../components/home/ManagementPreviewSection';
import TestimonialsAndFaqSection from '../components/home/TestimonialsAndFaqSection';

const PORTAL_CARDS = [
  {
    title: 'Online Admission',
    description: 'Submit new admission applications with document upload.',
    to: '/admission',
    icon: GraduationCap,
    accent: 'from-gold-400 to-amber-500 text-navy-950',
  },
  {
    title: 'Admission Status',
    description: 'Track application progress using your reference number.',
    to: '/admission-status',
    icon: ClipboardCheck,
    accent: 'from-royal-600 to-royal-800 text-white',
  },
  {
    title: 'Admit Card',
    description: 'View and print your exam admit card and timetable.',
    to: '/admit-card',
    icon: IdCard,
    accent: 'from-navy-800 to-navy-950 text-gold-300',
  },
  {
    title: 'Marksheet Portal',
    description: 'Check subject-wise marks, grades, rank & download PDF.',
    to: '/marksheet',
    icon: Award,
    accent: 'from-emerald-600 to-emerald-800 text-white',
  },
];

export default function HomePage() {
  const { contactInfo } = useSchool();
  const address = contactInfo?.address || ENV.ADDRESS;

  useSeo({
    title: `${address} — Official School Website`,
    description: `${ENV.SCHOOL_NAME}, ${address} — Official website for online admissions, admission status tracking, school notices, academic toppers, teachers & staff directory, photo gallery, admit cards, and marksheets.`,
    keywords: `${ENV.SCHOOL_NAME}, ${ENV.SCHOOL_NAME} ${address}, ${address}, hpschool.in, Online Admission, Admit Card, Marksheet, School Notices, Teachers Directory`,
  });

  return (
    <div>
      <HeroCarousel />

      {/* Quick Portals Strip */}
      <section aria-label="Quick Portals" className="relative z-20 -mt-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PORTAL_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group bg-white rounded-2xl border border-slate-200/90 p-5 shadow-premium hover:shadow-xl hover:border-gold-400 transition flex items-start gap-4"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.accent} flex items-center justify-center flex-shrink-0 shadow-sm`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h2 className="font-sans text-sm font-extrabold text-navy-950 group-hover:text-royal-700 transition">
                      {card.title}
                    </h2>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-gold-600 group-hover:translate-x-0.5 transition flex-shrink-0" />
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <LatestNoticesSection />
      <AcademicToppersSection />
      <PrincipalHighlightSection />
      <ManagementPreviewSection />

      {/* Institutional Overview & Crawlable Internal Links for Search Discovery */}
      <section className="py-14 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-850 text-white p-8 sm:p-10 shadow-royal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-300 bg-gold-500/15 border border-gold-500/30 px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>{ENV.SCHOOL_NAME} • {address}</span>
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                Committed to Holistic Education &amp; Student Success
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {ENV.SCHOOL_NAME} in {address} brings together experienced educators, strong
                academic standards, transparent parent communication, and digital student services—from
                online admissions to examination admit cards and verified marksheets.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                to="/teachers"
                className="flex items-center gap-2.5 p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition"
              >
                <Users className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <div>
                  <span className="block text-sm font-bold text-white">Teachers &amp; Staff</span>
                  <span className="block text-xs text-slate-300">Faculty &amp; departments</span>
                </div>
              </Link>
              <Link
                to="/academics"
                className="flex items-center gap-2.5 p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition"
              >
                <BookOpen className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <div>
                  <span className="block text-sm font-bold text-white">Academic Toppers</span>
                  <span className="block text-xs text-slate-300">Merit &amp; results</span>
                </div>
              </Link>
              <Link
                to="/gallery"
                className="flex items-center gap-2.5 p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition"
              >
                <Award className="w-5 h-5 text-gold-400 flex-shrink-0" />
                <div>
                  <span className="block text-sm font-bold text-white">Campus Gallery</span>
                  <span className="block text-xs text-slate-300">Events &amp; milestones</span>
                </div>
              </Link>
              <Link
                to="/contact"
                className="flex items-center gap-2.5 p-4 rounded-2xl bg-gold-500 hover:bg-gold-400 text-navy-950 transition"
              >
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <div>
                  <span className="block text-sm font-extrabold">Contact School</span>
                  <span className="block text-xs font-semibold">{contactInfo?.phone || ENV.CONTACT_PHONE}</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsAndFaqSection />
    </div>
  );
}
