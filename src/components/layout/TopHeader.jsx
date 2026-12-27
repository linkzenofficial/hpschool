import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, IdCard, Award, ClipboardCheck, Lock } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ENV } from '../../config/env';

export default function TopHeader() {
  const { contactInfo } = useSchool();

  return (
    <div className="bg-navy-950 text-slate-300 border-b border-navy-800/80 text-xs print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        {/* Left: Contact details */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={`tel:${contactInfo.phone}`}
            className="inline-flex items-center gap-1.5 hover:text-gold-400 transition"
          >
            <Phone className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span className="font-semibold text-slate-100">{contactInfo.phone}</span>
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-1.5 hover:text-gold-400 transition"
          >
            <Mail className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span>{contactInfo.email}</span>
          </a>
          <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span className="truncate max-w-xs">{contactInfo.address}</span>
          </span>
        </div>

        {/* Right: Quick Student & Admission Portal links */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <Link
            to="/admission-status"
            className="inline-flex items-center gap-1 text-slate-300 hover:text-gold-400 transition font-medium"
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-gold-400" />
            <span>Admission Status</span>
          </Link>
          <span className="text-slate-700">|</span>
          <Link
            to="/admit-card"
            className="inline-flex items-center gap-1 text-slate-300 hover:text-gold-400 transition font-medium"
          >
            <IdCard className="w-3.5 h-3.5 text-gold-400" />
            <span>Admit Card</span>
          </Link>
          <span className="text-slate-700">|</span>
          <Link
            to="/marksheet"
            className="inline-flex items-center gap-1 text-slate-300 hover:text-gold-400 transition font-medium"
          >
            <Award className="w-3.5 h-3.5 text-gold-400" />
            <span>Marksheet</span>
          </Link>
          <span className="text-slate-700">|</span>
          <a
            href={ENV.ADMIN_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-200 hover:text-gold-400 bg-navy-900 px-2.5 py-1 rounded-md border border-slate-700/70 hover:border-gold-500/50 transition font-semibold"
          >
            <Lock className="w-3 h-3 text-gold-400" />
            <span>Admin Login</span>
          </a>
        </div>
      </div>
    </div>
  );
}
