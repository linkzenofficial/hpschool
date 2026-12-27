import React from 'react';
import { AlertTriangle, RefreshCw, Inbox, Clock } from 'lucide-react';

export function SkeletonHero() {
  return (
    <div className="relative h-[440px] sm:h-[520px] w-full bg-navy-950 overflow-hidden animate-pulse">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center space-y-4">
        <div className="h-6 w-44 bg-navy-800 rounded-full" />
        <div className="h-12 w-3/4 max-w-xl bg-navy-800 rounded-xl" />
        <div className="h-5 w-2/3 max-w-lg bg-navy-800 rounded-lg" />
        <div className="flex gap-3 pt-4">
          <div className="h-11 w-36 bg-gold-500/30 rounded-xl" />
          <div className="h-11 w-36 bg-navy-800 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonCard({ hasImage = true }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm animate-pulse">
      {hasImage && <div className="h-44 w-full bg-slate-200" />}
      <div className="p-5 space-y-3">
        <div className="h-3.5 w-24 bg-slate-200 rounded-full" />
        <div className="h-5 w-4/5 bg-slate-200 rounded-lg" />
        <div className="h-3.5 w-full bg-slate-100 rounded" />
        <div className="h-3.5 w-2/3 bg-slate-100 rounded" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 3, colsClass = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3', hasImage = true }) {
  return (
    <div className={`grid gap-6 ${colsClass}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} hasImage={hasImage} />
      ))}
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load content',
  message = 'Something went wrong while communicating with the school server.',
  fieldErrors = null,
  onRetry,
  className = '',
}) {
  return (
    <div
      role="alert"
      className={`rounded-2xl border border-rose-200 bg-rose-50/80 p-6 text-rose-950 shadow-sm ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-sans text-base font-bold text-rose-900">{title}</h3>
          <p className="mt-1 text-sm text-rose-800 leading-relaxed">{message}</p>

          {fieldErrors && Object.keys(fieldErrors).length > 0 && (
            <ul className="mt-3 space-y-1 text-xs text-rose-800 list-disc list-inside bg-white/70 rounded-xl p-3 border border-rose-200/70">
              {Object.entries(fieldErrors).map(([field, errMsg]) => (
                <li key={field}>
                  <span className="font-semibold capitalize">{field.replace(/_/g, ' ')}:</span>{' '}
                  {errMsg}
                </li>
              ))}
            </ul>
          )}

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function EmptyState({
  icon: Icon = Inbox,
  title = 'No records available',
  message = 'There is nothing to display here right now. Please check back soon.',
  action = null,
  className = '',
}) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-sm ${className}`}
    >
      <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="font-sans text-lg font-bold text-navy-900">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function SyncPendingState({
  title = 'Content syncing soon',
  message = 'This section is waiting for the local school content sync (/cms-sync/bundle.json). Please check back shortly.',
  action = null,
  className = '',
}) {
  return (
    <div
      className={`rounded-2xl border border-dashed border-gold-400/70 bg-gold-50/40 p-8 sm:p-10 text-center shadow-sm ${className}`}
    >
      <div className="w-14 h-14 mx-auto rounded-2xl bg-gold-100 text-gold-700 flex items-center justify-center mb-4">
        <Clock className="w-7 h-7" />
      </div>
      <h3 className="font-sans text-lg font-bold text-navy-950">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
