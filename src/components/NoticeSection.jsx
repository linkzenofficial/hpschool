import React, { useState } from 'react';
import { 
  Bell, 
  Calendar, 
  Clock, 
  MapPin, 
  Download, 
  Pin, 
  Search, 
  ArrowRight, 
  ChevronRight,
  FileText,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

const categories = ['All', 'Admissions', 'Scholarship', 'Academic', 'Hostel', 'Circular'];

export default function NoticeSection() {
  const { notices, events } = useSchool();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadModal, setDownloadModal] = useState(null);

  // Filter notices
  const filteredNotices = notices.filter(item => {
    const matchesCat = selectedCategory === 'All' || item.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleDownload = (notice) => {
    setDownloadModal(notice);
  };

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden" id="notices">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-royal-100 border border-royal-200 text-royal-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-royal-600" />
            <span>Updates &amp; Announcements</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            Notice Board &amp; <span className="gold-gradient-text">School Events</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Stay informed with the latest administrative circulars, examination schedules, upcoming campus events, and academic calendars.
          </p>
        </div>

        {/* 2-Column: Left Notice Board, Right Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (8 cols): Interactive Notice Board */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-premium">
            
            {/* Top Toolbar: Search & Filter Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-gold-600 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-navy-950">Official Circulars</h3>
                  <span className="text-xs text-slate-500">{filteredNotices.length} notices found</span>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search notices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 py-4 border-b border-slate-100">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-navy-950 text-gold-400 shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Notices List */}
            <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto pr-1 mt-2">
              {filteredNotices.length === 0 ? (
                <div className="py-12 text-center text-slate-500 text-sm">
                  No notices matching your search criteria.
                </div>
              ) : (
                filteredNotices.map((notice) => (
                  <div key={notice.id} className="py-5 hover:bg-slate-50/80 p-3 rounded-2xl transition group">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center space-x-2">
                        {notice.isPinned && (
                          <span className="inline-flex items-center space-x-1 bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                            <Pin className="w-3 h-3 text-amber-700" />
                            <span>PINNED</span>
                          </span>
                        )}
                        <span className="text-[11px] font-bold uppercase tracking-wider text-royal-700 bg-royal-50 px-2 py-0.5 rounded">
                          {notice.category}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-slate-600 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        <span>{notice.date}</span>
                      </div>
                    </div>

                    <h4 className="font-heading text-base sm:text-lg font-bold text-navy-950 group-hover:text-royal-700 transition">
                      {notice.title}
                    </h4>

                    {notice.description && (
                      <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed line-clamp-2">
                        {notice.description}
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between pt-2">
                      <button
                        onClick={() => handleDownload(notice)}
                        className="inline-flex items-center space-x-1.5 text-xs font-bold text-royal-700 hover:text-royal-900 bg-royal-50 hover:bg-royal-100 px-3 py-1.5 rounded-lg transition"
                      >
                        <Download className="w-3.5 h-3.5 text-royal-700" />
                        <span>Download Circular / PDF</span>
                      </button>

                      <span className="text-[11px] text-slate-500 font-medium">
                        Horizon Administrative Desk
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-center">
              <span className="text-xs text-slate-500">
                Official notices published by the Academic &amp; Administrative Council, Horizon Public School.
              </span>
            </div>

          </div>

          {/* Right Column (4 cols): Upcoming Events */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-br from-navy-950 to-royal-950 rounded-3xl p-6 sm:p-7 text-white border border-gold-500/30 shadow-royal">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-gold-400" />
                  <h3 className="font-heading text-xl font-bold text-white">Upcoming Events</h3>
                </div>
                <span className="text-xs bg-gold-500/20 text-gold-300 font-bold px-2 py-0.5 rounded-md border border-gold-400/30">
                  Session 2026
                </span>
              </div>

              <div className="space-y-5 mt-5">
                {events.map((evt) => (
                  <div key={evt.id} className="bg-navy-900/90 rounded-2xl p-4 border border-slate-800 hover:border-gold-400/50 transition">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-gold-500 text-navy-950 flex flex-col items-center justify-center font-bold flex-shrink-0 shadow-sm">
                        <span className="text-[10px] uppercase font-bold leading-none">
                          {new Date(evt.date).toLocaleString('default', { month: 'short' })}
                        </span>
                        <span className="text-base font-extrabold leading-tight">
                          {new Date(evt.date).getDate()}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gold-300">
                          {evt.category}
                        </span>
                        <h4 className="font-heading text-sm font-bold text-white leading-snug line-clamp-1">
                          {evt.title}
                        </h4>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2 mt-1">
                      {evt.description}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-gold-400" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-gold-400" />
                        <span className="line-clamp-1 max-w-[110px]">{evt.venue}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                <a
                  href="#admissions"
                  onClick={(e) => { e.preventDefault(); document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="text-xs font-bold text-gold-400 hover:text-gold-300 inline-flex items-center space-x-1 cursor-pointer"
                >
                  <span>Register for Upcoming Events at Admissions Desk →</span>
                </a>
              </div>
            </div>

            {/* School Campus Visiting Hours Box */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6">
              <h4 className="font-heading text-base font-bold text-navy-950 mb-2">
                Campus Visit &amp; Tour Hours
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                Parents are warmly invited to visit our Barpeta campus for personal interactions and campus inspections.
              </p>
              <div className="text-xs font-semibold text-navy-900 space-y-1">
                <div>📅 Monday to Saturday: 8:30 AM – 3:30 PM</div>
                <div>📍 Garia Chatala, Barpeta, Assam – 781312</div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Mock Document Viewer Modal */}
      {downloadModal && (
        <div className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-scale-up">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <FileText className="w-6 h-6 text-royal-600" />
                <h3 className="font-heading text-lg font-bold text-navy-950">
                  Official Document Preview
                </h3>
              </div>
              <button 
                onClick={() => setDownloadModal(null)}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="py-6 space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-royal-700">
                  {downloadModal.category} • Date: {downloadModal.date}
                </span>
                <h4 className="font-heading text-base font-bold text-navy-950 mt-1">
                  {downloadModal.title}
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                  {downloadModal.description || "Official circular issued under the authority of the Principal & Academic Council, Horizon Public School, Barpeta."}
                </p>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800">
                ✓ Document verified by Horizon Public School Office. Ref: HPS-NOT-{downloadModal.id}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setDownloadModal(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  window.print();
                }}
                className="bg-navy-950 hover:bg-navy-900 text-gold-400 px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

