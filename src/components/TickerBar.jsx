import React from 'react';
import { Megaphone, ArrowRight } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export default function TickerBar() {
  const { schoolInfo } = useSchool();

  const handleScrollToNotices = (e) => {
    e.preventDefault();
    document.getElementById('notices')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-gradient-to-r from-navy-900 via-royal-900 to-navy-900 text-white border-b border-gold-500/30 overflow-hidden py-2 px-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center">
        
        {/* Badge */}
        <div className="flex-shrink-0 flex items-center space-x-1.5 bg-gold-500 text-navy-950 px-3 py-1 rounded-md text-xs font-black uppercase tracking-wider mr-3 shadow-sm">
          <Megaphone className="w-3.5 h-3.5" />
          <span>Latest Notice</span>
        </div>

        {/* Marquee Ticker */}
        <div className="flex-1 overflow-hidden relative">
          <div className="whitespace-nowrap inline-block animate-marquee hover:[animation-play-state:paused] cursor-pointer text-xs sm:text-sm font-medium text-slate-200">
            <a 
              href="#notices" 
              onClick={handleScrollToNotices} 
              className="hover:text-gold-300 transition flex items-center space-x-2"
            >
              <span>{schoolInfo.tickerNotice || "Admissions Open for Academic Session 2026-27 | Pre-Primary to Class IX & XI | Register Online Today!"}</span>
              <span className="text-gold-400 font-bold ml-3 inline-flex items-center">
                View All Notices <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

