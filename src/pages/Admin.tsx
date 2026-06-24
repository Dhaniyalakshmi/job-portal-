import React, { useState, useEffect } from 'react';
import { Job } from '../types';
import {
  Plus,
  Edit2,
  Trash2,
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  Award,
  Loader2,
  AlertTriangle,
  Settings,
  Mail,
  ListPlus,
  Eye,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminProps {
  onToast: (msg: string) => void;
}

export default function Admin({ onToast }: AdminProps) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Form States
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    location: '',
    salary: '',
    experience: '',
    skillsString: '',
    description: '',
    eligibility: '',
    deadline: '',
    jobType: 'Full-time',
    companyInfo: '',
    contactEmail: '',
  });

  // Delete Confirm States
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletingJobId, setDeletingJobId] = useState<string | null>(null);

  const fetchJobs = () => {
    setLoading(true);
    fetch('/api/jobs')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to read database');
        return res.json();
      })
      .then((data) => {
        setJobs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error in Admin fetch:', err);
        onToast('Failed to load job listings.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleOpenAddForm = () => {
    setEditingJobId(null);
    setFormData({
      companyName: '',
      jobRole: '',
      location: '',
      salary: '',
      experience: '',
      skillsString: '',
      description: '',
      eligibility: '',
      deadline: '',
      jobType: 'Full-time',
      companyInfo: '',
      contactEmail: '',
    });
    setShowFormModal(true);
  };

  const handleOpenEditForm = (job: Job) => {
    setEditingJobId(job._id);
    setFormData({
      companyName: job.companyName,
      jobRole: job.jobRole,
      location: job.location,
      salary: job.salary,
      experience: job.experience,
      skillsString: job.skills.join(', '),
      description: job.description,
      eligibility: job.eligibility || '',
      deadline: job.deadline,
      jobType: job.jobType || 'Full-time',
      companyInfo: job.companyInfo || '',
      contactEmail: job.contactEmail || '',
    });
    setShowFormModal(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalSkills = formData.skillsString
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload = {
      companyName: formData.companyName,
      jobRole: formData.jobRole,
      location: formData.location,
      salary: formData.salary,
      experience: formData.experience,
      skills: finalSkills,
      description: formData.description,
      eligibility: formData.eligibility,
      deadline: formData.deadline,
      jobType: formData.jobType,
      companyInfo: formData.companyInfo,
      contactEmail: formData.contactEmail,
    };

    const isEditing = editingJobId !== null;
    const url = isEditing ? `/api/jobs/${editingJobId}` : '/api/jobs';
    const method = isEditing ? 'PUT' : 'POST';

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) throw new Error('API request failed');
        return res.json();
      })
      .then((data) => {
        onToast(isEditing ? 'Job updated successfully!' : 'New job posted successfully!');
        setShowFormModal(false);
        fetchJobs(); // Reload jobs
      })
      .catch((err) => {
        console.error('Submit error:', err);
        onToast('Failed to save job posting.');
      });
  };

  const handleOpenDelete = (id: string) => {
    setDeletingJobId(id);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = () => {
    if (!deletingJobId) return;

    fetch(`/api/jobs/${deletingJobId}`, {
      method: 'DELETE',
    })
      .then((res) => {
        if (!res.ok) throw new Error('Delete failed');
        return res.json();
      })
      .then(() => {
        onToast('Job posting deleted successfully.');
        setShowDeleteConfirm(false);
        setDeletingJobId(null);
        fetchJobs(); // Reload
      })
      .catch((err) => {
        console.error('Delete error:', err);
        onToast('Failed to delete job listing.');
        setShowDeleteConfirm(false);
      });
  };

  return (
    <div className="space-y-8 py-4 animate-in fade-in duration-300">
      {/* Header and Add Button */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200/50 dark:border-slate-800/80 pb-6">
        <div className="space-y-1">
          <h1 className="font-sans font-black text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Settings className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            Recruitment Console
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Create, update, and manage verified campus placement openings.
          </p>
        </div>
        <button
          id="admin-add-job-btn"
          onClick={handleOpenAddForm}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 dark:bg-indigo-500 text-white font-bold text-sm shadow-md shadow-indigo-600/15 hover:bg-indigo-700 dark:hover:bg-indigo-600 hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Post New Position
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <Loader2 className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <p className="text-sm font-semibold text-slate-400 dark:text-slate-500">Retrieving recruiter console dashboard...</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white/50 dark:bg-slate-900/40 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800 text-center px-4 max-w-2xl mx-auto">
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 mb-4">
            <Briefcase className="w-8 h-8" />
          </div>
          <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white mb-2">No Postings Active</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
            There are currently no job listings. Click the "Post New Position" button above to register an opening in the system.
          </p>
        </div>
      ) : (
        /* Grid and Table representation */
        <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-lg shadow-slate-100/30 dark:shadow-none">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-150 dark:border-slate-800/50">
                  <th className="p-4 font-sans font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Company
                  </th>
                  <th className="p-4 font-sans font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Role & Type
                  </th>
                  <th className="p-4 font-sans font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Location
                  </th>
                  <th className="p-4 font-sans font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Salary Package
                  </th>
                  <th className="p-4 font-sans font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Experience
                  </th>
                  <th className="p-4 font-sans font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {jobs.map((job) => (
                  <tr
                    id={`admin-table-row-${job._id}`}
                    key={job._id}
                    className="hover:bg-slate-50/40 dark:hover:bg-slate-850/20 transition-colors"
                  >
                    {/* Company */}
                    <td className="p-4 font-semibold text-slate-800 dark:text-slate-100">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                          {job.companyName.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {job.companyName}
                          </p>
                          {job.contactEmail && (
                            <span className="text-xxs text-slate-400 font-medium">
                              {job.contactEmail}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="p-4">
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {job.jobRole}
                        </p>
                        <span className="text-xxs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-1.5 py-0.5 rounded">
                          {job.jobType || 'Full-time'}
                        </span>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="p-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span>{job.location}</span>
                      </div>
                    </td>

                    {/* Salary */}
                    <td className="p-4 text-sm font-bold text-slate-800 dark:text-slate-100">
                      {job.salary}
                    </td>

                    {/* Experience */}
                    <td className="p-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {job.experience}
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          id={`admin-view-btn-${job._id}`}
                          to={`/jobs/${job._id}`}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                          title="View Posting"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          id={`admin-edit-btn-${job._id}`}
                          onClick={() => handleOpenEditForm(job)}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                          title="Edit Posting"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          id={`admin-delete-btn-${job._id}`}
                          onClick={() => handleOpenDelete(job._id)}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                          title="Delete Posting"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Form Modal */}
      {showFormModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowFormModal(false)}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
          />
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <h3 className="font-sans font-extrabold text-xl text-slate-900 dark:text-white mb-6">
              {editingJobId ? 'Modify Placement Opening' : 'Register Placement Opening'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Company Name *
                  </label>
                  <input
                    id="admin-form-company"
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Google"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Job Role *
                  </label>
                  <input
                    id="admin-form-role"
                    type="text"
                    required
                    value={formData.jobRole}
                    onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
                    placeholder="e.g. Software Engineer"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Location *
                  </label>
                  <input
                    id="admin-form-location"
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Bangalore, India"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Salary Package *
                  </label>
                  <input
                    id="admin-form-salary"
                    type="text"
                    required
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                    placeholder="e.g. ₹18,000,000 - ₹24,000,000"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Experience Requirements *
                  </label>
                  <input
                    id="admin-form-experience"
                    type="text"
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g. 0-2 years"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Skills Required (Comma separated)
                  </label>
                  <input
                    id="admin-form-skills"
                    type="text"
                    value={formData.skillsString}
                    onChange={(e) => setFormData({ ...formData, skillsString: e.target.value })}
                    placeholder="React, TypeScript, CSS"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Application Deadline
                  </label>
                  <input
                    id="admin-form-deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Job Type
                  </label>
                  <select
                    id="admin-form-jobtype"
                    value={formData.jobType}
                    onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                    Recruiter Email Address
                  </label>
                  <input
                    id="admin-form-email"
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    placeholder="careers@company.com"
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Job Description *
                </label>
                <textarea
                  id="admin-form-desc"
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Outline core responsibilities, visual layout parameters..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  Eligibility & Requirements
                </label>
                <textarea
                  id="admin-form-eligibility"
                  rows={2}
                  value={formData.eligibility}
                  onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                  placeholder="B.Tech, GPA threshold, background checks..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                  About the Corporate Entity
                </label>
                <textarea
                  id="admin-form-info"
                  rows={2}
                  value={formData.companyInfo}
                  onChange={(e) => setFormData({ ...formData, companyInfo: e.target.value })}
                  placeholder="Tell students about company size, operations, values..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-slate-850 dark:text-slate-100 text-sm focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-150 dark:border-slate-800/60">
                <button
                  id="admin-modal-cancel"
                  type="button"
                  onClick={() => setShowFormModal(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="admin-modal-submit"
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 dark:bg-indigo-500 text-white text-sm font-bold hover:bg-indigo-700 dark:hover:bg-indigo-600 shadow-md cursor-pointer"
                >
                  {editingJobId ? 'Save Changes' : 'Publish Opening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowDeleteConfirm(false)}
            className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
          />
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 max-w-sm w-full text-center animate-in zoom-in-95 duration-200">
            <div className="mx-auto w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-extrabold text-lg text-slate-900 dark:text-white mb-2">
              Confirm Delete Action
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Are you sure you want to delete this placement opening? This action is irreversible.
            </p>
            <div className="flex gap-3">
              <button
                id="delete-modal-cancel"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
              >
                No, Keep It
              </button>
              <button
                id="delete-modal-submit"
                onClick={handleDeleteConfirm}
                className="flex-1 py-3 rounded-xl bg-rose-600 dark:bg-rose-500 text-white text-sm font-bold hover:bg-rose-700 dark:hover:bg-rose-600 cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
