
import React, { useState } from 'react';
import { AcademicLevel, Course, View, User } from '../types';
import { COURSES } from '../constants';

interface SidebarProps {
  onCourseSelect: (course: Course) => void;
  currentView: View;
  onHome: () => void;
  onViewChange: (view: View) => void;
  user: User | null;
}

const Sidebar: React.FC<SidebarProps> = ({ onCourseSelect, currentView, onHome, onViewChange, user }) => {
  const [expandedLevels, setExpandedLevels] = useState<Set<AcademicLevel>>(new Set([AcademicLevel.QUALIFIER]));

  const toggleLevel = (level: AcademicLevel) => {
    const next = new Set(expandedLevels);
    if (next.has(level)) next.delete(level);
    else next.add(level);
    setExpandedLevels(next);
  };

  const levels = Object.values(AcademicLevel);

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto hidden lg:block sticky top-16 h-[calc(100vh-64px)] transition-colors">
      <div className="p-4 space-y-6">
        <div className="space-y-1">
          <button 
            onClick={onHome}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentView === 'HOME' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard
          </button>
          
          {user && (
            <button 
              onClick={() => onViewChange('MY_CONTRIBUTIONS')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentView === 'MY_CONTRIBUTIONS' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1m-6 9l3 3m0 0l3-3m-3 3V10" />
              </svg>
              My Contributions
            </button>
          )}
        </div>

        <div>
          <h3 className="px-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">IITM Academic Path</h3>
          <div className="space-y-1">
            {levels.map((level) => (
              <div key={level}>
                <button 
                  onClick={() => toggleLevel(level)}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors group"
                >
                  <span className={`truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 ${expandedLevels.has(level) ? 'text-indigo-600 dark:text-indigo-400 font-bold' : ''}`}>
                    {level}
                  </span>
                  <svg 
                    className={`w-4 h-4 transition-transform ${expandedLevels.has(level) ? 'rotate-180' : ''}`} 
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedLevels.has(level) && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-indigo-100 dark:border-indigo-900/30 pl-2 animate-in fade-in slide-in-from-left-1 duration-200">
                    {COURSES.filter(c => c.level === level).map(course => (
                      <button 
                        key={course.id}
                        onClick={() => onCourseSelect(course)}
                        className="w-full text-left px-3 py-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 rounded-md transition-colors truncate"
                      >
                        <span className="font-mono text-[10px] opacity-60 mr-1">{course.code}</span>
                        {course.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
           <div className="bg-indigo-600 rounded-xl p-4 text-white shadow-lg shadow-indigo-600/10 relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-xs font-medium opacity-80 mb-1">Coming Soon</p>
                <h4 className="text-sm font-bold mb-2">Study Planner</h4>
                <p className="text-[10px] leading-relaxed opacity-90">AI-powered weekly schedules for your chosen courses.</p>
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
           </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
