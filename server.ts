import express from "express";
import path from "path";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "jobs_db.json");

app.use(express.json());

// Seed data
const initialJobs = [
  {
    _id: "job-001",
    companyName: "Google",
    jobRole: "Software Engineer I",
    location: "Bangalore, India",
    salary: "₹18,000,000 - ₹24,000,000 / year",
    experience: "Entry Level (0-2 years)",
    skills: ["React", "TypeScript", "Node.js", "System Design", "Go"],
    description: "Google is looking for a software engineer to join our Google Cloud platform team. In this role, you will help design and implement the next-generation distributed storage systems that power millions of customer workloads worldwide. You will work on low-latency microservices, write clean robust code, and collaborate with cross-functional engineering teams.",
    deadline: "2026-07-15",
    eligibility: "B.Tech/M.Tech in Computer Science, or equivalent practical experience. Proficiency in data structures, algorithms, and modular software engineering.",
    jobType: "Full-time",
    companyInfo: "Google's mission is to organize the world's information and make it universally accessible and useful. We build products that improve the lives of billions of people.",
    contactEmail: "careers-gcloud@google.com"
  },
  {
    _id: "job-002",
    companyName: "Stripe",
    jobRole: "Senior Frontend Engineer",
    location: "Remote (India)",
    salary: "₹3,500,000 - ₹4,500,000 / year",
    experience: "Mid-Senior (4-7 years)",
    skills: ["React", "TypeScript", "Tailwind CSS", "GraphQL", "Web Performance"],
    description: "Stripe is building the infrastructure for the internet economy. As a Senior Frontend Engineer on our Dashboard team, you will craft the experiences that millions of merchants use daily to run their businesses. You will focus on high-fidelity visual design, performance, and accessibility.",
    deadline: "2026-08-01",
    eligibility: "Bachelor's degree in Computer Science or related fields. 4+ years of professional web development experience, with high expertise in React and responsive CSS architectures.",
    jobType: "Remote",
    companyInfo: "Stripe is a financial infrastructure platform for the internet. Businesses of every size use Stripe to accept payments, send payouts, and manage their businesses online.",
    contactEmail: "frontend-recruiting@stripe.com"
  },
  {
    _id: "job-003",
    companyName: "Microsoft",
    jobRole: "Cloud Solution Architect",
    location: "Hyderabad, India",
    salary: "₹2,200,000 - ₹3,000,000 / year",
    experience: "Mid Level (3-5 years)",
    skills: ["Azure", "Kubernetes", "Docker", "DevOps", "Python"],
    description: "Microsoft's Cloud team is looking for a Solution Architect to guide enterprise customers in their journey to Azure. You will architect robust, highly available Kubernetes deployments, design security perimeters, and assist in migrations.",
    deadline: "2026-07-28",
    eligibility: "BS in Computer Science, Engineering, or relevant experience. Azure Solutions Architect Expert Certification is highly preferred.",
    jobType: "Hybrid",
    companyInfo: "At Microsoft, our mission is to empower every person and every organization on the planet to achieve more. We lead in enterprise cloud innovation and productivity tools.",
    contactEmail: "cloudsolutions@microsoft.com"
  },
  {
    _id: "job-004",
    companyName: "Netflix",
    jobRole: "UI Engineer (Player Platform)",
    location: "Mumbai, India",
    salary: "₹4,000,000 - ₹5,000,000 / year",
    experience: "Senior (5+ years)",
    skills: ["JavaScript", "HTML5 Video", "WebAssembly", "React", "Rust"],
    description: "Netflix is the world's leading streaming entertainment service. In this role, you will join the Player SDK team to work on the media player core running on millions of smart TVs, gaming consoles, and mobile applications. You will balance video decoding performance with fluid visual overlays.",
    deadline: "2026-07-20",
    eligibility: "5+ years of experience with native JS, performance tuning, and browser render lifecycles. Familiarity with HTML5 video streaming protocols (HLS, DASH) is a major plus.",
    jobType: "Full-time",
    companyInfo: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
    contactEmail: "player-hiring@netflix.com"
  },
  {
    _id: "job-005",
    companyName: "Atlassian",
    jobRole: "Associate Product Manager",
    location: "Bangalore, India",
    salary: "₹1,500,000 - ₹2,000,000 / year",
    experience: "Entry Level (0-2 years)",
    skills: ["Product Roadmap", "SQL", "Agile", "User Research", "Data Analytics"],
    description: "Atlassian is hiring an Associate Product Manager for our Jira Software team. You will work alongside senior PMs, design workflows, analyze user engagement data, and run user testing feedback sessions to refine our product backlog.",
    deadline: "2026-08-10",
    eligibility: "MBA, B.Tech, or equivalent background with strong analytical mindset. Passion for software collaboration tools and excellent communication skills.",
    jobType: "Full-time",
    companyInfo: "Atlassian unleashes the potential in every team. Our collaboration products like Jira, Confluence, and Trello help teams organize, discuss, and complete shared work.",
    contactEmail: "apm-team@atlassian.com"
  },
  {
    _id: "job-006",
    companyName: "Meta",
    jobRole: "Frontend Developer (React Core)",
    location: "Remote (India)",
    salary: "₹4,500,000 - ₹5,500,000 / year",
    experience: "Senior (5+ years)",
    skills: ["React", "TypeScript", "Flow", "Open Source", "Compiler Construction"],
    description: "Meta is searching for a compiler-savvy frontend developer to join the React open-source core team. You will contribute to React 19, work on React Compiler optimization, and help scale declarative UI standards for developers worldwide.",
    deadline: "2026-07-30",
    eligibility: "Deep familiarity with the React codebase, ASTs, and babel/swc compilation. Strong presence in the open-source community is highly valued.",
    jobType: "Remote",
    companyInfo: "Meta builds technologies that help people connect, find communities, and grow businesses. We are moving beyond 2D screens toward immersive experiences like the metaverse.",
    contactEmail: "reactcore-jobs@meta.com"
  }
];

