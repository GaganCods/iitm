
import React from 'react';
import { User, View } from '../types';

interface NavbarProps {
  user: User | null;
  onLogin: (role: 'STUDENT' | 'ADMIN') => void;
  onLogout: () => void;
  onViewChange: (view: View) => void;
  onSearch: (query: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  toggleCalculator: () => void;
  pendingCount?: number;
}

const Navbar: React.FC<NavbarProps> = ({ 
  user, 
  onLogin, 
  onLogout, 
  onViewChange, 
  onSearch, 
  isDarkMode, 
  toggleDarkMode,
  toggleCalculator,
  pendingCount = 0
}) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between z-50 transition-colors">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => onViewChange('HOME')}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">IITM</div>
        <div className="hidden md:block">
          <h1 className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight">BS Resource Hub</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Official Student Community</p>
        </div>
      </div>

      <div className="flex-1 max-w-xl mx-4">
        <div className="relative">
          <input 
            type="text"
            placeholder="Search notes, PYQs, courses..."
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full py-2 px-10 focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all dark:text-slate-200 dark:placeholder-slate-500"
            onChange={(e) => onSearch(e.target.value)}
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button 
          onClick={toggleCalculator}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Scientific Calculator"
          title="Scientific Calculator"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </button>

        <button 
          onClick={toggleDarkMode}
          className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {user ? (
          <div className="flex items-center gap-2 sm:gap-3">
            {user.role === 'ADMIN' && (
              <button 
                onClick={() => onViewChange('ADMIN_DASHBOARD')}
                className="relative text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all"
              >
                Admin Panel
                {pendingCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white font-bold ring-2 ring-white dark:ring-slate-900">
                    {pendingCount}
                  </span>
                )}
              </button>
            )}
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{user.role}</p>
            </div>
            <button 
              onClick={onLogout}
              className="p-2 hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 rounded-lg transition-colors"
              title="Logout"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button 
              onClick={() => onLogin('STUDENT')}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Login
            </button>
            <button 
              onClick={() => onLogin('ADMIN')}
              className="bg-slate-800 dark:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-900 dark:hover:bg-slate-600 transition-colors shadow-sm hidden sm:block"
            >
              Admin
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
