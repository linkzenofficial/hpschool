import React from 'react';
import { 
  Compass, 
  Target, 
  CheckCircle2, 
  GraduationCap, 
  ShieldCheck, 
  HeartHandshake, 
  Cpu, 
  Trophy,
  Quote
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

const whyChooseUs = [
  {
    icon: Compass,
    title: "Holistic English Medium Education",
    desc: "Rigorous CBSE curriculum framework combined with spoken English proficiency and conversational confidence from pre-primary."
  },
  {
    icon: ShieldCheck,
    title: "Secure Residential & Day Boarding",
    desc: "Separate high-security hostels for boys and girls with 24/7 dedicated wardens, pastoral guidance, and medical infirmary."
  },
  {
    icon: Cpu,
    title: "Smart Classrooms & STEM Labs",
    desc: "Hands-on robotics, computer programming, interactive digital panels, and specialized physics, chemistry, and biology labs."
  },
  {
    icon: Trophy,
    title: "Sports & Performing Arts",
    desc: "Comprehensive athletic training in football, cricket, martial arts, yoga, classical music, and cultural arts."
  },
  {
    icon: HeartHandshake,
    title: "Hygienic Dining & Nutritious Diet",
    desc: "Freshly prepared wholesome vegetarian and balanced meals supervised by dietary experts to ensure healthy child growth."
  },
  {
    icon: GraduationCap,
    title: "Exceptional Faculty Mentorship",
    desc: "Passionate, experienced, and trained educators who provide individualized academic remediation and talent coaching."
  }
];

export default function AboutSection() {
  const { schoolInfo } = useSchool();

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden" id="about">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-royal-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-100/50 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-royal-100 border border-royal-200 text-royal-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <span>About Horizon Public School</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            Nurturing Tomorrow's <span className="gold-gradient-text">Visionaries &amp; Leaders</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Established in 2026 at Garia Chatala, Barpeta, Horizon Public School provides a transformative residential cum day boarding educational experience where scholastic brilliance meets character building.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          {/* Vision */}
          <div className="relative group bg-white rounded-3xl p-8 sm:p-10 shadow-premium border border-slate-200/80 hover:border-gold-400 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-royal-50 flex items-center justify-center text-royal-700 mb-6 group-hover:scale-110 transition-transform">
              <Compass className="w-7 h-7 text-royal-700" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy-950 mb-4 flex items-center space-x-2">
              <span>Our Vision</span>
              <span className="w-10 h-0.5 bg-gold-500 inline-block"></span>
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {schoolInfo.vision || "To be a beacon of educational excellence in Assam and Northeast India, nurturing confident, compassionate, and intellectually curious leaders who make meaningful contributions to society."}
            </p>
          </div>

          {/* Mission */}
          <div className="relative group bg-white rounded-3xl p-8 sm:p-10 shadow-premium border border-slate-200/80 hover:border-royal-400 transition-all duration-300">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-gold-600 mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-7 h-7 text-gold-600" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy-950 mb-4 flex items-center space-x-2">
              <span>Our Mission</span>
              <span className="w-10 h-0.5 bg-royal-600 inline-block"></span>
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {schoolInfo.mission || "To provide a student-centered, holistic learning environment blending modern science and technology with enduring cultural and ethical values through passionate mentorship and world-class residential boarding care."}
            </p>
          </div>

        </div>

        {/* Principal's Message Section */}
        <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-royal-950 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden mb-20 border border-gold-500/30">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Principal Photo & Card */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border-4 border-gold-400 shadow-gold p-1 bg-navy-900">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80" 
                  alt="Principal - Horizon Public School" 
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <h4 className="font-heading text-xl font-bold text-white mt-4">
                {schoolInfo.principalName || "Dr. Mukhtar Hussain"}
              </h4>
              <p className="text-gold-400 text-xs sm:text-sm font-semibold">
                Principal &amp; Academic Director
              </p>
              <span className="text-xs text-slate-300 mt-0.5">
                M.Sc. (Physics), B.Ed., Ph.D.
              </span>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8">
              <div className="flex items-center space-x-2 text-gold-400 mb-3">
                <Quote className="w-8 h-8 text-gold-400 rotate-180" />
                <span className="text-xs font-bold uppercase tracking-wider text-gold-300">Principal's Address</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
                "Every Child Deserves an Inspiring Space to Reach Their Highest Horizon."
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {schoolInfo.principalMessage || "Welcome to Horizon Public School, Garia Chatala, Barpeta. Our residential cum day boarding institution is built with a singular vision: to empower young minds with scholastic brilliance, moral values, and 21st-century life skills. With modern smart classrooms, advanced STEM laboratories, rich sporting avenues, and secure residential facilities, we ensure every child shines bright like the dawn of a new horizon."}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800">
                <div className="text-xs text-slate-300">
                  <span className="font-bold text-white block">Horizon Public School Administration</span>
                  <span>Garia Chatala, Barpeta, Assam – 781312</span>
                </div>
                <a
                  href="#academics"
                  onClick={(e) => { e.preventDefault(); document.getElementById('academics')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="ml-auto text-xs font-bold text-gold-400 hover:text-gold-300 underline underline-offset-4 cursor-pointer"
                >
                  Explore Academics &amp; Wings →
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Why Choose Horizon Public School? */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-950">
              Why Choose <span className="gold-gradient-text">Horizon Public School?</span>
            </h3>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              A comprehensive educational experience designed to provide holistic growth, academic excellence, and personal safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white p-7 rounded-2xl shadow-sm border border-slate-200/90 hover:shadow-xl hover:border-gold-400 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-royal-50 text-royal-700 flex items-center justify-center mb-5 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-navy-950 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

