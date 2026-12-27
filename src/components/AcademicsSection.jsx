import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Atom, 
  Laptop, 
  Lightbulb, 
  Award, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

const wings = [
  {
    id: 'pre-primary',
    name: 'Pre-Primary Wing',
    grades: 'Nursery, LKG & UKG',
    age: 'Age 3 to 5 Years',
    desc: 'Joyful play-based learning emphasizing cognitive curiosity, linguistic phonics, sensory exploration, and loving social habits.',
    highlights: ['Montessori & Activity Corners', 'Phonetics & Story Telling', 'Sensory Play & Art Therapy', 'Child-Safe Colorful Environment'],
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 'primary',
    name: 'Primary Wing',
    grades: 'Classes I to V',
    age: 'Age 6 to 10 Years',
    desc: 'Developing solid fundamentals in Mathematics, English, General Science, and Environmental awareness through hands-on experiments.',
    highlights: ['Spoken English Fluency', 'Foundational Mathematics Lab', 'Creative Writing & Reading Hub', 'Physical Fitness & Yoga'],
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 'middle',
    name: 'Middle School',
    grades: 'Classes VI to VIII',
    age: 'Age 11 to 13 Years',
    desc: 'Fostering deep analytical inquiry, scientific temper, computer coding, and conceptual mastery aligned with National Education policies.',
    highlights: ['Physics, Chemistry & Bio Labs', 'Scratch & Python Coding', 'Debating & Leadership Skills', 'Inter-House Sports Competitions'],
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 'secondary',
    name: 'Secondary & High School',
    grades: 'Classes IX to XII',
    age: 'Age 14 to 17 Years',
    desc: 'Rigorous CBSE board syllabus preparation, Olympiad problem-solving, and career guidance tailored for engineering, medical, and civil services.',
    highlights: ['CBSE Board Exam Intensive Track', 'Olympiad & Competitive Mentorship', 'Career Guidance & Counseling', 'Advanced STEM Projects'],
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=700&q=80"
  }
];

export default function AcademicsSection() {
  const [activeWing, setActiveWing] = useState(wings[0].id);
  const { teachers } = useSchool();

  const selectedWingData = wings.find(w => w.id === activeWing) || wings[0];

  return (
    <section className="py-20 bg-white relative overflow-hidden" id="academics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-amber-50 border border-amber-200 text-gold-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Academic Excellence</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            Comprehensive <span className="gold-gradient-text">Academic Programmes</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            From playful early years to rigorous high school board examination preparation, our student-centered curriculum nurtures every learner.
          </p>
        </div>

        {/* Wing Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {wings.map(wing => (
            <button
              key={wing.id}
              onClick={() => setActiveWing(wing.id)}
              className={`px-5 py-3 rounded-2xl text-sm font-bold transition-all duration-200 flex items-center space-x-2 ${
                activeWing === wing.id
                  ? 'bg-navy-950 text-gold-400 shadow-royal border border-gold-500/40 scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>{wing.name}</span>
            </button>
          ))}
        </div>

        {/* Selected Wing Showcase Card */}
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-premium mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-block bg-royal-100 text-royal-800 text-xs font-bold px-3 py-1 rounded-md">
                {selectedWingData.grades} • {selectedWingData.age}
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-950">
                {selectedWingData.name}
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                {selectedWingData.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {selectedWingData.highlights.map((h, i) => (
                  <div key={i} className="flex items-center space-x-2 text-sm font-semibold text-slate-800 bg-white p-3 rounded-xl border border-slate-200">
                    <span className="w-2 h-2 rounded-full bg-gold-500"></span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href="#admissions"
                  onClick={(e) => { e.preventDefault(); document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="inline-flex items-center space-x-2 font-bold text-royal-700 hover:text-royal-900 text-sm group cursor-pointer"
                >
                  <span>Apply for {selectedWingData.name}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-72 sm:h-96 border-4 border-white">
                <img 
                  src={selectedWingData.image} 
                  alt={selectedWingData.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent flex items-end p-6">
                  <span className="text-white text-xs font-semibold bg-navy-900/80 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                    Interactive Smart Pedagogy
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Experienced Teachers Showcase */}
        <div>
          <div className="flex flex-wrap items-end justify-between mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-royal-700">Faculty &amp; Mentorship</div>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-950 mt-1">
                Meet Our <span className="gold-gradient-text">Distinguished Educators</span>
              </h3>
            </div>
            <a 
              href="#admissions" 
              onClick={(e) => { e.preventDefault(); document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-xs sm:text-sm font-bold text-royal-700 hover:text-royal-900 flex items-center space-x-1 mt-2 sm:mt-0 cursor-pointer"
            >
              <span>Meet Educators at Admissions Desk</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachers.slice(0, 3).map((teacher) => (
              <div 
                key={teacher.id}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="h-60 overflow-hidden relative bg-navy-900">
                  <img 
                    src={teacher.image} 
                    alt={teacher.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-3 left-3 bg-navy-950/90 text-gold-400 text-xs font-bold px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {teacher.experience}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-heading text-lg font-bold text-navy-950">
                    {teacher.name}
                  </h4>
                  <p className="text-royal-600 text-xs font-bold mt-0.5">
                    {teacher.role}
                  </p>
                  <p className="text-slate-500 text-xs mt-1">
                    {teacher.qualification}
                  </p>
                  <div className="mt-3 pt-3 border-t border-slate-200 text-xs font-medium text-slate-700 flex items-center justify-between">
                    <span>Subject Specialization:</span>
                    <span className="font-bold text-navy-900">{teacher.subject}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

