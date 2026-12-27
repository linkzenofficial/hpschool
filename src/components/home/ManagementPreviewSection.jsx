import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { useSchool } from '../../context/SchoolContext';
import { AvatarFallback } from '../ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../ui/FeedbackStates';

export default function ManagementPreviewSection() {
  const { bundleSynced } = useSchool();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCommittee = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getManagementCommittee();
      setMembers(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCommittee();
  }, [loadCommittee]);

  const preview = members.slice(0, 4);

  return (
    <section className="py-16 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-royal-800 bg-royal-50 px-3 py-1 rounded-full border border-royal-200">
              Governance &amp; Stewardship
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-4xl font-extrabold text-navy-950">
              Management Committee
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Guided by committed educators and community leaders dedicated to institutional excellence.
            </p>
          </div>
          <Link
            to="/leadership"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-royal-700 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl transition self-start sm:self-auto"
          >
            <span>All Leadership &amp; Faculty</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <SkeletonGrid
            count={4}
            hasImage={false}
            colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          />
        ) : bundleSynced === false && preview.length === 0 ? (
          <SyncPendingState />
        ) : preview.length === 0 ? (
          <EmptyState
            icon={Users}
            title="Committee profiles not yet listed"
            message="Management committee member details will appear here soon."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {preview.map((member, idx) => (
              <div
                key={member.id ?? idx}
                className="bg-slate-50/70 rounded-2xl border border-slate-200 p-6 text-center hover:bg-white hover:shadow-premium transition"
              >
                <div className="flex justify-center mb-4">
                  <AvatarFallback
                    src={member.photo_url}
                    name={member.name}
                    className="w-24 h-24 border-2 border-gold-400/70 shadow-sm"
                    textClassName="text-xl"
                  />
                </div>
                <h3 className="font-sans text-base font-bold text-navy-950">
                  {member.name}
                </h3>
                {member.designation && (
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-royal-700">
                    {member.designation}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
