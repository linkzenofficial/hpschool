import React, { useState } from 'react';
import {
  Award,
  Search,
  Printer,
  FileDown,
  Loader2,
  BookOpenCheck,
} from 'lucide-react';
import { api } from '../services/api';
import { useSeo } from '../hooks/useSeo';
import { useSchool } from '../context/SchoolContext';
import { sanitizeHtml } from '../utils/formatters';
import PageHeader from '../components/ui/PageHeader';
import { AvatarFallback } from '../components/ui/AvatarOrImage';
import { ErrorState, EmptyState } from '../components/ui/FeedbackStates';

export default function MarksheetPage() {
  useSeo({
    title: 'Student Marksheet Portal',
    description: 'View student exam marksheets, subject marks, grades, rank, and download official PDFs.',
  });

  const { schoolName, showToast } = useSchool();
  const [registerNo, setRegisterNo] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [selectedExamId, setSelectedExamId] = useState('');
  const [formatMode, setFormatMode] = useState('json');

  const [examsLoading, setExamsLoading] = useState(false);
  const [examsError, setExamsError] = useState(null);
  const [studentExamsData, setStudentExamsData] = useState(null);

  const [marksheetLoading, setMarksheetLoading] = useState(false);
  const [marksheetError, setMarksheetError] = useState(null);
  const [marksheetData, setMarksheetData] = useState(null);

  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const fetchMarksheetForExam = async (regNo, examId, sessId, fmt = formatMode) => {
    try {
      setMarksheetLoading(true);
      setMarksheetError(null);
      const data = await api.getMarksheet({
        register_no: regNo,
        exam_id: examId || undefined,
        session_id: sessId || undefined,
        format: fmt,
      });
      setMarksheetData(data);
    } catch (err) {
      setMarksheetData(null);
      setMarksheetError({ message: err.message, fieldErrors: err.fieldErrors });
    } finally {
      setMarksheetLoading(false);
    }
  };

  const handleSearchExams = async (e) => {
    e.preventDefault();
    const reg = registerNo.trim();
    if (!reg) {
      setExamsError({ message: 'Please enter a valid Registration Number.' });
      return;
    }

    try {
      setExamsLoading(true);
      setExamsError(null);
      setMarksheetError(null);
      setMarksheetData(null);

      const data = await api.getStudentExams({
        register_no: reg,
        session_id: sessionId.trim() || undefined,
      });
      setStudentExamsData(data);

      const examsList = Array.isArray(data?.exams) ? data.exams : [];
      if (examsList.length > 0) {
        const firstExamId = String(examsList[0].id);
        setSelectedExamId(firstExamId);
        await fetchMarksheetForExam(reg, firstExamId, sessionId.trim(), formatMode);
      } else {
        setSelectedExamId('');
      }
    } catch (err) {
      setStudentExamsData(null);
      setExamsError({ message: err.message, fieldErrors: err.fieldErrors });
    } finally {
      setExamsLoading(false);
    }
  };

  const handleExamChange = (newExamId) => {
    setSelectedExamId(newExamId);
    if (registerNo.trim()) {
      fetchMarksheetForExam(registerNo.trim(), newExamId, sessionId.trim(), formatMode);
    }
  };

  const handleFormatToggle = (newFormat) => {
    setFormatMode(newFormat);
    if (registerNo.trim() && (selectedExamId || marksheetData)) {
      fetchMarksheetForExam(registerNo.trim(), selectedExamId, sessionId.trim(), newFormat);
    }
  };

  const handleDownloadPdf = async () => {
    const reg = registerNo.trim();
    if (!reg) return;
    try {
      setDownloadingPdf(true);
      await api.downloadMarksheetPdf({
        register_no: reg,
        exam_id: selectedExamId || undefined,
        session_id: sessionId.trim() || undefined,
      });
      showToast('Marksheet PDF downloaded successfully.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDownloadingPdf(false);
    }
  };

  const examsList = Array.isArray(studentExamsData?.exams) ? studentExamsData.exams : [];
  const student = marksheetData?.student || studentExamsData?.student || {};
  const subjects = Array.isArray(marksheetData?.subjects) ? marksheetData.subjects : [];

  return (
    <div>
      <div className="print:hidden">
        <PageHeader
          badge="Academic Results"
          title="Student Marksheet Portal"
          subtitle="Enter your Registration Number to retrieve available exams, inspect subject-wise marks & rank, and download your official PDF marksheet."
          breadcrumbs={[
            { label: 'Student Portal', to: '/student-portal' },
            { label: 'Marksheet' },
          ]}
        />
      </div>

      <section className="py-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Step 1: Student Registration Lookup */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-premium print:hidden">
          <form
            onSubmit={handleSearchExams}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
          >
            <div className="md:col-span-6">
              <label className="block text-xs font-bold text-navy-900 mb-1.5">
                Student Registration No. <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={registerNo}
                onChange={(e) => setRegisterNo(e.target.value)}
                placeholder="Enter Registration Number"
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-navy-900 mb-1.5">
                Session ID (Optional)
              </label>
              <input
                type="text"
                value={sessionId}
                onChange={(e) => setSessionId(e.target.value)}
                placeholder="e.g. 1"
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={examsLoading}
                className="w-full inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 px-5 rounded-xl text-sm transition disabled:opacity-60"
              >
                {examsLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                    <span>Loading...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 text-gold-400" />
                    <span>Find Exams</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {examsError && (
            <ErrorState
              className="mt-5"
              title="Student Lookup Failed"
              message={examsError.message}
              fieldErrors={examsError.fieldErrors}
            />
          )}

          {/* Exam Selector + View Format + Actions */}
          {studentExamsData && (
            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <label className="block text-xs font-bold text-navy-900 mb-1.5">
                  Select Examination
                </label>
                {examsList.length === 0 ? (
                  <p className="text-sm text-amber-700 font-medium">
                    No exams found for this registration number.
                  </p>
                ) : (
                  <select
                    value={selectedExamId}
                    onChange={(e) => handleExamChange(e.target.value)}
                    className="w-full md:max-w-sm px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                  >
                    {examsList.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => handleFormatToggle('json')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      formatMode === 'json'
                        ? 'bg-white text-navy-950 shadow-sm'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    Structured
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFormatToggle('html')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      formatMode === 'html'
                        ? 'bg-white text-navy-950 shadow-sm'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    Official Sheet
                  </button>
                </div>

                {marksheetData && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (marksheetData.print_url) {
                          window.open(marksheetData.print_url, '_blank', 'noopener,noreferrer');
                        } else {
                          window.print();
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-navy-900 text-xs font-bold transition"
                    >
                      <Printer className="w-4 h-4 text-gold-600" />
                      <span>Print</span>
                    </button>

                    <button
                      type="button"
                      disabled={downloadingPdf}
                      onClick={handleDownloadPdf}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-extrabold transition disabled:opacity-60"
                    >
                      {downloadingPdf ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <FileDown className="w-4 h-4" />
                      )}
                      <span>Download PDF</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Loading / Error / Marksheet View */}
        {marksheetLoading ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center shadow-sm">
            <Loader2 className="w-8 h-8 animate-spin text-gold-600 mx-auto" />
            <p className="mt-3 text-sm font-medium text-slate-600">
              Loading student marksheet...
            </p>
          </div>
        ) : marksheetError ? (
          <ErrorState
            title="Could not load marksheet"
            message={marksheetError.message}
            fieldErrors={marksheetError.fieldErrors}
            onRetry={() =>
              fetchMarksheetForExam(
                registerNo.trim(),
                selectedExamId,
                sessionId.trim(),
                formatMode
              )
            }
          />
        ) : marksheetData ? (
          formatMode === 'html' && marksheetData.marksheet_html ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-premium overflow-x-auto print:shadow-none print:border-0">
              <div
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(marksheetData.marksheet_html),
                }}
              />
            </div>
          ) : (
            <div className="bg-white rounded-3xl border-2 border-navy-900 overflow-hidden shadow-premium print:shadow-none print:rounded-none">
              {/* Header */}
              <div className="bg-navy-950 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-gold-500">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-400">
                    Statement of Marks
                  </span>
                  <h2 className="font-heading text-2xl font-extrabold text-white mt-0.5">
                    {schoolName}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {marksheetData.percentage !== undefined && marksheetData.percentage !== null && (
                    <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-slate-300 block">
                        Percentage
                      </span>
                      <span className="text-base font-extrabold text-gold-400">
                        {String(marksheetData.percentage).includes('%')
                          ? marksheetData.percentage
                          : `${marksheetData.percentage}%`}
                      </span>
                    </div>
                  )}
                  {marksheetData.grade && (
                    <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-center">
                      <span className="text-[10px] uppercase tracking-wider text-slate-300 block">
                        Grade
                      </span>
                      <span className="text-base font-extrabold text-white">
                        {marksheetData.grade}
                      </span>
                    </div>
                  )}
                  {marksheetData.rank !== undefined && marksheetData.rank !== null && (
                    <div className="px-4 py-2 rounded-xl bg-gold-500 text-navy-950 text-center">
                      <span className="text-[10px] uppercase tracking-wider font-bold block">
                        Rank
                      </span>
                      <span className="text-base font-extrabold">#{marksheetData.rank}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Student Details */}
              <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row items-start gap-6">
                <AvatarFallback
                  src={student.photo_url}
                  name={student.name || student.student_name || 'Student'}
                  roundedClass="rounded-2xl"
                  className="w-20 h-24 border border-slate-200"
                  textClassName="text-2xl"
                />
                <dl className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm w-full">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Student Name
                    </dt>
                    <dd className="font-bold text-navy-950">
                      {student.name ||
                        student.student_name ||
                        `${student.first_name || ''} ${student.last_name || ''}`.trim() ||
                        '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Registration No.
                    </dt>
                    <dd className="font-mono font-bold text-navy-950">
                      {student.register_no || registerNo}
                    </dd>
                  </div>
                  {(student.roll_no || student.roll) && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Roll No.
                      </dt>
                      <dd className="font-mono font-bold text-navy-950">
                        {student.roll_no || student.roll}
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
                  {marksheetData.total_marks !== undefined &&
                    marksheetData.total_marks !== null && (
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Total Marks
                        </dt>
                        <dd className="font-extrabold text-royal-800">
                          {marksheetData.total_marks}
                        </dd>
                      </div>
                    )}
                </dl>
              </div>

              {/* Subjects Table */}
              <div className="p-6 sm:p-8">
                <h3 className="font-heading text-lg font-bold text-navy-950 mb-4 flex items-center gap-2">
                  <BookOpenCheck className="w-5 h-5 text-gold-600" />
                  <span>Subject-wise Performance</span>
                </h3>

                {subjects.length === 0 ? (
                  <EmptyState
                    icon={Award}
                    title="No subject marks available"
                    message="Subject details were not returned for this marksheet."
                  />
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200 text-sm">
                      <thead className="bg-slate-100 text-navy-950">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wider">
                            Subject
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-extrabold uppercase tracking-wider">
                            Max Marks
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-extrabold uppercase tracking-wider">
                            Marks Obtained
                          </th>
                          <th className="px-4 py-3 text-center text-xs font-extrabold uppercase tracking-wider">
                            Grade
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {subjects.map((subj, idx) => (
                          <tr key={idx} className="hover:bg-slate-50">
                            <td className="px-4 py-3 font-bold text-navy-950">
                              {subj.subject_name || subj.name || subj.subject || `Subject ${idx + 1}`}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-600">
                              {subj.full_mark ?? subj.max_marks ?? subj.total ?? '—'}
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-navy-950">
                              {subj.obtain_mark ?? subj.marks_obtained ?? subj.marks ?? '—'}
                            </td>
                            <td className="px-4 py-3 text-center">
                              <span className="inline-block px-2.5 py-0.5 rounded-full bg-royal-50 text-royal-800 text-xs font-bold">
                                {subj.grade || '—'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )
        ) : (
          !examsError && (
            <EmptyState
              icon={Award}
              title="Look up your Marksheet"
              message="Enter your Registration Number above to load your available examinations and marksheet."
            />
          )
        )}
      </section>
    </div>
  );
}
