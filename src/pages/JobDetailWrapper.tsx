import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Job } from '../types';
import JobDetails from '../components/JobDetails';
import { Loader2, AlertCircle, ArrowLeft } from 'lucide-react';

interface JobDetailWrapperProps {
  onToast: (msg: string) => void;
}

export default function JobDetailWrapper({ onToast }: JobDetailWrapperProps) {
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    
    setLoading(true);
    fetch(`/api/jobs/${id}`)
      .then((res) => {
        if (!res.ok) {
          if (res.status === 404) throw new Error('Job listing not found');
          throw new Error('Could not contact recruitment server');
        }
        return res.json();
      })
      .then((data) => {
        setJob(data);
        setLoading(false);
      })
      .catch((err: any) => {
        console.error('Error loading job detail:', err);
        setError(err.message || 'Something went wrong');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4">
        <Loader2 className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin" />
        <p className="text-sm font-semibold text-slate-400 dark:text-slate-500">Retrieving job specification details...</p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-4">
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white mb-2">Job Post Unavailable</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
          {error || 'This job opening may have been unlisted, closed, or fulfilled.'}
        </p>
        <Link
          id="back-to-listings-err-btn"
          to="/jobs"
          className="px-5 py-3 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Careers
        </Link>
      </div>
    );
  }

  return <JobDetails job={job} onToast={onToast} />;
}
