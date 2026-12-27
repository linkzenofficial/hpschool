import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { defaultTestimonials } from '../data/defaultData';

const extraFeedback = [
  {
    id: "tst-4",
    name: "Afreen Sultana",
    role: "Class IX Student (Hostel Resident)",
    rating: 5,
    comment: "The robotics lab and evening study hours in the hostel have transformed how I prepare for exams. The teachers are always available to clarify doubts, and my hostel friends feel like family.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "tst-5",
    name: "Mr. Rajib Kalita",
    role: "Senior Science Faculty",
    rating: 5,
    comment: "Teaching at Horizon is inspiring because the management provides modern scientific equipment and an environment where students actively inquire and build real-world models.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  }
];

export default function TestimonialsSection() {
  const testimonials = [...defaultTestimonials, ...extraFeedback];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-royal-100 border border-royal-200 text-royal-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-royal-600" />
            <span>Community Voices</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-950">
            Trusted by <span className="gold-gradient-text">Parents &amp; Students</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Read authentic feedback from parents, students, and educators experiencing the Horizon Public School standard of education.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl border border-slate-200/90 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Quote & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-gold-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-500" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-slate-200 group-hover:text-gold-400 transition-colors" />
                </div>

                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center space-x-3.5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold-400"
                />
                <div>
                  <h4 className="font-heading text-sm font-bold text-navy-950">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

