export interface Job {
  _id: string;
  companyName: string;
  jobRole: string;
  location: string;
  salary: string;
  experience: string;
  skills: string[];
  description: string;
  deadline: string;
  // Extra fields for detailed description
  eligibility?: string;
  jobType?: string; // e.g. "Full-time", "Remote", "Hybrid"
  companyInfo?: string;
  contactEmail?: string;
}
