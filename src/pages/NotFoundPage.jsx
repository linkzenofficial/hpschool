import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';

export default function NotFoundPage() {
  useSeo({
    title: 'Page Not Found',
    robots: 'noindex, nofollow',
  });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto text-center">
      <span className="inline-block px-3.5 py-1 rounded-full bg-gold-100 text-gold-800 text-xs font-extrabold uppercase tracking-widest">
        404 • Not Found
      </span>
      <h1 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold text-navy-950">
        Page Could Not Be Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-slate-600">
        The page you requested may have moved or does not exist. Use the navigation above or return home.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-bold transition"
        >
          <Home className="w-4 h-4 text-gold-400" />
          <span>Go to Home</span>
        </Link>
        <Link
          to="/student-portal"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-navy-900 text-sm font-bold transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Student Portal</span>
        </Link>
      </div>
    </section>
  );
}
