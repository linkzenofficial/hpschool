import React from 'react';
import { Phone, Mail, MapPin, Lock, Sparkles } from 'lucide-react';
import { FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useSchool } from '../context/SchoolContext';

export default function TopHeader({ onOpenAdminModal }) {
  const { schoolInfo, openAdmissionModal } = useSchool();

  return (
    <div className="bg-navy-950 text-slate-200 text-xs py-2 border-b border-gold-500/20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-y-2">
          
          {/* Left: Contact Info */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a 
              href={`tel:${schoolInfo.contact}`}
              className="flex items-center space-x-1.5 hover:text-gold-400 transition font-medium"
              title="Call School Office"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{schoolInfo.contact}</span>
            </a>

            <a 
              href={`mailto:${schoolInfo.email}`}
              className="hidden sm:flex items-center space-x-1.5 hover:text-gold-400 transition font-medium"
              title="Email School Office"
            >
              <Mail className="w-3.5 h-3.5 text-gold-400" />
              <span>{schoolInfo.email}</span>
            </a>

            <div className="hidden lg:flex items-center space-x-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              <span>Garia Chatala, Barpeta, Assam – 781312</span>
            </div>
          </div>

          {/* Right: Badge, Socials, Admin Portal */}
          <div className="flex items-center space-x-4 ml-auto">
            {/* Admissions Badge */}
            <button
              onClick={openAdmissionModal}
              className="hidden md:flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-navy-950 px-2.5 py-1 rounded-full font-bold shadow-sm transition hover:scale-105"
            >
              <Sparkles className="w-3 h-3 text-navy-950" />
              <span>Admissions Open 2026-27</span>
            </button>

            {/* Social Icons */}
            <div className="flex items-center space-x-2 text-slate-300">
              <a 
                href={`https://wa.me/919864366698?text=Hello%20Horizon%20Public%20School,%20I%20would%20like%20to%20enquire%20about%20admissions.`} 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-emerald-400 p-1 transition"
                title="WhatsApp Inquiry"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="hover:text-blue-400 p-1 transition" title="Facebook">
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="hover:text-red-400 p-1 transition" title="YouTube">
                <FaYoutube className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="hover:text-pink-400 p-1 transition" title="Instagram">
                <FaInstagram className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Admin Login Portal Link */}
            <button
              onClick={onOpenAdminModal}
              className="flex items-center space-x-1 text-slate-300 hover:text-gold-400 bg-navy-900/80 px-2.5 py-1 rounded border border-slate-700/60 hover:border-gold-500/50 transition font-medium"
              title="Admin Staff Portal"
            >
              <Lock className="w-3 h-3 text-gold-400" />
              <span>Admin Portal</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
