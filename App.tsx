
import React, { useState, useMemo, useEffect } from 'react';
import { View, User, Course, Resource, AcademicLevel, ResourceType } from './types';
import { COURSES, MOCK_RESOURCES } from './constants';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import MaterialGrid from './components/MaterialGrid';
import SubmissionModal from './components/SubmissionModal';
import AdminPanel from './components/AdminPanel';
import CourseDetails from './components/CourseDetails';
import AITutor from './components/AITutor';
import ScientificCalculator from './components/ScientificCalculator';
import MyContributions from './components/MyContributions';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>('HOME');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [allResources, setAllResources] = useState<Resource[]>(MOCK_RESOURCES);
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const pendingCount = useMemo(() => 
    allResources.filter(r => !r.approved).length, 
  [allResources]);

  // Filter resources for "My Contributions"
  const myResources = useMemo(() => {
    if (!currentUser) return [];
    return allResources.filter(r => 
      r.authorEmail === currentUser.email || 
      (r.author === currentUser.name && currentUser.role === 'ADMIN')
    );
  }, [allResources, currentUser]);

  // Filter logic for main views
  const filteredResources = useMemo(() => {
    let resources = allResources.filter(r => r.approved || (currentUser?.role === 'ADMIN'));
    
    if (searchQuery) {
      resources = resources.filter(r => 
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (currentView === 'COURSE_DETAILS' && selectedCourse) {
      resources = resources.filter(r => r.courseId === selectedCourse.id);
    }

    return resources;
  }, [allResources, searchQuery, currentView, selectedCourse, currentUser]);

  const handleLogin = (role: 'STUDENT' | 'ADMIN') => {
    setCurrentUser({
      id: role === 'ADMIN' ? 'admin-1' : 'user-' + Math.floor(Math.random() * 1000),
      email: role === 'ADMIN' ? 'admin@iitm.ac.in' : 'learner@example.com',
      name: role === 'ADMIN' ? 'Pranav (Admin)' : 'Guest Learner',
      role
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('HOME');
  };

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setCurrentView('COURSE_DETAILS');
  };

  const handleResourceUpload = (newResource: Resource) => {
    setAllResources(prev => [...prev, newResource]);
  };

  const handleApprove = (id: string) => {
    setAllResources(prev => prev.map(r => r.id === id ? { ...r, approved: true } : r));
  };

  const handleUpdateResource = (updatedResource: Resource) => {
    setAllResources(prev => prev.map(r => r.id === updatedResource.id ? updatedResource : r));
  };

  const handleDelete = (id: string) => {
    setAllResources(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar 
        user={currentUser} 
        onLogin={handleLogin} 
        onLogout={handleLogout}
        onViewChange={setCurrentView}
        onSearch={setSearchQuery}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        toggleCalculator={() => setIsCalculatorOpen(!isCalculatorOpen)}
        pendingCount={pendingCount}
      />

      <div className="flex flex-1 pt-16">
        <Sidebar 
          user={currentUser}
          onCourseSelect={handleCourseSelect}
          currentView={currentView}
          onViewChange={setCurrentView}
          onHome={() => {
            setCurrentView('HOME');
            setSelectedCourse(null);
          }}
        />

        <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24">
          {currentView === 'HOME' && (
            <>
              <Hero onContribute={() => setIsSubmissionModalOpen(true)} />
              
              {/* Admin Quick Review Strip */}
              {currentUser?.role === 'ADMIN' && pendingCount > 0 && (
                <div className="mt-8 bg-indigo-600 rounded-2xl p-4 flex items-center justify-between text-white shadow-lg animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold">Review Queue</h3>
                      <p className="text-sm opacity-90">{pendingCount} materials are waiting for your approval.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setCurrentView('ADMIN_DASHBOARD')}
                    className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors"
                  >
                    Go to Panel
                  </button>
                </div>
              )}

              <div className="mt-12 space-y-12">
                {Object.values(AcademicLevel).map((level) => {
                  const levelResources = filteredResources.filter(r => {
                    const course = COURSES.find(c => c.id === r.courseId);
                    return course?.level === level && r.approved;
                  });
                  
                  if (levelResources.length === 0) return null;

                  return (
                    <section key={level} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="flex items-center gap-4 mb-6">
                        <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">{level}</h2>
                        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
                      </div>
                      <MaterialGrid 
                        resources={levelResources.slice(0, 3)} 
                        user={currentUser}
                        onUpdateResource={handleUpdateResource}
                        onDeleteResource={handleDelete}
                      />
                    </section>
                  );
                })}
              </div>
            </>
          )}

          {currentView === 'COURSE_DETAILS' && selectedCourse && (
            <CourseDetails 
              course={selectedCourse} 
              resources={filteredResources}
              user={currentUser}
              onUpload={() => setIsSubmissionModalOpen(true)}
              onUpdateResource={handleUpdateResource}
              onDeleteResource={handleDelete}
            />
          )}

          {currentView === 'MY_CONTRIBUTIONS' && currentUser && (
            <MyContributions 
              resources={myResources}
              user={currentUser}
              courses={COURSES}
              onDeleteResource={handleDelete}
              onNavigateHome={() => setCurrentView('HOME')}
            />
          )}

          {currentView === 'ADMIN_DASHBOARD' && currentUser?.role === 'ADMIN' && (
            <AdminPanel 
              allResources={allResources}
              onApprove={handleApprove}
              onDelete={handleDelete}
              onUpdate={handleUpdateResource}
              courses={COURSES}
            />
          )}

          {/* Footer content remains same */}
          <footer className="mt-20 pt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center gap-6">
            <div className="text-center">
              <p className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">Created by Pranav</p>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Connect with me</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="mailto:chavanpranav428193@gmail.com" className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 px-6 py-3 rounded-2xl font-bold hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Email Me
              </a>
              <a href="https://www.linkedin.com/in/pranav-pranav-chavan-25595a361" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-2xl font-bold hover:bg-[#0077b5] hover:text-white dark:hover:bg-[#0077b5] dark:hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                LinkedIn
              </a>
              <a href="https://www.instagram.com/pranavchavan__4281" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-6 py-3 rounded-2xl font-bold hover:bg-[#E4405F] hover:text-white dark:hover:bg-[#E4405F] dark:hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                Instagram
              </a>
            </div>
          </footer>
        </main>
      </div>

      <ScientificCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
      <AITutor activeCourse={selectedCourse} />

      <SubmissionModal 
        isOpen={isSubmissionModalOpen}
        onClose={() => setIsSubmissionModalOpen(false)}
        courses={COURSES}
        onUpload={handleResourceUpload}
        user={currentUser}
      />
    </div>
  );
};

export default App;
