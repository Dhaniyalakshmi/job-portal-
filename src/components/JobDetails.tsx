import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  MapPin,
  Briefcase,
  Award,
  DollarSign,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Building2,
  Mail,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Send,
} from 'lucide-react';
import { Job } from '../types';
import { useBookmarks } from '../context/BookmarkContext';

interface JobDetailsProps {
  job: Job;
  onToast?: (message: string) => void;
}

export default function JobDetails({ job, onToast }: JobDetailsProps) {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
  const navigate = useNavigate();
  const bookmarked = isBookmarked(job._id);
  const [applied, setApplied] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', resumeUrl: '', coverLetter: '' });

  const handleBookmarkToggle = () => {
    if (bookmarked) {
      removeBookmark(job._id);
      if (onToast) onToast('Removed from saved jobs.');
    } else {
      addBookmark(job._id);
      if (onToast) onToast('Job added to saved bookmarks!');
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    setShowApplyModal(false);
    if (onToast) onToast(`Application submitted successfully for ${job.jobRole}!`);
  };

  const formattedDeadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'No Deadline Specified';

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        id="job-details-back-btn"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors py-2 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Listings
      </button>

      {/* Hero Banner Card */}
      <div className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-slate-800/60 overflow-hidden shadow-xl shadow-slate-100/50 dark:shadow-none transition-all duration-300">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        
        <div className="p-6 md:p-8 pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex gap-5 items-center">
            {/* Dynamic Company Avatar Placeholder */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 text-white font-sans font-black text-2xl flex items-center justify-center shadow-lg shadow-indigo-500/10 dark:shadow-none">
              {job.companyName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-900 dark:text-white tracking-tight">
                {job.jobRole}
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-slate-500 dark:text-slate-400 font-medium">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold">{job.companyName}</span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  {job.location}
                </span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  {job.jobType || 'Full-time'}
                </span>
              </div>
            </div>
          </div>

          {/* Core Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Save Bookmark button */}
            <button
              id="details-bookmark-btn"
              onClick={handleBookmarkToggle}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border font-bold text-sm transition-all cursor-pointer ${
                bookmarked
                  ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              {bookmarked ? (
                <>
                  <BookmarkCheck className="w-4.5 h-4.5" /> Saved
                </>
              ) : (
                <>
                  <Bookmark className="w-4.5 h-4.5" /> Save Job
                </>
              )}
            </button>

            {/* Apply button */}
            <button
              id="details-apply-btn"
              disabled={applied}
              onClick={() => setShowApplyModal(true)}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm shadow-md transition-all cursor-pointer ${
                applied
                  ? 'bg-emerald-500 text-white cursor-not-allowed shadow-none'
                  : 'bg-indigo-600 dark:bg-indigo-500 text-white hover:bg-indigo-700 dark:hover:bg-indigo-600 shadow-indigo-500/15'
              }`}
            >
              {applied ? (
                <>
                  <CheckCircle2 className="w-4.5 h-4.5" /> Applied
                </>
              ) : (
                <>
                  <Send className="w-4.5 h-4.5" /> Apply Now
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick Parameters Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 px-6 py-5 gap-4">
          <div className="space-y-0.5">
            <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-indigo-500/60" /> Salary Budget
            </span>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{job.salary}</p>
          </div>
          <div className="space-y-0.5">
            <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-indigo-500/60" /> Experience Req.
            </span>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{job.experience}</p>
          </div>
          <div className="space-y-0.5">
            <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-500/60" /> Deadline
            </span>
            <p className="text-sm font-bold text-rose-600 dark:text-rose-400">{formattedDeadline}</p>
          </div>
          <div className="space-y-0.5">
            <span className="text-xxs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-indigo-500/60" /> Job Type
            </span>
            <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{job.jobType || 'Full-time'}</p>
          </div>
        </div>
      </div>

      {/* Body Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Details (Col Span 2) */}
        <div className="md:col-span-2 space-y-6">
          {/* Job Description */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-slate-800/60 p-6 md:p-8 space-y-4">
            <h3 className="font-sans font-extrabold text-lg text-slate-900 dark:text-white tracking-tight flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <Sparkles className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
              Position Overview
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </div>

          {/* Eligibility Criteria */}
          {job.eligibility && (
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-slate-800/60 p-6 md:p-8 space-y-4">
              <h3 className="font-sans font-extrabold text-lg text-slate-900 dark:text-white tracking-tight flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                <CheckCircle2 className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400" />
                Eligibility & Candidate Profile
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                {job.eligibility}
              </p>
            </div>
          )}
        </div>

        {/* Sidebar details (Col Span 1) */}
        <div className="space-y-6">
          {/* Required Skills */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-slate-800/60 p-6 space-y-4">
            <h4 className="font-sans font-extrabold text-base text-slate-900 dark:text-white tracking-tight border-b border-slate-100 dark:border-slate-800/80 pb-3">
              Required Core Skills
            </h4>
            <div className="flex flex-col gap-2">
              {job.skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-indigo-50/30 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 text-xs font-semibold"
                >
                  <div className="w-1.5 h-1.5 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Company Information */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-slate-800/60 p-6 space-y-4">
            <h4 className="font-sans font-extrabold text-base text-slate-900 dark:text-white tracking-tight border-b border-slate-100 dark:border-slate-800/80 pb-3">
              About the Company
            </h4>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed font-medium">
              {job.companyInfo || `${job.companyName} is a top tier employer offering exciting growth pipelines and competitive compensation schemas for technology practitioners.`}
            </p>
            <div className="space-y-2 pt-2 text-xs font-medium border-t border-slate-100 dark:border-slate-800/60">
              {job.contactEmail && (
                <a
                  href={`mailto:${job.contactEmail}?subject=Application for ${job.jobRole}`}
                  className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{job.contactEmail}</span>
                </a>
              )}
              <div className="flex items-center gap-2 text-slate-500">
                <Building2 className="w-4 h-4 text-slate-400" />
                <span>Private Placement Pool</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <div
            onClick={() => setShowApplyModal(false)}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity"
          />
          {/* Modal Content */}
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200">
            <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white mb-2">
              Apply for {job.jobRole}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              at <span className="text-indigo-600 dark:text-indigo-400 font-bold">{job.companyName}</span>
            </p>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  id="apply-form-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  id="apply-form-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Resume Link (PDF/Drive)
                </label>
                <input
                  id="apply-form-resume"
                  type="url"
                  required
                  value={formData.resumeUrl}
                  onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                  placeholder="https://drive.google.com/your-resume.pdf"
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Brief Pitch / Cover Letter (Optional)
                </label>
                <textarea
                  id="apply-form-letter"
                  rows={3}
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  placeholder="Tell us why you are a perfect fit..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  id="apply-modal-cancel-btn"
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="apply-modal-submit-btn"
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white text-sm font-bold hover:bg-indigo-700 dark:hover:bg-indigo-600 shadow-md shadow-indigo-600/10 cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
