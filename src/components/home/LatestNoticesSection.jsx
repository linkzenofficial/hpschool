import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  Calendar,
  Paperclip,
  ExternalLink,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { api } from '../../services/api';
import { useSchool } from '../../context/SchoolContext';
import { formatDate, truncateText } from '../../utils/formatters';
import { MediaImage } from '../ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../ui/FeedbackStates';

export default function LatestNoticesSection() {
  const { bundleSynced } = useSchool();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotices = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getNews();
      const published = data
        .filter((item) => item.show_web === undefined || Number(item.show_web) === 1)
        .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
      setNotices(published);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotices();
  }, [loadNotices]);

  const topNotices = notices.slice(0, 6);

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Live ticker strip when notices exist */}
        {!loading && topNotices.length > 0 && (
          <div className="mb-10 rounded-2xl bg-navy-900 text-white p-3.5 sm:px-5 flex items-center gap-3 shadow-md border border-navy-800">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gold-500 text-navy-950 text-[11px] font-extrabold uppercase tracking-wider flex-shrink-0">
              <Bell className="w-3.5 h-3.5" />
              <span>Latest</span>
            </span>
            <div className="flex-1 min-w-0 flex items-center justify-between gap-4">
              <Link
                to="/news"
                className="text-xs sm:text-sm font-medium text-slate-100 hover:text-gold-300 truncate transition"
              >
                {topNotices[0].title}
                {topNotices[0].date ? ` (${formatDate(topNotices[0].date)})` : ''}
              </Link>
              <Link
                to="/news"
                className="text-xs font-bold text-gold-400 hover:text-gold-300 whitespace-nowrap flex items-center gap-1"
              >
                <span>Notice Board</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-700 bg-gold-100 px-3 py-1 rounded-full">
              Announcements &amp; Events
            </span>
            <h2 className="mt-3 font-heading text-2xl sm:text-4xl font-extrabold text-navy-950">
              Latest Notifications
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Stay updated with official circulars, exam schedules, holidays, and school events.
            </p>
          </div>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-royal-700 bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm transition self-start sm:self-auto"
          >
            <span>All Notices</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <SkeletonGrid count={3} />
        ) : bundleSynced === false && topNotices.length === 0 ? (
          <SyncPendingState />
        ) : topNotices.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notifications published yet"
            message="New school circulars and announcements will appear here once published."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topNotices.map((item) => {
              const hasFile =
                item.attachment_type === 'file' && item.attachment_file_url;
              const hasLink =
                item.attachment_type === 'link' && item.attachment_link;
              const attachmentHref = hasFile
                ? item.attachment_file_url
                : hasLink
                ? item.attachment_link
                : item.action_url;

              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-premium transition flex flex-col"
                >
                  <MediaImage
                    src={item.image_url}
                    alt={item.title}
                    className="h-44 w-full"
                    fallbackIcon={FileText}
                    fallbackLabel={item.date ? formatDate(item.date) : 'School Notice'}
                  />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                      <span className="inline-flex items-center gap-1 font-medium text-royal-700">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date ? formatDate(item.date) : 'Recent'}</span>
                      </span>
                      {(hasFile || hasLink || attachmentHref) && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                          <Paperclip className="w-3 h-3" />
                          <span>{hasFile ? 'Attachment' : 'Link'}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-sans text-lg font-bold text-navy-950 line-clamp-2">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3 flex-1">
                        {truncateText(item.description, 140)}
                      </p>
                    )}

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        to="/news"
                        className="text-xs font-bold text-navy-900 hover:text-royal-700 inline-flex items-center gap-1"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      {attachmentHref && (
                        <a
                          href={attachmentHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-royal-700 hover:text-royal-900"
                        >
                          <span>
                            {hasFile
                              ? item.attachment_name || 'Download File'
                              : 'Open Link'}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
