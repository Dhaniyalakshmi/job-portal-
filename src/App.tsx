import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { BookmarkProvider } from './context/BookmarkContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetailWrapper from './pages/JobDetailWrapper';
import SavedJobs from './pages/SavedJobs';
import Admin from './pages/Admin';
import Docs from './pages/Docs';
import { Sparkles, Terminal, Heart, Info, FileText } from 'lucide-react';

export default function App() {
  const [toasts, setToasts] = useState<{ id: string; message: string }[]>([]);

  const triggerToast = (message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  return (
    <BookmarkProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-150 transition-colors duration-300 flex flex-col justify-between">
          <div>
            {/* Navigation Bar */}
            <Navbar />

            {/* Main Application Container */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Routes>
                <Route path="/" element={<Home onToast={triggerToast} />} />
                <Route path="/jobs" element={<Jobs onToast={triggerToast} />} />
                <Route path="/jobs/:id" element={<JobDetailWrapper onToast={triggerToast} />} />
                <Route path="/bookmarks" element={<SavedJobs onToast={triggerToast} />} />
                <Route path="/admin" element={<Admin onToast={triggerToast} />} />
                <Route path="/docs" element={<Docs />} />
              </Routes>
            </main>
          </div>

          {/* Premium Footer */}
          <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/30 backdrop-blur-md py-10 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-slate-100 dark:border-slate-800/60 pb-8">
                {/* Branding column */}
                <div className="space-y-2">
                  <span className="font-sans font-black text-lg tracking-tight text-slate-900 dark:text-white">
                    Career<span className="text-indigo-600 dark:text-indigo-400">Sphere</span>
                  </span>
                  <p className="text-xs text-slate-550 text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                    Vetted university recruitment, placement automation portals, and high-fidelity career diagnostics.
                  </p>
                </div>

                {/* Quick Navigation column */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 justify-start md:justify-center">
                  <Link to="/" className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
                  <Link to="/jobs" className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">All Openings</Link>
                  <Link to="/bookmarks" className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">Saved Jobs</Link>
                  <Link to="/admin" className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">Admin Panel</Link>
                  <Link to="/docs" className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" /> Documentation
                  </Link>
                </div>

                {/* Action indicator column */}
                <div className="flex justify-start md:justify-end">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xxs font-bold uppercase tracking-wider rounded-xl">
                    <Terminal className="w-3.5 h-3.5" /> Placement Platform v1.1.0
                  </div>
                </div>
              </div>

              {/* Legal / Copyright details */}
              <div className="flex flex-col sm:flex-row justify-between items-center pt-6 text-xxs font-semibold text-slate-400 dark:text-slate-500 gap-4">
                <span>&copy; {new Date().getFullYear()} CareerSphere. All Rights Reserved.</span>
                <span className="flex items-center gap-1">
                  Crafted for students with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> & TypeScript
                </span>
              </div>
            </div>
          </footer>

          {/* Toast Notification Container */}
          <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 pointer-events-none">
            {toasts.map((toast) => (
              <div
                key={toast.id}
                className="pointer-events-auto flex items-center gap-2.5 bg-slate-900/95 dark:bg-white/95 text-white dark:text-slate-900 px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-800 dark:border-slate-200 font-sans font-bold text-xs animate-in slide-in-from-bottom-5 duration-200"
              >
                <Sparkles className="w-4 h-4 text-indigo-400 dark:text-indigo-500 shrink-0" />
                <span>{toast.message}</span>
              </div>
            ))}
          </div>
        </div>
      </BrowserRouter>
    </BookmarkProvider>
  );
}
