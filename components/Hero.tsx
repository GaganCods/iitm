
import React from 'react';

interface HeroProps {
  onContribute: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContribute }) => {
  return (
    <div className="relative overflow-hidden bg-slate-900 rounded-3xl p-8 md:p-12 text-white">
      <div className="relative z-10 max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20 mb-6">
          Student Community Powered
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Every IITM BS Resource <br/> <span className="text-indigo-400">Under One Roof.</span>
        </h1>
        <p className="text-lg text-slate-400 mb-8 leading-relaxed">
          Access curated notes, mind maps, and past papers organized by term and course. 
          Stop wasting time in Telegram groups. Start learning.
        </p>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => {}}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/20"
          >
            Browse Materials
          </button>
          <button 
            onClick={onContribute}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-xl font-semibold transition-all"
          >
            Contribute Notes
          </button>
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 blur-3xl opacity-20 pointer-events-none">
        <div className="w-96 h-96 bg-indigo-500 rounded-full"></div>
      </div>
    </div>
  );
};

export default Hero;
