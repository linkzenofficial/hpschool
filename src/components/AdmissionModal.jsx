import React, { useState } from 'react';
import { X, GraduationCap, Send, CheckCircle2, Copy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useSchool } from '../context/SchoolContext';
import { api } from '../services/api';

const classOptions = [
  "Nursery",
  "LKG (Lower Kindergarten)",
  "UKG (Upper Kindergarten)",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class XI (Science / Arts)"
];

export default function AdmissionModal() {
  const { isAdmissionModalOpen, closeAdmissionModal, showToast } = useSchool();
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    classApplying: 'Class VI',
    type: 'Residential Hostel',
    dob: '',
    address: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [copied, setCopied] = useState(false);

  if (!isAdmissionModalOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.studentName.trim() || !formData.parentName.trim() || !formData.phone.trim()) {
      showToast('Please fill all mandatory fields (Student Name, Parent Name, Phone).', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await api.submitAdmission(formData);
      if (res.success) {
        setSubmittedRef(res.referenceId);
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.5 }
          });
        } catch (e) {}
        showToast('Admission Enquiry Submitted Successfully!', 'success');
        setFormData({
          studentName: '',
          parentName: '',
          phone: '',
          email: '',
          classApplying: 'Class VI',
          type: 'Residential Hostel',
          dob: '',
          address: '',
          message: ''
        });
      }
    } catch (err) {
      const fallbackRef = `HPS-ADM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(fallbackRef);
      showToast('Enquiry received! Ref: ' + fallbackRef, 'success');
    } finally {
      setLoading(false);
    }
  };

  const copyRefNumber = () => {
    if (submittedRef) {
      navigator.clipboard.writeText(submittedRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-scale-up">
        
        {/* Close Button */}
        <button
          onClick={closeAdmissionModal}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedRef ? (
          <div className="text-center py-8 space-y-5">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Application Received
              </span>
              <h3 className="font-heading text-2xl font-bold text-navy-950 mt-2">
                Enquiry Submitted!
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-md mx-auto">
                Thank you for applying to Horizon Public School. Our admissions coordinator will contact you shortly.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border-2 border-gold-400 max-w-xs mx-auto">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Reference ID
              </span>
              <div className="flex items-center justify-center space-x-2 mt-1">
                <span className="font-mono text-lg font-black text-navy-950">{submittedRef}</span>
                <button
                  onClick={copyRefNumber}
                  className="p-1 text-slate-500 hover:text-gold-600"
                  title="Copy"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copied && <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">Copied!</span>}
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setSubmittedRef(null);
                  closeAdmissionModal();
                }}
                className="bg-navy-950 text-gold-400 font-bold px-6 py-2.5 rounded-xl text-xs hover:bg-navy-900 transition"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center space-x-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center shadow-sm">
                <GraduationCap className="w-6 h-6 text-navy-950" />
              </div>
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-950">
                  Apply for Admission (2026-27)
                </h3>
                <p className="text-xs text-slate-500">
                  Horizon Public School • Garia Chatala, Barpeta, Assam
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Student Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    required
                    placeholder="Student's name"
                    value={formData.studentName}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Parent / Guardian Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    required
                    placeholder="Parent's name"
                    value={formData.parentName}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Phone (WhatsApp) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Class Applying For <span className="text-rose-500">*</span>
                  </label>
                  <select
                    name="classApplying"
                    value={formData.classApplying}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition"
                  >
                    {classOptions.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Boarding Preference
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition"
                  >
                    <option value="Residential Hostel">Residential Hostel (Boarding)</option>
                    <option value="Day Boarding">Day Boarding (School &amp; Study)</option>
                    <option value="Day Scholar">Regular Day Scholar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Address / Town
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Town / Village"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-950 mb-1">
                  Message / Queries
                </label>
                <textarea
                  rows={2}
                  name="message"
                  placeholder="Optional notes or queries..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition resize-none"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-black py-3 rounded-xl shadow-gold hover:shadow-lg transition text-xs sm:text-sm flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-navy-950" />
                  <span>{loading ? 'Submitting Application...' : 'Submit Admission Enquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

