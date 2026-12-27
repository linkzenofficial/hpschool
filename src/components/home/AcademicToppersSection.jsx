import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Award, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { useSchool } from '../../context/SchoolContext';
import { AvatarFallback } from '../ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../ui/FeedbackStates';

export default function AcademicToppersSection() {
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

  const featured = results.slice(0, 8);

  return (
    <section className="py-16 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-royal-800 bg-royal-50 px-3 py-1 rounded-full border border-royal-200">
              <Trophy className="w-3.5 h-3.5 text-gold-600" />
              <span>Academic Excellence</span>
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-4xl font-extrabold text-navy-950">
              Academic Results &amp; Toppers
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Celebrating the dedication and outstanding achievements of our highest-scoring students.
            </p>
          </div>
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-royal-700 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl transition self-start sm:self-auto"
          >
            <span>View Full Results</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <SkeletonGrid
            count={4}
            hasImage={false}
            colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          />
        ) : bundleSynced === false && featured.length === 0 ? (
          <SyncPendingState />
        ) : featured.length === 0 ? (
          <EmptyState
            icon={Award}
            title="Academic toppers coming soon"
            message="Top academic results will be showcased here once published."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((student, idx) => (
              <div
                key={student.id ?? idx}
                className="relative bg-gradient-to-b from-slate-50 to-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm hover:shadow-premium hover:border-gold-400/60 transition"
              >
                {student.rank !== undefined && student.rank !== null && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-navy-900 text-gold-400 text-xs font-bold mb-4">
                    <Award className="w-3.5 h-3.5" />
                    <span>Rank {student.rank}</span>
                  </span>
                )}

                <div className="flex justify-center mb-4">
                  <div className="p-1 rounded-full bg-gradient-to-tr from-gold-400 to-amber-500 shadow-md">
                    <AvatarFallback
                      src={student.photo_url}
                      name={student.student_name}
                      className="w-24 h-24 border-2 border-white"
                      textClassName="text-2xl"
                    />
                  </div>
                </div>

                <h3 className="font-sans text-lg font-bold text-navy-950">
                  {student.student_name}
                </h3>

                {student.percentage !== undefined && student.percentage !== null && (
                  <div className="mt-3 inline-flex items-center px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm font-extrabold">
                    {String(student.percentage).includes('%')
                      ? student.percentage
                      : `${student.percentage}%`}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
