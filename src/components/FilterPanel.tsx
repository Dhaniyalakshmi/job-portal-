import React from 'react';
import { Filter, MapPin, Briefcase, Award, DollarSign, RotateCcw } from 'lucide-react';
import { Job } from '../types';

interface FilterPanelProps {
  jobs: Job[];
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  selectedExperience: string;
  setSelectedExperience: (exp: string) => void;
  selectedRole: string;
  setSelectedRole: (role: string) => void;
  selectedSalary: string;
  setSelectedSalary: (sal: string) => void;
  onResetFilters: () => void;
}

export default function FilterPanel({
  jobs,
  selectedLocation,
  setSelectedLocation,
  selectedExperience,
  setSelectedExperience,
  selectedRole,
  setSelectedRole,
  selectedSalary,
  setSelectedSalary,
  onResetFilters,
}: FilterPanelProps) {
  // Extract unique locations, roles, and experience levels dynamically
  const locations = Array.from(new Set(jobs.map((job) => job.location.split(',')[1]?.trim() || job.location))).filter(Boolean);
  const experiences = Array.from(new Set(jobs.map((job) => {
    // Simplify experience levels to common buckets: Entry, Mid, Senior
    const exp = job.experience.toLowerCase();
    if (exp.includes('entry') || exp.includes('0-2')) return 'Entry Level';
    if (exp.includes('mid') || exp.includes('3-5')) return 'Mid Level';
    if (exp.includes('senior') || exp.includes('5+')) return 'Senior Level';
    return job.experience;
  })));

  // Custom salary buckets
  const salaryRanges = [
    { label: 'All Salaries', value: 'all' },
    { label: 'High Paying (₹30+ LPA / $100k+)', value: 'high' },
    { label: 'Mid Tier (₹15L - ₹30L)', value: 'mid' },
    { label: 'Starter Tier (Under ₹15L)', value: 'starter' },
  ];

  const hasActiveFilters =
    selectedLocation || selectedExperience || selectedRole || selectedSalary !== 'all';

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-slate-800/60 p-6 shadow-md shadow-slate-100/30 dark:shadow-none space-y-6 transition-all duration-300">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <h3 className="font-sans font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Filter className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          Filter Positions
        </h3>
        {hasActiveFilters && (
          <button
            id="reset-filters-btn"
            onClick={onResetFilters}
            className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Location Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" /> Location
        </label>
        <select
          id="filter-location-select"
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
        >
          <option value="">Any Location</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Experience Level Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5" /> Experience
        </label>
        <select
          id="filter-experience-select"
          value={selectedExperience}
          onChange={(e) => setSelectedExperience(e.target.value)}
          className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
        >
          <option value="">All Experience Levels</option>
          {experiences.map((exp) => (
            <option key={exp} value={exp}>
              {exp}
            </option>
          ))}
        </select>
      </div>

      {/* Salary Range Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <DollarSign className="w-3.5 h-3.5" /> Salary Bracket
        </label>
        <div className="space-y-1.5">
          {salaryRanges.map((range) => (
            <label
              id={`filter-salary-label-${range.value}`}
              key={range.value}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 ${
                selectedSalary === range.value
                  ? 'bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/10'
                  : 'text-slate-600 dark:text-slate-300 border border-transparent'
              }`}
            >
              <input
                id={`filter-salary-radio-${range.value}`}
                type="radio"
                name="salary-range"
                value={range.value}
                checked={selectedSalary === range.value}
                onChange={() => setSelectedSalary(range.value)}
                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-800"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
