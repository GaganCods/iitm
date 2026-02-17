
import React from 'react';
import { Resource, User, ResourceType } from '../types';

interface MaterialGridProps {
  resources: Resource[];
  user: User | null;
  onUpdateResource?: (resource: Resource) => void;
  onDeleteResource?: (id: string) => void;
}

const MaterialGrid: React.FC<MaterialGridProps> = ({ resources, user }) => {
  if (resources.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800">
        <svg className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="text-slate-500 dark:text-slate-400 font-medium">No materials found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {resources.map((resource) => (
        <MaterialCard key={resource.id} resource={resource} isAdminView={user?.role === 'ADMIN'} />
      ))}
    </div>
  );
};

const MaterialCard: React.FC<{ resource: Resource, isAdminView?: boolean }> = ({ resource, isAdminView }) => {
  const getTypeColor = (type: ResourceType) => {
    switch(type) {
      case ResourceType.NOTES: return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30';
      case ResourceType.PYQ: return 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-900/30';
      case ResourceType.MINDMAP: return 'text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-900/30';
      case ResourceType.ASSIGNMENT: return 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/30';
      default: return 'text-slate-600 bg-slate-50 dark:text-slate-400 dark:bg-slate-800';
    }
  };

  const isOfficial = resource.author.toLowerCase().includes('admin') || resource.author.includes('Pranav');

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-500 transition-all hover:shadow-xl hover:shadow-indigo-500/5 group">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${getTypeColor(resource.type)}`}>
          {resource.type}
        </span>
        <div className="flex gap-1">
          {isAdminView && (
            <div className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Admin Access
            </div>
          )}
          <button className="text-slate-400 dark:text-slate-600 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
        {resource.title}
      </h3>
      
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-3 h-15">
        {resource.description || 'No description provided.'}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold capitalize transition-colors ${isOfficial ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
            {resource.author[0]}
          </div>
          <div className="text-xs">
            <div className="flex items-center gap-1">
              <p className="font-semibold text-slate-700 dark:text-slate-300">{resource.author}</p>
              {isOfficial && (
                <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              )}
            </div>
            <p className="text-slate-400 dark:text-slate-500">{resource.uploadDate}</p>
          </div>
        </div>
        
        <a 
          href={resource.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          download={resource.title + ".pdf"}
          className="bg-slate-50 dark:bg-slate-800 hover:bg-indigo-600 dark:hover:bg-indigo-600 hover:text-white text-slate-600 dark:text-slate-300 px-3 py-2 rounded-lg transition-all flex items-center gap-2 text-sm font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          PDF
        </a>
      </div>
    </div>
  );
};

export default MaterialGrid;
