import React, { useState, useEffect, useCallback } from 'react';
import { IdCard, Search, Printer, Loader2, Calendar, BookOpen } from 'lucide-react';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { formatDate } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { AvatarFallback } from '../components/ui/AvatarOrImage';
import { ErrorState, EmptyState, SyncPendingState } from '../components/ui/FeedbackStates';

export default function AdmitCardPage() {
  useSeo({
    title: 'Admit Card Lookup',
    description: 'Fetch and print your school examination admit card and exam timetable.',
  });

  const { schoolName, schoolLogo, contactInfo, bundleSynced } = useSchool();
  const [exams, setExams] = useState([]);
  const [examsLoading, setExamsLoading] = useState(true);

  const [examId, setExamId] = useState('');
  const [rollNo, setRollNo] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [lookupError, setLookupError] = useState(null);
  const [admitCard, setAdmitCard] = useState(null);
  const [logoSrc, setLogoSrc] = useState(schoolLogo);

  const loadExams = useCallback(async () => {
    try {
      setExamsLoading(true);
      const data = await api.getAdmitCardExams();
      setExams(data);
      if (data.length > 0) {
        setExamId((prev) => prev || String(data[0].id));
      }
    } finally {
      setExamsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExams();
  }, [loadExams]);

  const handleLookup = async (e) => {
    e.preventDefault();
    setLookupError(null);

    if (!examId) {
      setLookupError({ message: 'Please select an examination.' });
      return;
    }
    if (!rollNo.trim()) {
      setLookupError({ message: 'Please enter your Roll No. or Registration No.' });
      return;
    }

    try {
      setSubmitting(true);
      const data = await api.lookupAdmitCard({
        roll_no: rollNo.trim(),
        register_no: rollNo.trim(),
        exam_id: examId,
      });
      setAdmitCard(data);
    } catch (err) {
      setAdmitCard(null);
      setLookupError({ message: err.message, fieldErrors: err.fieldErrors });
    } finally {
      setSubmitting(false);
    }
  };

  const student = admitCard?.student || {};
  const exam = admitCard?.exam || {};
  const schoolDetails = admitCard?.school_details || {};
  const timetable = Array.isArray(admitCard?.timetable) ? admitCard.timetable : [];

  return (
    <div>
      <div className="print:hidden">
        <PageHeader
          badge="Examinations"
          title="Student Admit Card Lookup"
          subtitle="Select a published examination and enter your Roll No. or Registration No. to generate your printable Admit Card."
          breadcrumbs={[
            { label: 'Student Portal', to: '/student-portal' },
            { label: 'Admit Card' },
          ]}
        />
      </div>

      <section className="py-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Lookup Form */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-premium mb-8 print:hidden">
          {bundleSynced === false && exams.length === 0 && !examsLoading ? (
            <SyncPendingState
              title="Exam list syncing soon"
              message="Published exam options (/cms-sync/bundle.json) have not been synced yet."
            />
          ) : (
            <form onSubmit={handleLookup} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-5">
                <label className="block text-xs font-bold text-navy-900 mb-1.5">
                  Examination <span className="text-rose-600">*</span>
                </label>
                <select
                  value={examId}
                  onChange={(e) => setExamId(e.target.value)}
                  disabled={examsLoading}
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                >
                  {examsLoading ? (
                    <option value="">Loading exams...</option>
                  ) : exams.length === 0 ? (
                    <option value="">No published exams available</option>
                  ) : (
                    exams.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="md:col-span-4">
                <label className="block text-xs font-bold text-navy-900 mb-1.5">
                  Roll No. / Register No. <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  placeholder="Enter Roll or Register No."
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              <div className="md:col-span-3">
                <button
                  type="submit"
                  disabled={submitting || examsLoading || exams.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 px-5 rounded-xl text-sm transition disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                      <span>Searching...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 text-gold-400" />
                      <span>Fetch Admit Card</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {lookupError && (
            <ErrorState
              className="mt-5"
              title="Admit Card Lookup Failed"
              message={lookupError.message}
              fieldErrors={lookupError.fieldErrors}
            />
          )}
        </div>

        {/* Printable Admit Card */}
        {admitCard ? (
          <div className="space-y-4">
            <div className="flex justify-end print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-extrabold shadow-sm transition"
              >
                <Printer className="w-4 h-4" />
                <span>Print Admit Card</span>
              </button>
            </div>

            <div className="bg-white rounded-3xl border-2 border-navy-900 overflow-hidden shadow-premium print:shadow-none print:rounded-none">
              <div className="bg-navy-950 text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-4 border-gold-500">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white p-1.5 flex items-center justify-center flex-shrink-0">
                    <img
                      src={schoolDetails.logo_url || logoSrc}
                      alt={schoolDetails.name || schoolName}
                      onError={() => setLogoSrc('/logo.svg')}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white">
                      {schoolDetails.name || schoolName}
                    </h2>
                    <p className="text-xs text-slate-300">
                      {schoolDetails.address || contactInfo.address}
                      {schoolDetails.phone || contactInfo.phone
                        ? ` • ${schoolDetails.phone || contactInfo.phone}`
                        : ''}
                    </p>
                  </div>
                </div>
                <div className="text-center sm:text-right">
                  <span className="inline-block px-3.5 py-1 rounded-lg bg-gold-500 text-navy-950 text-xs font-extrabold uppercase tracking-wider">
                    Examination Admit Card
                  </span>
                  {exam.name && (
                    <p className="mt-1.5 text-sm font-bold text-gold-300">{exam.name}</p>
                  )}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start border-b border-slate-200">
                <AvatarFallback
                  src={student.photo_url}
                  name={student.name || student.student_name || 'Student'}
                  roundedClass="rounded-2xl"
                  className="w-28 h-32 border-2 border-navy-900/20"
                  textClassName="text-3xl"
                />

                <dl className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm w-full">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Student Name
                    </dt>
                    <dd className="font-bold text-navy-950 text-base">
                      {student.name ||
                        student.student_name ||
                        `${student.first_name || ''} ${student.last_name || ''}`.trim() ||
                        '—'}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Roll Number
                    </dt>
                    <dd className="font-mono font-bold text-navy-950">
                      {student.roll_no || student.roll || rollNo}
                    </dd>
                  </div>

                  {student.register_no && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Registration No.
                      </dt>
                      <dd className="font-mono font-bold text-navy-950">
                        {student.register_no}
                      </dd>
                    </div>
                  )}

                  {(student.class_name || student.class) && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Class &amp; Section
                      </dt>
                      <dd className="font-semibold text-slate-800">
                        {student.class_name || student.class}
                        {student.section_name || student.section
                          ? ` (${student.section_name || student.section})`
                          : ''}
                      </dd>
                    </div>
                  )}

                  {(student.father_name || student.guardian_name) && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Parent / Guardian
                      </dt>
                      <dd className="font-semibold text-slate-800">
                        {student.father_name || student.guardian_name}
                      </dd>
                    </div>
                  )}

                  {exam.session && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Academic Session
                      </dt>
                      <dd className="font-semibold text-slate-800">{exam.session}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-heading text-lg font-bold text-navy-950 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gold-600" />
                  <span>Examination Timetable</span>
                </h3>

                {timetable.length === 0 ? (
                  <EmptyState
                    icon={BookOpen}
                    title="No timetable entries listed"
                    message="Subject schedule details have not been attached to this exam."
                  />
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200 text-sm">
                      <thead className="bg-slate-100 text-navy-950">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider">
                            Subject
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider">
                            Exam Date
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider">
                            Timing
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider">
                            Hall / Room
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {timetable.map((row, idx) => {
                          const timeStr =
                            row.time ||
                            (row.time_start && row.time_end
                              ? `${row.time_start} – ${row.time_end}`
                              : row.time_start || '—');
                          return (
                            <tr key={idx} className="hover:bg-slate-50">
                              <td className="px-4 py-3 font-bold text-navy-950">
                                {row.subject_name || row.subject || '—'}
                              </td>
                              <td className="px-4 py-3 text-slate-700">
                                {row.date ? formatDate(row.date) : row.exam_date || '—'}
                              </td>
                              <td className="px-4 py-3 text-slate-700">{timeStr}</td>
                              <td className="px-4 py-3 text-slate-700">
                                {row.hall_no || row.room_no || row.hall || '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          !lookupError && (
            <EmptyState
              icon={IdCard}
              title="Ready to fetch your Admit Card"
              message="Select your exam and enter your Roll No. or Registration No. above."
            />
          )
        )}
      </section>
    </div>
  );
}
