
import React from 'react';
import { Resource, User, Course } from '../types';
import MaterialGrid from './MaterialGrid';

interface MyContributionsProps {
  resources: Resource[];
  user: User;
  courses: Course[];
  onDeleteResource: (id: string) => void;
  onNavigateHome: () => void;
}

const MyContributions: React.FC<MyContributionsProps> = ({ resources, user, courses, onDeleteResource, onNavigateHome }) => {
  const approved = resources.filter(r => r.approved);
  const pending = resources.filter(r => !r.approved);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">My Contributions</h1>
          <p className="text-slate-500 dark:text-slate-400">Track your shared materials and their approval status.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white dark:bg-slate-900 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm text-center min-w-[100px]">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total</p>
            <p className="text-xl font-black text-slate-800 dark:text-slate-100">{resources.length}</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 px-4 py-2 rounded-2xl border border-emerald-100 dark:border-emerald-800/30 shadow-sm text-center min-w-[100px]">
            <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Live</p>
            <p className="text-xl font-black text-emerald-700 dark:text-emerald-300">{approved.length}</p>
          </div>
          <div className="bg-amber-50 dark:bg-amber-900/20 px-4 py-2 rounded-2xl border border-amber-100 dark:border-amber-800/30 shadow-sm text-center min-w-[100px]">
            <p className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Pending</p>
            <p className="text-xl font-black text-amber-700 dark:text-amber-300">{pending.length}</p>
          </div>
        </div>
      </div>

      {resources.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-16 text-center border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-600 dark:text-indigo-400">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">You haven't shared anything yet</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-8">
            Help your fellow students by uploading notes, previous year questions, or mind maps.
          </p>
          <button 
            onClick={onNavigateHome}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20"
          >
            Go to Home
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {pending.length > 0 && (
            <section>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Pending Review ({pending.length})</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pending.map(resource => (
                  <div key={resource.id} className="relative group">
                    <div className="absolute top-4 right-4 z-10">
                      <button 
                        onClick={() => onDeleteResource(resource.id)}
                        className="bg-red-50 dark:bg-red-900/30 text-red-500 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                        title="Cancel Submission"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <div className="opacity-75 grayscale-[0.5]">
                      <ContributionCard resource={resource} courses={courses} />
                    </div>
                    <div className="mt-3 px-2 flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                       <p className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider">Awaiting Admin Review</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {approved.length > 0 && (
            <section>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Approved & Live ({approved.length})</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
              </div>
              <MaterialGrid resources={approved} user={user} />
            </section>
          )}
        </div>
      )}
    </div>
  );
};

const ContributionCard: React.FC<{ resource: Resource, courses: Course[] }> = ({ resource, courses }) => {
  const course = courses.find(c => c.id === resource.courseId);
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-start mb-4">
        <span className="px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
          {resource.type}
        </span>
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1 truncate">{resource.title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{course?.name || 'Unknown Course'}</p>
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[10px] text-slate-400">{resource.uploadDate}</span>
        <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-[10px] font-bold text-indigo-600">
          {resource.author[0]}
        </div>
      </div>
    </div>
  );
};

export default MyContributions;
