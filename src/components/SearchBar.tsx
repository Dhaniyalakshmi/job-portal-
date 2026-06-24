import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Sparkles, Building2, Terminal } from 'lucide-react';
import { Job } from '../types';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  jobs: Job[];
  onSelectSuggestion?: (query: string) => void;
}

export default function SearchBar({ searchQuery, setSearchQuery, jobs, onSelectSuggestion }: SearchBarProps) {
  const [suggestions, setSuggestions] = useState<{ text: string; type: 'title' | 'company' | 'skill' }[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate intelligent search suggestions based on the current search query and loaded jobs data
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    const suggestionsSet = new Map<string, 'title' | 'company' | 'skill'>();

    jobs.forEach((job) => {
      // Job role match
      if (job.jobRole.toLowerCase().includes(query)) {
        suggestionsSet.set(job.jobRole, 'title');
      }
      // Company match
      if (job.companyName.toLowerCase().includes(query)) {
        suggestionsSet.set(job.companyName, 'company');
      }
      // Skills match
      job.skills.forEach((skill) => {
        if (skill.toLowerCase().includes(query)) {
          suggestionsSet.set(skill, 'skill');
        }
      });
    });

    // Convert map to array and take top 5
    const suggestionsList = Array.from(suggestionsSet.entries())
      .map(([text, type]) => ({ text, type }))
      .slice(0, 5);

    setSuggestions(suggestionsList);
  }, [searchQuery, jobs]);

  // Handle clicking outside to close suggestions dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelectSuggestion = (text: string) => {
    setSearchQuery(text);
    setShowDropdown(false);
    if (onSelectSuggestion) {
      onSelectSuggestion(text);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSuggestions([]);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto z-40">
      <div className="relative flex items-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-lg shadow-slate-100/50 dark:shadow-none hover:border-indigo-500/50 dark:hover:border-indigo-400/50 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-500/10 dark:focus-within:ring-indigo-400/10 transition-all duration-300">
        <div className="pl-4 text-slate-400 dark:text-slate-500">
          <Search className="w-5 h-5" />
        </div>
        <input
          id="job-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          placeholder="Search by role, company, or skills (e.g. React, TypeScript)..."
          className="w-full py-4 px-3 text-slate-800 dark:text-slate-100 bg-transparent focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 text-sm md:text-base font-medium rounded-2xl"
        />
        {searchQuery && (
          <button
            id="clear-search-btn"
            onClick={clearSearch}
            className="p-1.5 mr-2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden transition-all duration-200 animate-in fade-in slide-in-from-top-2">
          <div className="p-2 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/20">
            <span className="text-xxs font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase px-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Search Suggestions
            </span>
          </div>
          <div className="p-1.5 space-y-0.5">
            {suggestions.map((suggestion, index) => {
              const IconType =
                suggestion.type === 'company'
                  ? Building2
                  : suggestion.type === 'skill'
                  ? Terminal
                  : Search;
              return (
                <button
                  id={`suggestion-item-${index}`}
                  key={`${suggestion.text}-${index}`}
                  onClick={() => handleSelectSuggestion(suggestion.text)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 text-left text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-150 cursor-pointer"
                >
                  <IconType className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                  <span className="text-sm font-medium">{suggestion.text}</span>
                  <span className="ml-auto text-xxs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 px-1.5 py-0.5 rounded-md">
                    {suggestion.type}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
