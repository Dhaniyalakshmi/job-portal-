import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Job } from '../types';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import JobCard from '../components/JobCard';
import { AlertCircle, SlidersHorizontal, ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';

interface JobsProps {
  onToast: (msg: string) => void;
}

export default function Jobs({ onToast }: JobsProps) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedSalary, setSelectedSalary] = useState('all');

  // Mobile Filter Drawer Toggle
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetch('/api/jobs')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to retrieve listings');
        return res.json();
      })
      .then((data) => {
        setJobs(data);
        setFilteredJobs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching jobs:', err);
        setLoading(false);
      });
  }, []);

  // Filter Logic Execution
  useEffect(() => {
    let result = [...jobs];

    // Search query search (Role, Company, or Skills)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (job) =>
          job.jobRole.toLowerCase().includes(query) ||
          job.companyName.toLowerCase().includes(query) ||
          job.skills.some((skill) => skill.toLowerCase().includes(query))
      );
    }

    // Location Filter
    if (selectedLocation) {
      result = result.filter((job) =>
        job.location.toLowerCase().includes(selectedLocation.toLowerCase())
      );
    }

    // Experience Filter
    if (selectedExperience) {
      result = result.filter((job) => {
        const exp = job.experience.toLowerCase();
        if (selectedExperience === 'Entry Level') {
          return exp.includes('entry') || exp.includes('0-2');
        }
        if (selectedExperience === 'Mid Level') {
          return exp.includes('mid') || exp.includes('3-5');
        }
        if (selectedExperience === 'Senior Level') {
          return exp.includes('senior') || exp.includes('5+');
        }
        return exp.includes(selectedExperience.toLowerCase());
      });
    }

    // Salary Bucket Filter
    if (selectedSalary !== 'all') {
      result = result.filter((job) => {
        const salStr = job.salary.replace(/,/g, '');
        // Extract numbers from the salary string to estimate bracket
        const matches = salStr.match(/\d+/g);
        if (!matches) return true;
        const numbers = matches.map(Number);
        const maxSalary = Math.max(...numbers);

        if (selectedSalary === 'high') {
          // high salary represents over 30LPA or 100k
          return maxSalary >= 3000000 || maxSalary >= 100000 || salStr.includes('4,000,000') || salStr.includes('5,000,000');
        }
        if (selectedSalary === 'mid') {
          return (maxSalary >= 1500000 && maxSalary < 3000000) || salStr.includes('1,500,000') || salStr.includes('2,200,000');
        }
        if (selectedSalary === 'starter') {
          return maxSalary < 1500000 && !salStr.includes('18,000,000');
        }
        return true;
      });
    }

    setFilteredJobs(result);
    setCurrentPage(1); // Reset to page 1 on search/filter update
  }, [searchQuery, selectedLocation, selectedExperience, selectedRole, selectedSalary, jobs]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedLocation('');
    setSelectedExperience('');
    setSelectedRole('');
    setSelectedSalary('all');
    onToast('Cleared all applied search filters.');
  };

  // Pagination calculation
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstItem, indexOfLastItem);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-8 py-4 animate-in fade-in duration-300">
      {/* Header Segment */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="font-sans font-black text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight">
          Explore Openings
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Vette. Save. Apply. Discover hundreds of engineering, product, and architectural roles.
        </p>
      </div>

      {/* Smart Unified Search Bar */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} jobs={jobs} />

      {/* Grid Layout Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Desktop Filter Panel */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <FilterPanel
            jobs={jobs}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            selectedExperience={selectedExperience}
            setSelectedExperience={setSelectedExperience}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
            selectedSalary={selectedSalary}
            setSelectedSalary={setSelectedSalary}
            onResetFilters={handleResetFilters}
          />
        </div>

        {/* Mobile Filter Trigger Button */}
        <div className="lg:hidden flex items-center justify-between bg-white/60 dark:bg-slate-900/60 p-4 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl">
          <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Showing {filteredJobs.length} Positions
          </span>
          <button
            id="mobile-filters-trigger"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-xs"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Mobile Filter Modal/Overlay drawer */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
            />
            <div className="relative ml-auto max-w-xs w-full bg-white dark:bg-slate-900 h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-250">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <span className="font-sans font-black text-lg text-slate-900 dark:text-white">Filters</span>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="text-xs font-bold text-slate-400"
                  >
                    Close
                  </button>
                </div>
                <FilterPanel
                  jobs={jobs}
                  selectedLocation={selectedLocation}
                  setSelectedLocation={setSelectedLocation}
                  selectedExperience={selectedExperience}
                  setSelectedExperience={setSelectedExperience}
                  selectedRole={selectedRole}
                  setSelectedRole={setSelectedRole}
                  selectedSalary={selectedSalary}
                  setSelectedSalary={setSelectedSalary}
                  onResetFilters={handleResetFilters}
                />
              </div>
              <button
                id="apply-mobile-filters-btn"
                onClick={() => setShowMobileFilters(false)}
                className="w-full mt-6 py-3 rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-sm"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Listings Display Pane (Col Span 3) */}
        <div className="lg:col-span-3 space-y-8">
          {/* Header count indicators */}
          <div className="hidden lg:flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">
              Found <span className="text-slate-900 dark:text-white font-black">{filteredJobs.length}</span> verified postings
            </span>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Page {currentPage} of {totalPages}
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 className="w-8 h-8 text-indigo-600 dark:text-indigo-400 animate-spin" />
              <p className="text-sm font-semibold text-slate-400 dark:text-slate-500">Retrieving careers dashboard...</p>
            </div>
          ) : currentJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-white/50 dark:bg-slate-900/40 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800 text-center px-4">
              <div className="p-4 rounded-2xl bg-indigo-55 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 mb-4">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white mb-2">No Openings Match</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
                We couldn't find any job listings matching your specific parameters. Try resetting your search terms or filters.
              </p>
              <button
                id="no-jobs-reset-btn"
                onClick={handleResetFilters}
                className="px-5 py-3 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-sm"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentJobs.map((job) => (
                <JobCard key={job._id} job={job} onToast={onToast} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {filteredJobs.length > itemsPerPage && (
            <div className="flex items-center justify-between pt-6 border-t border-slate-200/60 dark:border-slate-800/60">
              <button
                id="pagination-prev-btn"
                disabled={currentPage === 1}
                onClick={handlePrevPage}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                Page {currentPage} of {totalPages}
              </span>
              <button
                id="pagination-next-btn"
                disabled={currentPage === totalPages}
                onClick={handleNextPage}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
