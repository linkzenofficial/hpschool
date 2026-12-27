import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  ClipboardCheck,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  GraduationCap,
} from 'lucide-react';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { formatDate } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { ErrorState } from '../components/ui/FeedbackStates';

function StatusBadge({ status }) {
  const normalized = String(status || 'Pending').toLowerCase();
  if (normalized.includes('approve') || normalized.includes('admit')) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold uppercase tracking-wider">
        <CheckCircle2 className="w-4 h-4" />
        <span>{status}</span>
      </span>
    );
  }
  if (normalized.includes('declin') || normalized.includes('reject')) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-xs font-extrabold uppercase tracking-wider">
        <XCircle className="w-4 h-4" />
        <span>{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-xs font-extrabold uppercase tracking-wider">
      <Clock className="w-4 h-4" />
      <span>{status || 'Pending'}</span>
    </span>
  );
}

export default function AdmissionStatusPage() {
  useSeo({
    title: 'Admission Status Tracker',
    description: 'Check the status of your online admission application by reference number.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialRef = searchParams.get('reference_no') || '';

  const [referenceNo, setReferenceNo] = useState(initialRef);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const performLookup = useCallback(async (refValue) => {
    const trimmed = refValue.trim();
    if (!trimmed) {
      setError({ message: 'Please enter your admission reference number.' });
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);
      const data = await api.getAdmissionStatus(trimmed);
      setResult(data);
    } catch (err) {
      setError({ message: err.message, fieldErrors: err.fieldErrors });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialRef) {
      performLookup(initialRef);
    }
  }, [initialRef, performLookup]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = referenceNo.trim();
    if (trimmed) {
      setSearchParams({ reference_no: trimmed });
    }
    performLookup(referenceNo);
  };

  return (
    <div>
      <PageHeader
        badge="Admissions Tracker"
        title="Check Admission Status"
        subtitle="Enter your application reference number to view real-time verification and approval status."
        breadcrumbs={[
          { label: 'Online Admission', to: '/admission' },
          { label: 'Admission Status' },
        ]}
      />

      <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-premium">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={referenceNo}
                onChange={(e) => setReferenceNo(e.target.value)}
                placeholder="Enter Reference No. (e.g. ADM-2026-0001)"
                aria-label="Admission Reference Number"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-bold transition disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <ClipboardCheck className="w-4 h-4 text-gold-400" />
                  <span>Check Status</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <ErrorState
              className="mt-6"
              title="Status Lookup Failed"
              message={error.message}
              fieldErrors={error.fieldErrors}
            />
          )}

          {result && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Reference Number
                  </span>
                  <span className="font-mono text-lg font-extrabold text-navy-950">
                    {result.reference_no || referenceNo}
                  </span>
                </div>
                <StatusBadge status={result.status} />
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Student Name
                  </dt>
                  <dd className="mt-1 font-bold text-navy-950">
                    {result.student_name ||
                      `${result.first_name || ''} ${result.last_name || ''}`.trim() ||
                      '—'}
                  </dd>
                </div>

                <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                  <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Class &amp; Section
                  </dt>
                  <dd className="mt-1 font-bold text-navy-950">
                    {result.class_name || '—'}
                    {result.section_name ? ` (${result.section_name})` : ''}
                  </dd>
                </div>

                {result.apply_date && (
                  <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Applied Date
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-800">
                      {formatDate(result.apply_date)}
                    </dd>
                  </div>
                )}

                {result.guardian_name && (
                  <div className="bg-white rounded-xl p-4 border border-slate-200/80">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Guardian Name
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-800">
                      {result.guardian_name}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>Haven&apos;t submitted an application yet?</span>
            <Link
              to="/admission"
              className="inline-flex items-center gap-1.5 font-bold text-navy-900 hover:text-royal-700"
            >
              <GraduationCap className="w-4 h-4 text-gold-600" />
              <span>Go to Online Admission Form →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
