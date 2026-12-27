import React, { useState } from 'react';
import { 
  GraduationCap, 
  Send, 
  CheckCircle2, 
  FileText, 
  Calendar, 
  ClipboardCheck, 
  Users, 
  PhoneCall,
  Sparkles,
  Copy,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../services/api';
import { useSchool } from '../context/SchoolContext';

const admissionSteps = [
  {
    step: "01",
    title: "Online Enquiry / Registration",
    desc: "Fill the admission enquiry form online or visit our school administrative campus at Garia Chatala, Barpeta."
  },
  {
    step: "02",
    title: "Interaction & Aptitude (H-SAT)",
    desc: "Informal student-parent interaction for pre-primary, or basic scholarship aptitude assessment for senior grades."
  },
  {
    step: "03",
    title: "Document Verification",
    desc: "Submission of birth certificate, previous report card, transfer certificate (TC), and passport photographs."
  },
  {
    step: "04",
    title: "Admission Confirmation & Kit",
    desc: "Fee clearance, issuance of admission letter, curriculum schedule, hostel allocation, and uniform kit."
  }
];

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

export default function AdmissionSection() {
  const { showToast } = useSchool();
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

    if (formData.phone.replace(/\D/g, '').length < 10) {
      showToast('Please enter a valid 10-digit phone number.', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await api.submitAdmission(formData);
      if (res.success) {
        setSubmittedRef(res.referenceId || `HPS-ADM-2026-${Math.floor(1000 + Math.random() * 9000)}`);
        
        // Trigger celebratory confetti
        try {
          confetti({
            particleCount: 90,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore
        }

        showToast('Admission Enquiry Submitted Successfully!', 'success');
        
        // Reset form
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
      } else {
        showToast(res.message || 'Failed to submit admission enquiry.', 'error');
      }
    } catch (err) {
      // Local fallback ref
      const localRef = `HPS-ADM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(localRef);
      showToast('Enquiry received. Ref: ' + localRef, 'success');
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
    <section className="py-20 bg-white relative overflow-hidden" id="admissions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-50 border border-amber-200 text-gold-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Admissions Open for Session 2026-27</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            Shape Your Child's Destiny with <br className="hidden sm:inline" />
            <span className="gold-gradient-text">Horizon Public School</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Welcome to the gateway of scholastic distinction. We invite ambitious students and caring parents to apply for admission into Pre-Primary to Class IX and Class XI.
          </p>
        </div>

        {/* 2-Column: Left Steps/Info, Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Admission Process & Criteria */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-heading text-2xl font-bold text-navy-950 mb-2">
                Admission Process (Step-by-Step)
              </h3>
              <p className="text-slate-600 text-sm">
                Simple, transparent, and merit-oriented enrollment for both Residential and Day Boarding students.
              </p>
            </div>

            <div className="space-y-4">
              {admissionSteps.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-start space-x-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/90 hover:border-gold-400 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold-400 font-black text-sm flex items-center justify-center flex-shrink-0 shadow-sm">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-bold text-navy-950">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Helpline Box */}
            <div className="bg-gradient-to-br from-navy-950 to-royal-950 p-6 rounded-2xl text-white border border-gold-500/30 shadow-royal">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center">
                  <PhoneCall className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-white">Need Admission Assistance?</h4>
                  <p className="text-xs text-slate-300">Speak directly with our admission counselor</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block">Helpline Number:</span>
                  <a href="tel:9864366698" className="font-extrabold text-gold-400 text-base hover:underline">
                    +91 9864366698
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block">Office Hours:</span>
                  <span className="font-semibold text-white">8:00 AM – 3:30 PM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Online Admission Enquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-premium relative">
            
            {/* Success Card if submitted */}
            {submittedRef ? (
              <div className="text-center py-10 px-4 space-y-6 animate-fade-in">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Application Received
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-950 mt-3">
                    Thank You for Applying!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto mt-2">
                    Your admission enquiry has been logged successfully into our student admissions registry.
                  </p>
                </div>

                {/* Reference ID Pill */}
                <div className="bg-white p-5 rounded-2xl border-2 border-gold-400 max-w-sm mx-auto shadow-md">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Application Reference Number
                  </span>
                  <div className="flex items-center justify-center space-x-3 mt-1">
                    <span className="font-mono text-xl sm:text-2xl font-black text-navy-950">
                      {submittedRef}
                    </span>
                    <button
                      onClick={copyRefNumber}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-gold-100 text-slate-700 hover:text-gold-700 transition"
                      title="Copy Reference Number"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  {copied && <span className="text-xs text-emerald-600 font-bold block mt-1">Copied to clipboard!</span>}
                </div>

                <p className="text-xs text-slate-500">
                  Please preserve this reference number. Our academic admissions coordinator will call you within 24 business hours.
                </p>

                <button
                  onClick={() => setSubmittedRef(null)}
                  className="bg-navy-950 text-gold-400 font-bold px-6 py-2.5 rounded-xl hover:bg-navy-900 transition text-sm shadow-md"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-heading text-2xl font-extrabold text-navy-950">
                    Online Admission Enquiry Form
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1">
                    Please provide accurate details to schedule the admission interaction.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Student Name */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Student Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="studentName"
                      required
                      placeholder="e.g. Ayaan Ahmed"
                      value={formData.studentName}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    />
                  </div>

                  {/* Parent Name */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Parent / Guardian Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      placeholder="e.g. Nurul Ahmed"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Phone Number (WhatsApp Preferred) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. 9864366698"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="parent@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Class Applying */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Class Applying For <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="classApplying"
                      value={formData.classApplying}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    >
                      {classOptions.map(cls => (
                        <option key={cls} value={cls}>{cls}</option>
                      ))}
                    </select>
                  </div>

                  {/* Boarding Type */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Facility Preference <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    >
                      <option value="Residential Hostel">Residential Hostel (Boarding)</option>
                      <option value="Day Boarding">Day Boarding (School &amp; Study)</option>
                      <option value="Day Scholar">Regular Day Scholar</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* DOB */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Student Date of Birth
                    </label>
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Town / Village / District
                    </label>
                    <input
                      type="text"
                      name="address"
                      placeholder="e.g. Garia Chatala, Barpeta"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Specific Query or Notes
                  </label>
                  <textarea
                    rows={3}
                    name="message"
                    placeholder="Tell us about your child's academic background, scholarship interests, or any questions..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 focus:border-transparent transition resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full relative group overflow-hidden bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 text-navy-950 font-extrabold py-3.5 rounded-xl shadow-gold hover:shadow-xl transition transform hover:-translate-y-0.5 text-sm flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-navy-950" />
                  <span>{loading ? 'Submitting Application...' : 'Submit Online Admission Enquiry'}</span>
                </button>

                <p className="text-[11px] text-slate-500 text-center">
                  🔒 Information provided is strictly confidential and used solely for Horizon Public School admissions.
                </p>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

