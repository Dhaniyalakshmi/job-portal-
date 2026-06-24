import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, Building2, Users, ArrowRight, Star, TrendingUp, Sparkles, Code, Terminal, Brain, Cloud } from 'lucide-react';
import { Job } from '../types';
import JobCard from '../components/JobCard';

interface HomeProps {
  onToast: (msg: string) => void;
}

export default function Home({ onToast }: HomeProps) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/jobs')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load');
        return res.json();
      })
      .then((data) => {
        setJobs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching jobs:', err);
        setLoading(false);
      });
  }, []);

  const featuredJobs = jobs.slice(0, 3);

  const categories = [
    { name: 'Software Development', count: '142 Openings', icon: Code, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30' },
    { name: 'Cloud Architecture', count: '58 Openings', icon: Cloud, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/30' },
    { name: 'Data & Artificial Intelligence', count: '91 Openings', icon: Brain, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/30' },
    { name: 'DevOps & Reliability', count: '43 Openings', icon: Terminal, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30' },
  ];

  return (
    <div className="space-y-16 py-8 animate-in fade-in duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-indigo-550 via-indigo-600 to-indigo-800 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-950 text-white p-8 md:p-16 shadow-xl shadow-indigo-600/10 dark:shadow-none border border-indigo-500/10 dark:border-indigo-500/5">
        {/* Glow Spheres */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/10 dark:bg-indigo-500/10 border border-white/15 dark:border-indigo-400/15 rounded-full text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            Empowering Campus Career Paths
          </div>
          <h1 className="font-sans font-black text-4xl md:text-6xl tracking-tight leading-tight md:leading-[1.1]">
            Find Your Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-indigo-200">
              Dream Position
            </span>{' '}
            Today.
          </h1>
          <p className="font-medium text-indigo-100 dark:text-slate-300 text-base md:text-lg max-w-xl leading-relaxed">
            CareerSphere connects elite university graduates with leading-edge startups and Fortune 500 enterprises. Explore verified placements, bookmark opportunities, and submit streamlined applications.
          </p>

          {/* Core Call-to-actions */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              id="hero-explore-jobs-btn"
              to="/jobs"
              className="px-6 py-4 rounded-2xl bg-white dark:bg-indigo-500 text-indigo-700 dark:text-white font-bold text-base shadow-lg shadow-white/5 dark:shadow-none hover:bg-slate-50 dark:hover:bg-indigo-600 hover:-translate-y-0.5 transition-all"
            >
              Explore Placement Pool
            </Link>
            <Link
              id="hero-saved-jobs-btn"
              to="/bookmarks"
              className="px-6 py-4 rounded-2xl bg-white/10 border border-white/15 text-white font-bold text-base hover:bg-white/15 transition-all"
            >
              My Saved Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Metrics Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Openings', value: jobs.length || '60+', icon: Briefcase },
          { label: 'Corporate Partners', value: '180+', icon: Building2 },
          { label: 'Active Students', value: '4,200+', icon: Users },
          { label: 'Average Package', value: '₹14.2 LPA', icon: TrendingUp },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              id={`stat-box-${idx}`}
              key={stat.label}
              className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-md shadow-slate-100/20 dark:shadow-none flex flex-col justify-between"
            >
              <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 w-fit">
                <Icon className="w-5 h-5" />
              </div>
              <div className="mt-4">
                <span className="block font-sans font-black text-2xl md:text-3xl text-slate-900 dark:text-white">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide mt-1 block">
                  {stat.label}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Explore Categories */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="font-sans font-extrabold text-2xl md:text-3xl tracking-tight text-slate-900 dark:text-white">
              Sought-after Disciplines
            </h2>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Browse opportunities grouped by core industrial categories.
            </p>
          </div>
          <Link
            to="/jobs"
            className="flex items-center gap-1 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
          >
            See all roles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                id={`cat-card-${idx}`}
                key={cat.name}
                className="group p-6 rounded-3xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/50 hover:border-indigo-500/30 hover:shadow-xl hover:shadow-slate-100/30 dark:hover:shadow-none transition-all duration-300"
              >
                <div className={`p-3.5 rounded-2xl ${cat.color} w-fit group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white mt-5">
                  {cat.name}
                </h3>
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
                  {cat.count}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="font-sans font-extrabold text-2xl md:text-3xl tracking-tight text-slate-900 dark:text-white">
              Featured Postings
            </h2>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Highly competitive roles vetted and prioritized for campus recruitment.
            </p>
          </div>
          <Link
            to="/jobs"
            className="flex items-center gap-1 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
          >
            All Openings
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 h-64 animate-pulse flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-slate-800" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
                    </div>
                  </div>
                  <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded mt-4" />
                </div>
                <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job._id} job={job} onToast={onToast} />
            ))}
          </div>
        )}
      </section>

      {/* Graduate Success Platform CTA */}
      <section className="bg-gradient-to-br from-indigo-50 to-indigo-100/50 dark:from-indigo-950/20 dark:to-slate-900 border border-indigo-500/10 dark:border-slate-800 rounded-[3rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-xl">
          <h2 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-900 dark:text-white tracking-tight leading-snug">
            Are You a Corporate Recruiter?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
            Gain immediate access to verified resumes, candidate performance diagnostics, and organize physical or remote recruitment cohorts with seamless administrative dashboards.
          </p>
        </div>
        <Link
          id="cta-admin-panel-btn"
          to="/admin"
          className="px-6 py-4 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-sm shadow-md shadow-indigo-600/15 hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all flex items-center gap-2 cursor-pointer"
        >
          Access Recruiter Dashboard
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
