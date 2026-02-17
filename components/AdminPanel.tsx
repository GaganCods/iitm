
import React, { useState, useRef } from 'react';
import { Resource, Course, ResourceType, AcademicLevel } from '../types';

interface AdminPanelProps {
  allResources: Resource[];
  onApprove: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (resource: Resource) => void;
  courses: Course[];
}

const AdminPanel: React.FC<AdminPanelProps> = ({ allResources, onApprove, onDelete, onUpdate, courses }) => {
  const [activeTab, setActiveTab] = useState<'PENDING' | 'MANAGE' | 'ADD'>('PENDING');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Resource>>({});
  
  // Quick Add State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [quickAddForm, setQuickAddForm] = useState({
    title: '',
    courseId: courses[0]?.id || '',
    type: ResourceType.NOTES,
    description: '',
    fileBase64: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const pendingResources = allResources.filter(r => !r.approved);
  const approvedResources = allResources.filter(r => r.approved);

  const startEditing = (resource: Resource) => {
    setEditingId(resource.id);
    setEditForm(resource);
  };

  const saveEdit = () => {
    if (editingId && editForm) {
      onUpdate({ ...allResources.find(r => r.id === editingId)!, ...editForm } as Resource);
      setEditingId(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onloadend = () => {
        setQuickAddForm(prev => ({ ...prev, fileBase64: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickAddForm.fileBase64) return alert("Please select a PDF file.");

    const newResource: Resource = {
      id: 'admin-upload-' + Math.random().toString(36).substr(2, 9),
      title: quickAddForm.title,
      courseId: quickAddForm.courseId,
      type: quickAddForm.type,
      author: 'Admin (Pranav)',
      uploadDate: new Date().toISOString().split('T')[0],
      downloadUrl: quickAddForm.fileBase64,
      description: quickAddForm.description,
      approved: true
    };

    onUpdate(newResource); // Reusing update as it will be caught by state logic in App
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setQuickAddForm({
        title: '',
        courseId: courses[0]?.id || '',
        type: ResourceType.NOTES,
        description: '',
        fileBase64: ''
      });
    }, 2000);
  };

  const ResourceItem: React.FC<{ resource: Resource; showApproval?: boolean }> = ({ resource, showApproval = false }) => {
    const isEditing = editingId === resource.id;

    if (isEditing) {
      return (
        <div className="bg-indigo-50 dark:bg-indigo-900/10 rounded-2xl p-6 border-2 border-indigo-200 dark:border-indigo-800 animate-in fade-in duration-200">
          <div className="grid gap-4">
            <input 
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 font-bold"
              value={editForm.title}
              onChange={e => setEditForm({...editForm, title: e.target.value})}
              placeholder="Title"
            />
            <textarea 
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm"
              value={editForm.description}
              onChange={e => setEditForm({...editForm, description: e.target.value})}
              placeholder="Description"
            />
            <div className="grid grid-cols-2 gap-3">
              <select 
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm"
                value={editForm.courseId}
                onChange={e => setEditForm({...editForm, courseId: e.target.value})}
              >
                {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select 
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm"
                value={editForm.type}
                onChange={e => setEditForm({...editForm, type: e.target.value as ResourceType})}
              >
                {Object.values(ResourceType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="flex gap-2 justify-end">
              <button onClick={() => setEditingId(null)} className="px-4 py-2 text-slate-500 hover:text-slate-700 font-bold">Cancel</button>
              <button onClick={saveEdit} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-indigo-600/20">Save Changes</button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded uppercase">{resource.type}</span>
            <span className="text-xs text-slate-400 dark:text-slate-500">{courses.find(c => c.id === resource.courseId)?.name}</span>
          </div>
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg mb-1">{resource.title}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2 line-clamp-1">{resource.description}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-400">
            <span>By: <span className="font-semibold text-slate-600 dark:text-slate-300">{resource.author}</span></span>
            <span>Uploaded: {resource.uploadDate}</span>
          </div>
        </div>
        
        <div className="flex gap-2">
          {showApproval && (
            <button 
              onClick={() => onApprove(resource.id)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all"
            >
              Approve
            </button>
          )}
          <button 
            onClick={() => startEditing(resource)}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors"
            title="Edit"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <button 
            onClick={() => onDelete(resource.id)}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
            title="Delete Permanently"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Admin Hub</h1>
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('PENDING')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'PENDING' ? 'bg-white dark:bg-slate-700 shadow text-indigo-600 dark:text-indigo-400' : 'text-slate-500'}`}
          >
            Pending ({pendingResources.length})
          </button>
          <button 
            onClick={() => setActiveTab('MANAGE')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'MANAGE' ? 'bg-white dark:bg-slate-700 shadow text-indigo-600 dark:text-indigo-400' : 'text-slate-500'}`}
          >
            Repository ({approvedResources.length})
          </button>
          <button 
            onClick={() => setActiveTab('ADD')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'ADD' ? 'bg-white dark:bg-slate-700 shadow text-indigo-600 dark:text-indigo-400' : 'text-slate-500'}`}
          >
            Direct Upload
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {activeTab === 'PENDING' && (
          pendingResources.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800">
               <svg className="w-16 h-16 text-emerald-100 dark:text-emerald-900/30 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
               </svg>
               <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">Queue Empty</h3>
               <p className="text-sm text-slate-500 dark:text-slate-400">All submissions have been reviewed.</p>
            </div>
          ) : (
            pendingResources.map(r => <ResourceItem key={r.id} resource={r} showApproval />)
          )
        )}

        {activeTab === 'MANAGE' && (
          approvedResources.length === 0 ? (
            <div className="text-center py-12">
               <p className="text-slate-500">No approved resources in the library yet.</p>
            </div>
          ) : (
            approvedResources.map(r => <ResourceItem key={r.id} resource={r} />)
          )
        )}

        {activeTab === 'ADD' && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm animate-in fade-in duration-300">
            <div className="max-w-2xl mx-auto">
              <div className="mb-8">
                <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Populate Repository</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Add materials directly to courses. These will go live instantly.</p>
              </div>

              {isSuccess ? (
                <div className="text-center py-20 animate-in zoom-in-95">
                  <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600 dark:text-emerald-400">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Resource Added!</h3>
                  <p className="text-sm text-slate-500">Redirecting to next upload...</p>
                </div>
              ) : (
                <form onSubmit={handleQuickAdd} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Course Level & Name</label>
                      <select 
                        required
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-slate-200"
                        value={quickAddForm.courseId}
                        onChange={e => setQuickAddForm({...quickAddForm, courseId: e.target.value})}
                      >
                        {Object.values(AcademicLevel).map(level => (
                          <optgroup key={level} label={level} className="font-bold bg-slate-100 dark:bg-slate-800">
                            {courses.filter(c => c.level === level).map(course => (
                              <option key={course.id} value={course.id}>{course.code} - {course.name}</option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Material Type</label>
                      <select 
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-slate-200"
                        value={quickAddForm.type}
                        onChange={e => setQuickAddForm({...quickAddForm, type: e.target.value as ResourceType})}
                      >
                        {Object.values(ResourceType).map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Resource Title</label>
                    <input 
                      required
                      placeholder="e.g. Qualifier Term Complete PYQ Set"
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-slate-200"
                      value={quickAddForm.title}
                      onChange={e => setQuickAddForm({...quickAddForm, title: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">File Attachment (PDF)</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${quickAddForm.fileBase64 ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/20' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-400'}`}
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept=".pdf" 
                        className="hidden" 
                      />
                      <svg className={`w-10 h-10 mx-auto mb-2 ${quickAddForm.fileBase64 ? 'text-indigo-600' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {quickAddForm.fileBase64 ? 'PDF Attached & Ready' : 'Click to select PDF document'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Brief Description</label>
                    <textarea 
                      rows={3}
                      placeholder="Add helpful context for students..."
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all dark:text-slate-200 resize-none"
                      value={quickAddForm.description}
                      onChange={e => setQuickAddForm({...quickAddForm, description: e.target.value})}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-indigo-600/20 transition-all active:scale-[0.98]"
                  >
                    Add to Repository
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
