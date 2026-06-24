import React, { useState } from 'react';
import { BookOpen, Laptop, Github, FileText, CheckCircle2, Copy, Check } from 'lucide-react';

export default function Docs() {
  const [activeTab, setActiveTab] = useState<'setup' | 'github' | 'report'>('setup');
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (code: string, key: string) => {
    navigator.clipboard.writeText(code);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const codeBlocks = {
    install: `npm install`,
    dev: `npm run dev`,
    build: `npm run build`,
    env: `# .env.example\nGEMINI_API_KEY="your_api_key"\nAPP_URL="http://localhost:3000"`,
    gitInit: `git init\ngit add .\ngit commit -m "Initial commit - Job Portal"\ngit branch -M main\ngit remote add origin <your-github-repo-url>\ngit push -u origin main`
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="space-y-2 border-b border-slate-200/50 dark:border-slate-800/80 pb-6">
        <h1 className="font-sans font-black text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <BookOpen className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          System Documentation & Guides
        </h1>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Step-by-step deployment tutorials, VS Code integration plans, and architectural specifications.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-1 overflow-x-auto pb-px">
        {[
          { id: 'setup', label: 'VS Code Setup', icon: Laptop },
          { id: 'github', label: 'GitHub Deployment', icon: Github },
          { id: 'report', label: 'Project Report', icon: FileText },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-3 border-b-2 text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-indigo-600 text-indigo-650 dark:border-indigo-400 dark:text-indigo-400'
                  : 'border-transparent text-slate-550 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-100/30 dark:shadow-none min-h-[50vh] transition-all">
        {/* VS Code Setup */}
        {activeTab === 'setup' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-sans font-black text-xl text-slate-900 dark:text-white mb-2">
                Step-by-Step VS Code Local Setup
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Follow these parameters to configure and run this career placement platform locally on your machine.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm shrink-0">
                  1
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Prerequisites</h4>
                  <p className="text-xs text-slate-555 text-slate-500 dark:text-slate-400 leading-relaxed">
                    Ensure you have <strong>Node.js (v18 or higher)</strong> and <strong>npm</strong> installed. You can check this by typing <code>node -v</code> in your terminal.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm shrink-0">
                  2
                </span>
                <div className="space-y-2 w-full">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Extract & Open Project</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Download the project ZIP file, extract it, and open the folder in <strong>VS Code</strong>. Open the integrated terminal (<code>Ctrl + `</code> or <code>Cmd + `</code>).
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm shrink-0">
                  3
                </span>
                <div className="space-y-2 w-full">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Configure Environment Variables</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Create a <code>.env</code> file in the root directory by copying the example template:
                    </p>
                  </div>
                  <div className="relative group bg-slate-950 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
                    <button
                      onClick={() => handleCopy(codeBlocks.env, 'env')}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {copied === 'env' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <pre>{codeBlocks.env}</pre>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm shrink-0">
                  4
                </span>
                <div className="space-y-2 w-full">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Install Dependencies</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Run the following command in the terminal to fetch packages:
                    </p>
                  </div>
                  <div className="relative group bg-slate-950 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
                    <button
                      onClick={() => handleCopy(codeBlocks.install, 'install')}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {copied === 'install' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <pre>{codeBlocks.install}</pre>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-extrabold text-sm shrink-0">
                  5
                </span>
                <div className="space-y-2 w-full">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Launch the Development Server</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Boot up the unified full-stack Express + Vite application using tsx:
                    </p>
                  </div>
                  <div className="relative group bg-slate-950 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
                    <button
                      onClick={() => handleCopy(codeBlocks.dev, 'dev')}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {copied === 'dev' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <pre>{codeBlocks.dev}</pre>
                  </div>
                  <p className="text-xs text-slate-400 font-medium italic mt-2">
                    Open <span className="text-indigo-600 dark:text-indigo-400 font-bold">http://localhost:3000</span> in your web browser. The app will automatically initialize and load seed jobs in memory!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* GitHub Guide */}
        {activeTab === 'github' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-sans font-black text-xl text-slate-900 dark:text-white mb-2">
                GitHub Repository & Deployment Guide
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                How to initialize version control and push your full-stack job portal codebase.
              </p>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">1. Initialize Git Locally</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Run these commands sequentially in your local terminal window to prepare the files:
                </p>
                <div className="relative group bg-slate-950 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
                  <button
                    onClick={() => handleCopy(codeBlocks.gitInit, 'gitInit')}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied === 'gitInit' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <pre>{codeBlocks.gitInit}</pre>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans">2. Production Build Pipeline</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  When deploying to cloud platforms (like Heroku, AWS Elastic Beanstalk, or Render), make sure the build command executes the build pipeline:
                </p>
                <div className="relative group bg-slate-950 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
                  <button
                    onClick={() => handleCopy(codeBlocks.build, 'build')}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copied === 'build' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <pre>{codeBlocks.build}</pre>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans">3. Render / Heroku Setup Notes</h4>
                <ul className="list-disc pl-5 text-xs text-slate-500 dark:text-slate-400 space-y-2 leading-relaxed">
                  <li><strong>Start Script:</strong> The production deployment environment runs <code>npm run start</code> which triggers <code>node dist/server.cjs</code> directly.</li>
                  <li><strong>Port Injection:</strong> The server automatically picks up <code>process.env.PORT</code> or defaults to <code>3000</code>.</li>
                  <li><strong>Database Setup:</strong> To switch from the standard file-based seed storage (<code>jobs_db.json</code>) to actual MongoDB Atlas, follow the connection steps in the Project Report tab.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Project Report */}
        {activeTab === 'report' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-sans font-black text-xl text-slate-900 dark:text-white mb-2">
                Project Report & System Architecture
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                High-fidelity technical specifications, directory mapping, and schema structures.
              </p>
            </div>

            {/* Architecture Overview */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 border-b pb-2">
                1. Architectural Design Pattern
              </h3>
              <p className="text-xs text-slate-555 text-slate-500 dark:text-slate-400 leading-relaxed">
                The application utilizes a robust <strong>Full-Stack architecture</strong> combining a <strong>React (Vite) client</strong> with an <strong>Express (Node.js) server</strong>.
              </p>
              <ul className="list-disc pl-5 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                <li><strong>Frontend:</strong> React 19, custom Context providers (bookmarks persistence), Tailwind v4 layout engines, Lucide icons.</li>
                <li><strong>Backend:</strong> Express router pipelines, body parsing middlewares, and dynamic mock ORM writing to <code>jobs_db.json</code>.</li>
                <li><strong>Database Integration:</strong> Simulated Mongoose schema operations.</li>
              </ul>
            </div>

            {/* Database Schema */}
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 border-b pb-2">
                2. MongoDB Mongoose Schema Definition
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                The actual backend models represent this schema format for MongoDB integrations:
              </p>
              <div className="bg-slate-950 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed">
{`const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  jobRole: { type: String, required: true },
  location: { type: String, required: true },
  salary: { type: String, required: true },
  experience: { type: String, required: true },
  skills: { type: [String], default: [] },
  description: { type: String, default: "" },
  eligibility: { type: String, default: "" },
  deadline: { type: String, default: "" },
  jobType: { type: String, default: "Full-time" },
  companyInfo: { type: String, default: "" },
  contactEmail: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model('Job', JobSchema);`}
              </div>
            </div>

            {/* REST API Endpoints */}
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 border-b pb-2">
                3. REST API Specifications
              </h3>
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950/20 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="p-3 font-bold text-slate-400">Method</th>
                      <th className="p-3 font-bold text-slate-400">Endpoint</th>
                      <th className="p-3 font-bold text-slate-400">Description</th>
                      <th className="p-3 font-bold text-slate-400">Payload</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    <tr>
                      <td className="p-3"><span className="text-emerald-600 font-bold">GET</span></td>
                      <td className="p-3"><code>/api/jobs</code></td>
                      <td className="p-3">List all postings</td>
                      <td className="p-3 text-slate-400">None</td>
                    </tr>
                    <tr>
                      <td className="p-3"><span className="text-emerald-600 font-bold">GET</span></td>
                      <td className="p-3"><code>/api/jobs/:id</code></td>
                      <td className="p-3">Retrieve individual details</td>
                      <td className="p-3 text-slate-400">None</td>
                    </tr>
                    <tr>
                      <td className="p-3"><span className="text-indigo-600 font-bold">POST</span></td>
                      <td className="p-3"><code>/api/jobs</code></td>
                      <td className="p-3">Create new job posting</td>
                      <td className="p-3 font-mono text-[10px] text-indigo-500">JSON object (required keys)</td>
                    </tr>
                    <tr>
                      <td className="p-3"><span className="text-yellow-600 font-bold">PUT</span></td>
                      <td className="p-3"><code>/api/jobs/:id</code></td>
                      <td className="p-3">Update existing posting parameters</td>
                      <td className="p-3 font-mono text-[10px] text-indigo-500">JSON fields key-value pairs</td>
                    </tr>
                    <tr>
                      <td className="p-3"><span className="text-rose-600 font-bold">DELETE</span></td>
                      <td className="p-3"><code>/api/jobs/:id</code></td>
                      <td className="p-3">Delete a job posting</td>
                      <td className="p-3 text-slate-400">None</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
