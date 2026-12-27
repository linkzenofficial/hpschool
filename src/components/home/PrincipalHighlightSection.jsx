import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Quote, ArrowRight, GraduationCap } from 'lucide-react';
import { api } from '../../services/api';
import { AvatarFallback } from '../ui/AvatarOrImage';
import { truncateText } from '../../utils/formatters';

export default function PrincipalHighlightSection() {
  const [principal, setPrincipal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getPrincipal()
      .then((data) => setPrincipal(data))
      .catch(() => setPrincipal(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 animate-pulse grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 h-72 bg-slate-200 rounded-2xl" />
            <div className="lg:col-span-8 space-y-4">
              <div className="h-5 w-40 bg-slate-200 rounded-full" />
              <div className="h-8 w-64 bg-slate-200 rounded-lg" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-5/6 bg-slate-100 rounded" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!principal) {
    return null;
  }

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-premium overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-4 bg-gradient-to-br from-navy-900 to-navy-950 p-8 flex flex-col items-center justify-center text-center text-white">
            <div className="p-1.5 rounded-2xl bg-gradient-to-tr from-gold-400 to-amber-500 shadow-lg mb-5">
              <AvatarFallback
                src={principal.photo_url}
                name={principal.name}
                roundedClass="rounded-2xl"
                className="w-48 h-56 sm:w-52 sm:h-60 border-2 border-white/80"
                textClassName="text-4xl"
              />
            </div>
            <h3 className="font-heading text-xl font-bold text-white">
              {principal.name}
            </h3>
            {principal.qualification && (
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{principal.qualification}</span>
              </p>
            )}
          </div>

          <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-700 bg-gold-100 px-3 py-1 rounded-full self-start">
              <Quote className="w-3.5 h-3.5" />
              <span>{principal.page_title || "Principal's Desk"}</span>
            </span>

            <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-extrabold text-navy-950">
              Message from the Principal
            </h2>

            <p className="mt-4 text-slate-600 text-base leading-relaxed">
              {truncateText(principal.message, 380)}
            </p>

            <div className="mt-6">
              <Link
                to="/leadership"
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold px-5 py-3 rounded-xl text-sm transition shadow-sm"
              >
                <span>Read Full Message &amp; Leadership</span>
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
