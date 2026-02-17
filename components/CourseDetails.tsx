
import React, { useEffect, useState } from 'react';
import { Course, Resource, User } from '../types';
import MaterialGrid from './MaterialGrid';
import { getResourceSummary, suggestTopics } from '../geminiService';

interface CourseDetailsProps {
  course: Course;
  resources: Resource[];
  user: User | null;
  onUpload: () => void;
  onUpdateResource: (resource: Resource) => void;
  onDeleteResource: (id: string) => void;
}

const CourseDetails: React.FC<CourseDetailsProps> = ({ 
  course, resources, user, onUpload, onUpdateResource, onDeleteResource 
}) => {
  const [aiTip, setAiTip] = useState<string>('');
  const [loadingTip, setLoadingTip] = useState(false);
  const [topics, setTopics] = useState<string[]>([]);

  useEffect(() => {
    const fetchAiData = async () => {
      setLoadingTip(true);
      const tip = await getResourceSummary('the final exams', course.name);
      setAiTip(tip);
      const suggested = await suggestTopics(course.name);
      setTopics(suggested);
      setLoadingTip(false);
    };
    fetchAiData();
  }, [course]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden transition-colors">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-400 ring-1 ring-inset ring-indigo-700/10 dark:ring-indigo-400/20 mb-2">
                Term {course.term} • {course.code}
              </span>
              <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100 mb-2">{course.name}</h1>
              <p className="text-slate-500 dark:text-slate-400 font-medium">{course.level}</p>
            </div>
            <button 
              onClick={onUpload}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Upload Material
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-100 dark:border-slate-700">
               <div className="flex items-center gap-2 mb-3">
                 <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.657 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                 </div>
                 <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tight">AI Study Tip</h4>
               </div>
               <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                 {loadingTip ? 'Consulting Gemini...' : aiTip || 'Preparing smart tips for you...'}
               </p>
             </div>

             <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-100 dark:border-slate-700">
               <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tight mb-3">High Yield Topics</h4>
               <div className="flex flex-wrap gap-2">
                 {topics.length > 0 ? topics.map(topic => (
                   <span key={topic} className="px-3 py-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-full text-xs text-slate-600 dark:text-slate-300 font-medium transition-colors">
                     {topic}
                   </span>
                 )) : (
                   <div className="text-xs text-slate-400 dark:text-slate-500 italic">Fetching topics...</div>
                 )}
               </div>
             </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-50 dark:bg-indigo-900/10 rounded-full -mb-32 -mr-32 blur-3xl opacity-50 pointer-events-none"></div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Available Resources ({resources.length})</h2>
        </div>
        <MaterialGrid 
          resources={resources} 
          user={user} 
          onUpdateResource={onUpdateResource}
          onDeleteResource={onDeleteResource}
        />
      </div>
    </div>
  );
};

export default CourseDetails;
