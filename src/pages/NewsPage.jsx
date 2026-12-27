import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Search,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Bell,
  X,
  RotateCcw,
} from 'lucide-react';
import { api } from '../services/api';
import { useSeo, useJsonLd } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { ENV } from '../config/env';
import { formatDate, sanitizeHtml, truncateText } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { MediaImage } from '../components/ui/AvatarOrImage';
import { SkeletonGrid, EmptyState, SyncPendingState } from '../components/ui/FeedbackStates';

function AttachmentButton({ item }) {
  const isFile = item.attachment_type === 'file' && item.attachment_file_url;
  const isLink = item.attachment_type === 'link' && item.attachment_link;

  if (isFile) {
    return (
      <a
        href={item.attachment_file_url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition shadow-sm"
      >
        <Download className="w-3.5 h-3.5 text-gold-400" />
        <span>{item.attachment_name || 'Download File'}</span>
      </a>
    );
  }

  if (isLink) {
    return (
      <a
        href={item.attachment_link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-royal-700 hover:bg-royal-800 text-white text-xs font-bold transition shadow-sm"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        <span>Open Link</span>
      </a>
    );
  }

  if (item.attachment_type !== 'none' && item.action_url) {
    return (
      <a
        href={item.action_url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-bold transition shadow-sm"
      >
        <ExternalLink className="w-3.5 h-3.5 text-gold-400" />
        <span>{item.attachment_name || 'View Attachment'}</span>
      </a>
    );
  }

  return null;
}

export default function NewsPage() {
  useSeo({
    title: 'Notices & Announcements',
    description: `Official school notifications, exam circulars, holiday notices, and announcements from ${ENV.SCHOOL_NAME}, ${ENV.ADDRESS}.`,
    keywords: `${ENV.SCHOOL_NAME} Notices, ${ENV.SCHOOL_NAME} Circulars, ${ENV.ADDRESS} School News, Exam Schedule`,
  });

  const { bundleSynced } = useSchool();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedNotice, setSelectedNotice] = useState(null);

  const newsListSchema = useMemo(() => {
    if (!notices || notices.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${ENV.SCHOOL_NAME} Notices & Announcements`,
      itemListElement: notices.slice(0, 15).map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'NewsArticle',
          headline: item.title,
          datePublished: item.date || undefined,
          description: truncateText(item.description || item.title, 160),
          publisher: {
            '@type': 'School',
            name: ENV.SCHOOL_NAME,
            url: `${ENV.SITE_URL}/`,
          },
        },
      })),
    };
  }, [notices]);

  useJsonLd('news-list', newsListSchema);

  const loadNews = useCallback(async () => {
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
    loadNews();
  }, [loadNews]);

  const filteredNotices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notices.filter((item) => {
      const matchesSearch =
        !q ||
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.description && item.description.toLowerCase().includes(q));
      const matchesDate =
        !dateFilter || (item.date && String(item.date).startsWith(dateFilter));
      return matchesSearch && matchesDate;
    });
  }, [notices, searchQuery, dateFilter]);

  return (
    <div>
      <PageHeader
        badge="Notice Board"
        title="Notifications &amp; Events"
        subtitle="Stay informed with official circulars, academic schedules, attachments, and school announcements."
        breadcrumbs={[{ label: 'Notices' }]}
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Date Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search announcements by title or keyword..."
              aria-label="Search announcements"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:flex-none">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                aria-label="Filter by date"
                className="w-full md:w-48 pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
              />
            </div>

            {(searchQuery || dateFilter) && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDateFilter('');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Notices Grid */}
        {loading ? (
          <SkeletonGrid count={6} />
        ) : bundleSynced === false && notices.length === 0 ? (
          <SyncPendingState />
        ) : filteredNotices.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No matching announcements"
            message={
              searchQuery || dateFilter
                ? 'Try clearing your search or date filter to view all notices.'
                : 'No announcements have been published yet.'
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotices.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-premium transition flex flex-col"
              >
                <MediaImage
                  src={item.image_url}
                  alt={item.title}
                  className="h-48 w-full"
                  fallbackIcon={FileText}
                  fallbackLabel={item.date ? formatDate(item.date) : 'Notice'}
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-semibold text-royal-700 mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date ? formatDate(item.date) : 'Announcement'}</span>
                  </div>

                  <h2 className="font-sans text-lg font-bold text-navy-950">
                    {item.title}
                  </h2>

                  {item.description && (
                    <p className="mt-2 text-sm text-slate-600 line-clamp-3 flex-1">
                      {truncateText(item.description, 160)}
                    </p>
                  )}

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedNotice(item)}
                      className="text-xs font-bold text-navy-900 hover:text-royal-700 transition"
                    >
                      View Details →
                    </button>

                    <AttachmentButton item={item} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Notice Details Modal */}
      {selectedNotice && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <MediaImage
              src={selectedNotice.image_url}
              alt={selectedNotice.title}
              className="h-56 w-full"
              fallbackIcon={FileText}
              fallbackLabel={selectedNotice.date ? formatDate(selectedNotice.date) : 'School Circular'}
            />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-700">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedNotice.date ? formatDate(selectedNotice.date) : 'Announcement'}</span>
                  </span>
                  <h2
                    id="notice-modal-title"
                    className="mt-1 font-heading text-2xl font-bold text-navy-950"
                  >
                    {selectedNotice.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  aria-label="Close notice details"
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selectedNotice.description && (
                <div
                  className="mt-4 prose prose-sm max-w-none text-slate-700 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeHtml(selectedNotice.description),
                  }}
                />
              )}

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <AttachmentButton item={selectedNotice} />
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
