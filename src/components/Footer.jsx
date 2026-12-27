import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  GraduationCap,
  Heart
} from 'lucide-react';
import { FaFacebookF, FaYoutube, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useSchool } from '../context/SchoolContext';

export default function Footer({ onOpenAdminModal }) {
  const { schoolInfo, openAdmissionModal } = useSchool();

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy-950 text-slate-300 relative border-t-2 border-gold-500/40">
      {/* Decorative Gold Accent Bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-royal-600 via-gold-400 to-amber-500" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: School Identity & Crest (5 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a 
              href="#home" 
              onClick={(e) => handleScrollTo(e, 'home')}
              className="flex items-center space-x-3 group"
            >
              <div className="w-14 h-14 flex-shrink-0">
                <img 
                  src="/logo.svg" 
                  alt="Horizon Public School Crest" 
                  className="w-full h-full object-contain filter drop-shadow-md" 
                />
              </div>
              <div>
                <span className="font-heading text-xl font-bold tracking-wider text-white group-hover:text-gold-400 transition">
                  HORIZON <span className="text-gold-400">PUBLIC SCHOOL</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider block text-slate-400 font-semibold">
                  Residential cum Day Boarding
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Established in 2026, Horizon Public School is dedicated to holistic education, inspiring young minds through modern smart pedagogy, CBSE curriculum excellence, and safe residential hostel care in Barpeta, Assam.
            </p>

            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-400 block mb-2">
                Connect With Us
              </span>
              <div className="flex items-center space-x-2.5">
                <a 
                  href={`https://wa.me/919864366698?text=Hello%20Horizon%20Public%20School`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-400 transition"
                  title="WhatsApp"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>
                <a 
                  href="#" 
                  className="w-9 h-9 rounded-xl bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:border-blue-400 transition"
                  title="Facebook"
                >
                  <FaFacebookF className="w-4 h-4" />
                </a>
                <a 
                  href="#" 
                  className="w-9 h-9 rounded-xl bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-red-400 hover:border-red-400 transition"
                  title="YouTube"
                >
                  <FaYoutube className="w-4 h-4" />
                </a>
                <a 
                  href="#" 
                  className="w-9 h-9 rounded-xl bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-pink-400 hover:border-pink-400 transition"
                  title="Instagram"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links (2.5 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold-400">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" onClick={(e) => handleScrollTo(e, 'home')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleScrollTo(e, 'about')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>About Our School</span>
                </a>
              </li>
              <li>
                <a href="#academics" onClick={(e) => handleScrollTo(e, 'academics')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>Academics &amp; Wings</span>
                </a>
              </li>
              <li>
                <a href="#admissions" onClick={(e) => handleScrollTo(e, 'admissions')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>Admissions 2026-27</span>
                </a>
              </li>
              <li>
                <a href="#facilities" onClick={(e) => handleScrollTo(e, 'facilities')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>Campus Facilities</span>
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleScrollTo(e, 'gallery')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>Photo Gallery</span>
                </a>
              </li>
              <li>
                <a href="#notices" onClick={(e) => handleScrollTo(e, 'notices')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>Notices &amp; Events</span>
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="hover:text-gold-300 transition flex items-center space-x-1.5 cursor-pointer">
                  <ArrowRight className="w-3 h-3 text-gold-500" />
                  <span>Contact Us</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Academic Wings & Portals (2.5 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold-400">
              Academics &amp; Wings
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li>• Pre-Primary (Nursery, LKG, UKG)</li>
              <li>• Primary School (Classes I to V)</li>
              <li>• Middle School (Classes VI to VIII)</li>
              <li>• Secondary &amp; Senior Secondary (IX - XII)</li>
              <li>• STEM &amp; AI Robotics Coding Lab</li>
              <li>• Residential Boarding Hostel</li>
              <li>• Day Boarding &amp; Study Care</li>
            </ul>

            <div className="pt-2">
              <button 
                onClick={onOpenAdminModal}
                className="inline-flex items-center space-x-1.5 text-xs text-slate-400 hover:text-gold-400 border border-slate-800 bg-navy-900/60 px-3 py-1.5 rounded-lg transition"
              >
                <span>Staff &amp; Admin Login Portal →</span>
              </button>
            </div>
          </div>

          {/* Column 4: Contact & Location Info (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold-400">
              School Campus
            </h4>
            
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  {schoolInfo.address || "Garia Chatala, Barpeta, Assam – 781312"}
                </span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a href={`tel:${schoolInfo.contact}`} className="hover:text-gold-300 font-bold transition">
                  +91 {schoolInfo.contact || "9864366698"}
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a href={`mailto:${schoolInfo.email}`} className="hover:text-gold-300 transition break-all">
                  {schoolInfo.email || "horizonps2026@gmail.com"}
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span className="text-slate-400">
                  Mon – Sat: 8:00 AM – 3:30 PM
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={openAdmissionModal}
                className="w-full bg-gradient-to-r from-gold-400 to-amber-500 hover:from-gold-300 hover:to-amber-400 text-navy-950 font-black py-2.5 rounded-xl text-xs transition shadow-md flex items-center justify-center space-x-1.5"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Apply for Admission 2026-27</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Accreditation */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-y-3">
          <div>
            © {new Date().getFullYear()} Horizon Public School, Barpeta, Assam. All Rights Reserved.
          </div>
          <div className="flex items-center space-x-4 text-[11px]">
            <span>CBSE Pattern English Medium</span>
            <span>•</span>
            <span>Residential cum Day Boarding</span>
            <span>•</span>
            <button onClick={onOpenAdminModal} className="hover:text-gold-400 transition">
              Admin Portal
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
