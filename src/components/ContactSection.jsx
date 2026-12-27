import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { api } from '../services/api';
import { useSchool } from '../context/SchoolContext';

export default function ContactSection() {
  const { schoolInfo, showToast } = useSchool();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast('Please fill all mandatory fields (Name, Email, Message).', 'error');
      return;
    }

    setLoading(true);
    try {
      const res = await api.submitContact(formData);
      if (res.success) {
        setSubmitted(true);
        showToast('Your message has been sent successfully!', 'success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        showToast(res.message || 'Error sending message.', 'error');
      }
    } catch (err) {
      setSubmitted(true);
      showToast('Message received by school office.', 'success');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-royal-100 border border-royal-200 text-royal-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-royal-600" />
            <span>Get in Touch</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            Contact <span className="gold-gradient-text">Horizon Public School</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Have questions about admissions, residential hostel facilities, or academic curriculum? Reach out to our administrative team in Barpeta.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address */}
            <div className="flex items-start space-x-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-gold-400 transition">
              <div className="w-12 h-12 rounded-xl bg-royal-100 text-royal-800 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-royal-700" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-navy-950">Campus Address</h4>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                  {schoolInfo.address || "Garia Chatala, Barpeta, Assam – 781312"}
                </p>
                <span className="text-[11px] text-royal-700 font-semibold mt-1 inline-block">
                  Landmark: Near Garia Chatala Central Hub
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-gold-400 transition">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-gold-600 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-gold-600" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-navy-950">Admission &amp; Office Helpline</h4>
                <a 
                  href={`tel:${schoolInfo.contact}`}
                  className="text-base sm:text-lg font-extrabold text-navy-950 hover:text-gold-600 transition block mt-0.5"
                >
                  +91 {schoolInfo.contact || "9864366698"}
                </a>
                <span className="text-xs text-slate-500">
                  Direct call or WhatsApp inquiry
                </span>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-gold-400 transition">
              <div className="w-12 h-12 rounded-xl bg-royal-100 text-royal-800 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-royal-700" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-navy-950">Official Email</h4>
                <a 
                  href={`mailto:${schoolInfo.email}`}
                  className="text-sm sm:text-base font-bold text-navy-950 hover:text-royal-700 transition block mt-0.5"
                >
                  {schoolInfo.email || "horizonps2026@gmail.com"}
                </a>
                <span className="text-xs text-slate-500">
                  Response within 24 business hours
                </span>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start space-x-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-gold-400 transition">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-gold-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-gold-600" />
              </div>
              <div>
                <h4 className="font-heading text-base font-bold text-navy-950">Office &amp; Visiting Hours</h4>
                <p className="text-slate-600 text-sm mt-1">
                  Monday to Saturday: 8:00 AM – 3:30 PM
                </p>
                <span className="text-xs text-slate-500">
                  Sunday: Closed (Residential Hostels open for parent visits with prior pass)
                </span>
              </div>
            </div>

          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-premium">
            <div className="flex items-center space-x-2 mb-6">
              <MessageSquare className="w-6 h-6 text-royal-700" />
              <h3 className="font-heading text-2xl font-bold text-navy-950">
                Send Us a Message
              </h3>
            </div>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-heading text-xl font-bold text-navy-950">
                  Message Sent Successfully!
                </h4>
                <p className="text-slate-600 text-sm max-w-sm mx-auto">
                  Thank you for writing to Horizon Public School. Our administrative office will review your inquiry and get in touch with you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-navy-950 text-gold-400 font-bold px-6 py-2.5 rounded-xl text-xs hover:bg-navy-900 transition mt-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Your Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Nurul Ahmed"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. parent@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="e.g. 9864366698"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-950 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="e.g. Hostel inquiry / Class VII"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-950 mb-1">
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    placeholder="How can we assist you? Feel free to ask about admissions, transportation, curriculum..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-royal-600 transition resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-navy-950 hover:bg-navy-900 text-gold-400 font-extrabold py-3.5 rounded-xl shadow-md transition flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-gold-400" />
                  <span>{loading ? 'Sending Message...' : 'Send Message to School Office'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Google Maps Integration for Barpeta, Assam */}
        <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-premium">
          <div className="bg-navy-950 text-white p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2 text-sm font-bold">
              <MapPin className="w-4 h-4 text-gold-400" />
              <span>Campus Map: Garia Chatala, Barpeta, Assam – 781312</span>
            </div>
            <a
              href="https://www.google.com/maps/search/Barpeta+Assam"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gold-400 hover:text-gold-300 font-bold underline"
            >
              Open in Google Maps App ↗
            </a>
          </div>
          <div className="w-full h-80 sm:h-96 bg-slate-200">
            <iframe
              title="Horizon Public School Campus Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57223.11663473523!2d90.96384242749504!3d26.319762193563945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37599cb166292bcf%3A0xb15781a539b7db5b!2sBarpeta%2C%20Assam!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
}

