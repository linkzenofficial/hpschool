import React from 'react';
import { Link } from 'react-router-dom';
import { IdCard, Award, ClipboardCheck, ArrowRight, Printer, FileDown } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import PageHeader from '../components/ui/PageHeader';

export default function StudentPortalPage() {
  useSeo({
    title: 'Student Portal',
    description: 'Access your exam Admit Card, Marksheet, PDF downloads, and Admission status.',
  });

  const portals = [
    {
      title: 'Admit Card Lookup',
      description:
        'Select your published exam and enter your Roll No. or Registration No. to view and print your official Admit Card and exam timetable.',
      to: '/admit-card',
      cta: 'Get Admit Card',
      icon: IdCard,
      badge: 'Examinations',
      highlights: ['Live exam schedule', 'Printable Admit Card layout', 'Hall & timing details'],
    },
    {
      title: 'Marksheet & PDF Portal',
      description:
        'Look up your available exams using your Registration No., inspect subject-wise marks, grades, and rank, and download your official PDF marksheet.',
      to: '/marksheet',
      cta: 'View Marksheet',
      icon: Award,
      badge: 'Results & Grades',
      highlights: ['Subject-wise breakdown', 'JSON & formatted HTML views', 'Instant PDF download'],
    },
    {
      title: 'Admission Status Tracker',
      description:
        'Applied online for admission? Enter your Reference Number to check whether your application is Pending, Approved, or Declined.',
      to: '/admission-status',
      cta: 'Track Status',
      icon: ClipboardCheck,
      badge: 'Admissions',
      highlights: ['Real-time verification', 'Class & section info', 'Application date summary'],
    },
  ];

  return (
    <div>
      <PageHeader
        badge="Student Services"
        title="Student &amp; Examination Portal"
        subtitle="Convenient self-service access to admit cards, marksheets, downloadable PDFs, and admission tracking."
        breadcrumbs={[{ label: 'Student Portal' }]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <div
                key={portal.to}
                className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm hover:shadow-premium hover:border-gold-400 transition flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-gold-50 text-gold-800 border border-gold-200 text-[11px] font-bold uppercase tracking-wider">
                    {portal.badge}
                  </span>
                </div>

                <h2 className="font-heading text-xl font-bold text-navy-950">
                  {portal.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {portal.description}
                </p>

                <ul className="mt-5 space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-4">
                  {portal.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={portal.to}
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 px-5 rounded-xl text-sm transition"
                >
                  <span>{portal.cta}</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-navy-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-sans text-base font-bold text-white">
                Print-Ready Admit Cards &amp; PDF Marksheets
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Both portals support clean printing directly from your browser or saving as PDF.
              </p>
            </div>
          </div>
          <Link
            to="/marksheet"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition self-start sm:self-auto flex-shrink-0"
          >
            <FileDown className="w-4 h-4" />
            <span>Download Marksheet PDF</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
