
import React, { useState, useEffect, useRef } from 'react';
import { Course, Resource, ResourceType, User } from '../types';

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  courses: Course[];
  onUpload: (resource: Resource) => void;
  user: User | null;
}

const SubmissionModal: React.FC<SubmissionModalProps> = ({ isOpen, onClose, courses, onUpload, user }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string>('');
  
  const [formData, setFormData] = useState({
    title: '',
    email: '',
    courseId: courses[0]?.id || '',
    type: ResourceType.NOTES,
    description: ''
  });

  useEffect(() => {
    if (user && isOpen) {
      setFormData(prev => ({ ...prev, email: user.email }));
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFileBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else if (file) {
      alert("Please select a valid PDF file.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileBase64) {
      alert("Please select a PDF file to upload.");
      return;
    }

    const newResource: Resource = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      courseId: formData.courseId,
      type: formData.type,
      author: user?.name || formData.email.split('@')[0] || 'Contributor',
      authorEmail: formData.email,
      uploadDate: new Date().toISOString().split('T')[0],
      downloadUrl: fileBase64, // The base64 string allows the browser to "download" the file
      description: formData.description,
      approved: user?.role === 'ADMIN'
    };

    onUpload(newResource);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setFormData({ 
      title: '', 
      email: user?.email || '', 
      courseId: courses[0]?.id || '', 
      type: ResourceType.NOTES, 
      description: '' 
    });
    setSelectedFile(null);
    setFileBase64('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm transition-colors" onClick={onClose} />
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden transition-colors border border-transparent dark:border-slate-800">
        <div className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Share Resource</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Resource Title</label>
              <input 
                required
                type="text"
                placeholder="e.g., Week 4 Notes on Recursion"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-slate-100 transition-colors"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>

            {/* File Upload Area */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Upload PDF</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                  selectedFile 
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/10' 
                    : 'border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept=".pdf" 
                  className="hidden" 
                />
                <svg className={`w-8 h-8 mx-auto mb-2 ${selectedFile ? 'text-indigo-600' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                {selectedFile ? (
                  <div className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate max-w-xs mx-auto">
                    {selectedFile.name}
                    <p className="text-[10px] text-indigo-500 mt-1">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Ready</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 dark:text-slate-400">Click or drag to upload PDF</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Course</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-slate-100 transition-colors"
                  value={formData.courseId}
                  onChange={e => setFormData({...formData, courseId: e.target.value})}
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.id} className="dark:bg-slate-900">{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Type</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-slate-100 transition-colors"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value as ResourceType})}
                >
                  {Object.values(ResourceType).map(t => (
                    <option key={t} value={t} className="dark:bg-slate-900">{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Brief Description</label>
              <textarea 
                rows={2}
                placeholder="What is this file about?"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none dark:text-slate-100 transition-colors"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/20 mt-2"
            >
              Submit for Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmissionModal;
