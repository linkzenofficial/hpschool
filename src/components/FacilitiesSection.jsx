import React from 'react';
import { 
  Monitor, 
  FlaskConical, 
  Laptop, 
  BookOpen, 
  Trophy, 
  Home, 
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const facilitiesList = [
  {
    icon: Monitor,
    title: "Smart Classrooms",
    tagline: "Interactive 4K Digital Panels & Audio-Visual Aids",
    desc: "Acoustically designed learning spaces equipped with digital interactive flat panels, high-definition projectors, and multimedia content to turn every lesson into an engaging journey.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    features: ["Interactive 4K Touch Displays", "Ergonomic Student Desks", "Well-ventilated & Climate Friendly", "CCTV Monitored Spaces"]
  },
  {
    icon: FlaskConical,
    title: "Science Laboratories",
    tagline: "Physics, Chemistry & Biology Experiential Labs",
    desc: "State-of-the-art laboratory spaces fitted with modern optical microscopes, precision apparatus, safe reagents, and protective equipment for CBSE curriculum experiments.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    features: ["Safety Eyewash & Fire Safeguards", "Individual Experiment Stations", "Demonstration Workstations", "Certified Lab Technicians"]
  },
  {
    icon: Laptop,
    title: "Computer & AI Laboratory",
    tagline: "High-Speed Workstations & Robotics Kits",
    desc: "Equipped with high-performance computer terminals, dedicated gigabit fiber internet, and software suites for Python programming, web development, and artificial intelligence basics.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    features: ["1:1 Computer Ratio per Student", "Fiber-Optic Internet", "Python & Coding Compilers", "Robotics & IoT Learning Kits"]
  },
  {
    icon: BookOpen,
    title: "Central Knowledge Library",
    tagline: "8,000+ Books, Encyclopedias & Digital Readers",
    desc: "A serene reading sanctuary featuring a vast collection of academic literature, national dailies, research journals, periodicals, and quiet study alcoves.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    features: ["Extensive CBSE Reference Books", "National & Global Periodicals", "Digital e-Book Access", "Quiet Reading Zones"]
  },
  {
    icon: Trophy,
    title: "Sports Complex & Athletics",
    tagline: "Football Turf, Cricket Pitch & Martial Arts",
    desc: "Expansive green grounds supporting physical education, competitive football, cricket nets, badminton courts, table tennis, and certified martial arts/yoga coaching.",
    image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=800&q=80",
    features: ["Standard Football Turf & Field", "Dedicated Cricket Nets", "Badminton & Indoor Games", "Yoga & Self-Defense Training"]
  },
  {
    icon: Home,
    title: "Residential Hostel & Dining",
    tagline: "Separate Secure Hostels & Nutritious Mess",
    desc: "Comfortable, climate-appropriate residential hostels for boys and girls with resident wardens, hygienic dining halls serving balanced meals, and supervised evening study hours.",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80",
    features: ["Separate Dorms for Boys & Girls", "Nutritious Balanced Meals", "Evening Supervised Study Hours", "Resident Medical Nurse"]
  },
  {
    icon: ShieldCheck,
    title: "Safe & Secure Campus",
    tagline: "24/7 CCTV Surveillance & Gated Perimeter",
    desc: "Uncompromising student safety protocols featuring high-definition perimeter surveillance, strictly monitored visitor entry logs, fire safety drills, and first-aid medical infirmary.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    features: ["100% CCTV Coverage", "Round-the-clock Security Guards", "Emergency First-Aid Station", "Strict Visitor Verification"]
  }
];

export default function FacilitiesSection() {
  return (
    <section className="py-20 bg-slate-100/70 relative" id="facilities">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-royal-100 border border-royal-200 text-royal-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-royal-600" />
            <span>Infrastructure &amp; Amenities</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            World-Class <span className="gold-gradient-text">School Facilities</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Every square foot at Horizon Public School is thoughtfully engineered to foster curiosity, athletic vigor, safety, and academic mastery.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilitiesList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-200/80 hover:border-gold-400 transition-all duration-300 flex flex-col group"
              >
                {/* Image Header with Badge */}
                <div className="relative h-56 overflow-hidden bg-navy-950">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-navy-950/90 text-gold-400 border border-gold-400/40 flex items-center justify-center backdrop-blur-md shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-300 bg-navy-900/90 px-2.5 py-1 rounded">
                      {item.tagline}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy-950 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {item.desc}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      {item.features.map((f, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <a
                      href="#admissions"
                      onClick={(e) => { e.preventDefault(); document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' }); }}
                      className="text-xs font-bold text-royal-700 hover:text-royal-900 inline-flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Book a campus inspection tour →</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

