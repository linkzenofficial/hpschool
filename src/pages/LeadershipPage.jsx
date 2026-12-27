import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Quote, GraduationCap, Users, BookOpen } from 'lucide-react';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { sanitizeHtml } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { AvatarFallback } from '../components/ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../components/ui/FeedbackStates';

export default function LeadershipPage() {
  const { bundleSynced } = useSchool();
  const [principal, setPrincipal] = useState(null);
  const [committee, setCommittee] = useState([]);
  const [loadingPrincipal, setLoadingPrincipal] = useState(true);
  const [loadingCommittee, setLoadingCommittee] = useState(true);

  useSeo({
    title: 'Leadership & Governance',
    pageTitle: principal?.page_title,
    description:
      principal?.meta_description ||
      'Principal message and Management Committee of Horizon Public School.',
    keywords: principal?.meta_keyword,
  });

  const loadPrincipal = useCallback(async () => {
    try {
      setLoadingPrincipal(true);
      const data = await api.getPrincipal();
      setPrincipal(data);
    } finally {
      setLoadingPrincipal(false);
    }
  }, []);

  const loadCommittee = useCallback(async () => {
    try {
      setLoadingCommittee(true);
      const data = await api.getManagementCommittee();
      setCommittee(data);
    } finally {
      setLoadingCommittee(false);
    }
  }, []);

  useEffect(() => {
    loadPrincipal();
    loadCommittee();
  }, [loadPrincipal, loadCommittee]);

  return (
    <div>
      <PageHeader
        badge="Leadership"
        title={principal?.page_title || 'Principal & Management Committee'}
        subtitle="Academic visionaries and institutional stewards guiding Horizon Public School."
        breadcrumbs={[
          { label: 'Academics', to: '/academics' },
          { label: 'Leadership' },
        ]}
        actions={
          <Link
            to="/teachers"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold transition"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explore Staff &amp; Teachers Directory</span>
          </Link>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Principal Message Section */}
        <section>
          {loadingPrincipal ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-8 animate-pulse grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 h-72 bg-slate-200 rounded-2xl" />
              <div className="lg:col-span-8 space-y-4">
                <div className="h-6 w-48 bg-slate-200 rounded-lg" />
                <div className="h-4 w-full bg-slate-100 rounded" />
                <div className="h-4 w-5/6 bg-slate-100 rounded" />
              </div>
            </div>
          ) : bundleSynced === false && !principal ? (
            <SyncPendingState title="Principal desk content syncing soon" />
          ) : principal ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-premium overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-4 bg-gradient-to-br from-navy-900 to-navy-950 p-8 flex flex-col items-center justify-center text-center text-white">
                <div className="p-1.5 rounded-2xl bg-gradient-to-tr from-gold-400 to-amber-500 shadow-lg mb-5">
                  <AvatarFallback
                    src={principal.photo_url}
                    name={principal.name}
                    roundedClass="rounded-2xl"
                    className="w-52 h-60 border-2 border-white/80"
                    textClassName="text-4xl"
                  />
                </div>
                <h2 className="font-heading text-xl font-bold text-white">
                  {principal.name}
                </h2>
                {principal.qualification && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300">
                    <GraduationCap className="w-4 h-4" />
                    <span>{principal.qualification}</span>
                  </p>
                )}
              </div>

              <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gold-700 bg-gold-100 px-3 py-1 rounded-full">
                  <Quote className="w-3.5 h-3.5" />
                  <span>From the Principal&apos;s Desk</span>
                </span>

                <div
                  className="mt-5 prose prose-slate max-w-none text-slate-700 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(principal.message),
                  }}
                />
              </div>
            </div>
          ) : null}
        </section>

        {/* Management Committee Grid */}
        <section>
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-royal-800 bg-royal-50 px-3 py-1 rounded-full border border-royal-200">
              Governance
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-navy-950">
              Management Committee
            </h2>
          </div>

          {loadingCommittee ? (
            <SkeletonGrid
              count={4}
              hasImage={false}
              colsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            />
          ) : bundleSynced === false && committee.length === 0 ? (
            <SyncPendingState />
          ) : committee.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No committee members listed"
              message="Management committee profiles will be published here soon."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {committee.map((member, idx) => (
                <div
                  key={member.id ?? idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm hover:shadow-premium transition"
                >
                  <div className="flex justify-center mb-4">
                    <AvatarFallback
                      src={member.photo_url}
                      name={member.name}
                      className="w-28 h-28 border-2 border-gold-400/70 shadow-sm"
                      textClassName="text-2xl"
                    />
                  </div>
                  <h3 className="font-sans text-lg font-bold text-navy-950">
                    {member.name}
                  </h3>
                  {member.designation && (
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-royal-700">
                      {member.designation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
