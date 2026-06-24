import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Briefcase, Award, DollarSign, Bookmark, BookmarkCheck, ArrowRight, Calendar } from 'lucide-react';
import { Job } from '../types';
import { useBookmarks } from '../context/BookmarkContext';

interface JobCardProps {
  key?: string | number;
  job: Job;
  onSelect?: () => void;
  onToast?: (message: string) => void;
}

export default function JobCard({ job, onSelect, onToast }: JobCardProps) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
  const bookmarked = isBookmarked(job._id);

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (bookmarked) {
      removeBookmark(job._id);
      if (onToast) onToast(`Removed ${job.jobRole} from saved jobs.`);
    } else {
      addBookmark(job._id);
      if (onToast) onToast(`Bookmarked ${job.jobRole}!`);
    }
  };

  // Generate deterministic gradient background for company avatar placeholder
  const getAvatarGradient = (name: string) => {
    const colors = [
      'from-blue-500 to-indigo-600',
      'from-emerald-500 to-teal-600',
      'from-violet-500 to-purple-600',
      'from-amber-500 to-orange-600',
      'from-rose-500 to-pink-600',
      'from-cyan-500 to-blue-600',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  const formattedDeadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'No Deadline';

  return (
    <div
      id={`job-card-${job._id}`}
      className="group relative bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 hover:shadow-xl hover:shadow-slate-100/50 dark:hover:shadow-none hover:-translate-y-1 p-6 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Top Section */}
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4">
            {/* Company Avatar */}
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${getAvatarGradient(job.companyName)} text-white font-sans font-black flex items-center justify-center shadow-md shadow-slate-200/30 dark:shadow-none`}>
              {job.companyName.substring(0, 2).toUpperCase()}
            </div>
            {/* Role & Company Name */}
            <div>
              <h4 className="font-sans font-bold text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {job.jobRole}
              </h4>
              <p className="font-sans font-semibold text-sm text-indigo-600 dark:text-indigo-400">
                {job.companyName}
              </p>
            </div>
          </div>

          {/* Bookmark Button */}
          <button
            id={`bookmark-btn-${job._id}`}
            onClick={handleBookmarkToggle}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              bookmarked
                ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 shadow-sm shadow-indigo-100 dark:shadow-none'
                : 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-200/60 dark:border-slate-800/80 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
            }`}
            aria-label="Toggle Bookmark"
          >
            {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/30 px-3 py-2 rounded-xl">
            <MapPin className="w-3.5 h-3.5 text-indigo-500/80 dark:text-indigo-400/80" />
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/30 px-3 py-2 rounded-xl">
            <Award className="w-3.5 h-3.5 text-indigo-500/80 dark:text-indigo-400/80" />
            <span className="truncate">{job.experience}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/30 px-3 py-2 rounded-xl col-span-2">
            <DollarSign className="w-3.5 h-3.5 text-indigo-500/80 dark:text-indigo-400/80" />
            <span className="truncate">{job.salary}</span>
          </div>
        </div>

        {/* Description Snippet */}
        <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
          {job.description}
        </p>

        {/* Skills Tags */}
        <div className="flex flex-wrap gap-1.5 mt-5">
          {job.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="text-xxs font-bold px-2 py-1 rounded-lg bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-500/5 text-indigo-600 dark:text-indigo-400"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="text-xxs font-bold px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Card Footer / Action */}
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xxs font-bold text-slate-400 dark:text-slate-500">
          <Calendar className="w-3.5 h-3.5" />
          Apply by: {formattedDeadline}
        </span>
        <Link
          id={`job-details-btn-${job._id}`}
          to={`/jobs/${job._id}`}
          onClick={onSelect}
          className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform"
        >
          View Details
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
