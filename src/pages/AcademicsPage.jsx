import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Award, Users, BookOpen, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import PageHeader from '../components/ui/PageHeader';
import { AvatarFallback } from '../components/ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../components/ui/FeedbackStates';

export default function AcademicsPage() {
  useSeo({
    title: 'Academic Results & Honors',
    description: 'Academic toppers, results, and links to leadership and faculty.',
  });

  const { bundleSynced } = useSchool();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadResults = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getAcademicResults();
      setResults(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  return (
    <div>
      <PageHeader
        badge="Academics"
        title="Academic Results &amp; Toppers"
        subtitle="Recognizing stellar board and annual examination achievers at Horizon Public School."
        breadcrumbs={[{ label: 'Academics & Results' }]}
        actions={
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/leadership"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition"
            >
              <Users className="w-4 h-4 text-gold-400" />
              <span>Principal &amp; Committee</span>
            </Link>
            <Link
              to="/teachers"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Staff &amp; Teachers Directory</span>
            </Link>
          </div>
        }
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <SkeletonGrid
            count={8}
            hasImage={false}
            colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          />
        ) : bundleSynced === false && results.length === 0 ? (
          <SyncPendingState />
        ) : results.length === 0 ? (
          <EmptyState
            icon={Trophy}
            title="No academic results published yet"
            message="Toppers and academic merit lists will appear here once published."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((student, idx) => (
              <div
                key={student.id ?? idx}
                className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm hover:shadow-premium hover:border-gold-400 transition"
              >
                {student.rank !== undefined && student.rank !== null && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-navy-900 text-gold-400 text-xs font-bold mb-4">
                    <Award className="w-3.5 h-3.5" />
                    <span>Rank {student.rank}</span>
                  </span>
                )}

                <div className="flex justify-center mb-4">
                  <div className="p-1 rounded-full bg-gradient-to-tr from-gold-400 to-amber-500 shadow">
                    <AvatarFallback
                      src={student.photo_url}
                      name={student.student_name}
                      className="w-24 h-24 border-2 border-white"
                      textClassName="text-2xl"
                    />
                  </div>
                </div>

                <h2 className="font-sans text-lg font-bold text-navy-950">
                  {student.student_name}
                </h2>

                {student.percentage !== undefined && student.percentage !== null && (
                  <div className="mt-3 inline-flex items-center px-4 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm font-extrabold">
                    {String(student.percentage).includes('%')
                      ? student.percentage
                      : `${student.percentage}%`}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Quick cross-links */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/leadership"
            className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-between gap-4 hover:border-gold-400 hover:shadow-md transition"
          >
            <div>
              <h3 className="font-heading text-lg font-bold text-navy-950">
                Principal &amp; Management Committee
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Read the Principal&apos;s full message and meet our governance team.
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-gold-600 flex-shrink-0" />
          </Link>

          <Link
            to="/teachers"
            className="bg-white rounded-2xl border border-slate-200 p-6 flex items-center justify-between gap-4 hover:border-gold-400 hover:shadow-md transition"
          >
            <div>
              <h3 className="font-heading text-lg font-bold text-navy-950">
                Staff &amp; Teachers Directory
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Browse educators and school staff by role, department, and experience.
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-gold-600 flex-shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
}
