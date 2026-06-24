import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBookmarks } from '../context/BookmarkContext';
import { Job } from '../types';
import JobCard from '../components/JobCard';
import { Bookmark, Sparkles, FolderOpen, Loader2, ArrowRight } from 'lucide-react';

interface SavedJobsProps {
  onToast: (msg: string) => void;
}

export default function SavedJobs({ onToast }: SavedJobsProps) {
  const { bookmarkedIds } = useBookmarks();
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/jobs')
      .then((res) => {
        if (!res.ok) throw new Error('Could not read jobs database');
        return res.json();
      })
      .then((data: Job[]) => {
        // Filter jobs matching bookmarkedIds
        const bookmarked = data.filter((job) => bookmarkedIds.includes(job._id));
        setSavedJobs(bookmarked);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error listing saved jobs:', err);
        setLoading(false);
      });
  }, [bookmarkedIds]);

  return (
    <div className="space-y-8 py-4 animate-in fade-in duration-300">
      {/* Header Info */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-sans font-black text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight flex items-center justify-center gap-2">
          <Bookmark className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          Bookmarks & Saved Jobs
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Track interest, coordinate deadlines, and prepare applications for your saved corporate openings.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-sm font-semibold text-slate-400 dark:text-slate-500">Parsing bookmarks cache...</p>
        </div>
      ) : savedJobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white/50 dark:bg-slate-900/40 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800 text-center px-4 max-w-2xl mx-auto">
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 mb-4">
            <FolderOpen className="w-8 h-8" />
          </div>
          <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white mb-2">No Saved Postings</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
            You haven't bookmarked any jobs yet. When browsing openings, click the bookmark icon on any card to save it here for offline reference.
          </p>
          <Link
            id="browse-listings-redirect-btn"
            to="/jobs"
            className="px-5 py-3 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-sm hover:bg-indigo-700 dark:hover:bg-indigo-600 shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            Browse Listings
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6 max-w-5xl mx-auto">
          {/* Header count badge banner */}
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">
              Tracking <span className="text-indigo-600 dark:text-indigo-400 font-bold">{savedJobs.length}</span> positions
            </span>
            <span className="text-xxs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/30 px-3 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> Synchronized with LocalStorage
            </span>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedJobs.map((job) => (
              <JobCard key={job._id} job={job} onToast={onToast} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