// Read jobs database helper
async function readJobs() {
  try {
    const data = await fs.readFile(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, seed it and write
    await fs.writeFile(DB_FILE, JSON.stringify(initialJobs, null, 2), "utf-8");
    return initialJobs;
  }
}

// Write jobs database helper
async function writeJobs(jobs: any) {
  await fs.writeFile(DB_FILE, JSON.stringify(jobs, null, 2), "utf-8");
}

// REST API Endpoints

// GET /api/jobs - List all jobs
app.get("/api/jobs", async (req, res) => {
  try {
    const jobs = await readJobs();
    res.json(jobs);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to read jobs", message: err.message });
  }
});

// GET /api/jobs/:id - Get detailed information about a single job
app.get("/api/jobs/:id", async (req, res) => {
  try {
    const jobs = await readJobs();
    const job = jobs.find((j: any) => j._id === req.params.id);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }
    res.json(job);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to read job detail", message: err.message });
  }
});

// POST /api/jobs - Create a new job listing
app.post("/api/jobs", async (req, res) => {
  try {
    const { companyName, jobRole, location, salary, experience, skills, description, deadline, eligibility, jobType, companyInfo, contactEmail } = req.body;
    
    if (!companyName || !jobRole || !location || !salary || !experience) {
      return res.status(400).json({ error: "Missing required fields (companyName, jobRole, location, salary, experience)" });
    }

    const jobs = await readJobs();
    const newJob = {
      _id: "job-" + Date.now(),
      companyName,
      jobRole,
      location,
      salary,
      experience,
      skills: Array.isArray(skills) ? skills : [],
      description: description || "",
      deadline: deadline || "",
      eligibility: eligibility || "",
      jobType: jobType || "Full-time",
      companyInfo: companyInfo || "",
      contactEmail: contactEmail || ""
    };

    jobs.push(newJob);
    await writeJobs(jobs);
    res.status(201).json(newJob);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to create job", message: err.message });
  }
});

// PUT /api/jobs/:id - Update an existing job listing
app.put("/api/jobs/:id", async (req, res) => {
  try {
    const jobs = await readJobs();
    const jobIndex = jobs.findIndex((j: any) => j._id === req.params.id);
    if (jobIndex === -1) {
      return res.status(404).json({ error: "Job not found" });
    }

    const updatedJob = {
      ...jobs[jobIndex],
      ...req.body,
      _id: req.params.id // Ensure ID remains immutable
    };

    jobs[jobIndex] = updatedJob;
    await writeJobs(jobs);
    res.json(updatedJob);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to update job", message: err.message });
  }
});

// DELETE /api/jobs/:id - Delete a job listing
app.delete("/api/jobs/:id", async (req, res) => {
  try {
    const jobs = await readJobs();
    const jobIndex = jobs.findIndex((j: any) => j._id === req.params.id);
    if (jobIndex === -1) {
      return res.status(404).json({ error: "Job not found" });
    }

    const deletedJob = jobs.splice(jobIndex, 1)[0];
    await writeJobs(jobs);
    res.json({ message: "Job deleted successfully", job: deletedJob });
  } catch (err: any) {
    res.status(500).json({ error: "Failed to delete job", message: err.message });
  }
});

// Main async start to set up Vite middleware and run listener
async function startServer() {
  // Integrate Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static asset serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Job Portal Server] Running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
