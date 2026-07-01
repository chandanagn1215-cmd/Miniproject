/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Wrench, 
  Sparkles, 
  Plus, 
  Trash2, 
  Check, 
  Copy, 
  FileDown, 
  Send, 
  Eye, 
  Edit,
  ClipboardCheck,
  ChevronDown,
  LayoutGrid
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WorkExperience {
  id: string;
  company: string;
  role: string;
  duration: string;
  bulletsText: string; // One bullet per line
}

interface Education {
  id: string;
  school: string;
  degree: string;
  year: string;
}

interface ResumeState {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  experiences: WorkExperience[];
  educations: Education[];
  skills: string; // Comma separated
}

// 4 Basic Templates as requested by the user
const TEMPLATE_PRESETS: { [key: string]: { name: string; data: ResumeState } } = {
  softwareEngineer: {
    name: "Software Engineer",
    data: {
      fullName: "Alex Rivera",
      jobTitle: "Full-Stack Software Engineer",
      email: "alex.rivera@email.dev",
      phone: "(555) 019-2831",
      location: "Boston, MA",
      website: "github.com/alexr-dev",
      summary: "Highly motivated Software Developer with 3+ years of experience specializing in highly scalable React frontend environments and fast, efficient NodeJS backend servers. Passionate about system latency, relational schema optimization, and clean modular code structures.",
      experiences: [
        {
          id: "exp-1",
          company: "Apex Software Labs",
          role: "Software Developer",
          duration: "Nov 2024 - Present",
          bulletsText: "Built and shipped 5+ responsive analytics dashboards using React, Redux, and TypeScript, resulting in a 15% increase in weekly user engagement.\nStreamlined application rendering pathways, reducing bundle sizes by 20% and improving Core Web Vitals overall script loading speeds.\nCoordinated with 3 backend designers to integrate complex PostgreSQL database endpoints with secure JSON REST APIs."
        },
        {
          id: "exp-2",
          company: "Boston Code Corp",
          role: "Junior Web Developer",
          duration: "Jun 2023 - Oct 2024",
          bulletsText: "Developed and maintained responsive marketing and checkout pages, increasing customer flow velocity by 0.5s.\nResolved and verified over 150 frontend styling and responsiveness bugs within standard sprint schedules."
        }
      ],
      educations: [
        {
          id: "edu-1",
          school: "Northeastern University",
          degree: "B.S. in Computer Science & Communication",
          year: "May 2023"
        }
      ],
      skills: "React, TypeScript, Node.js, Express, PostgreSQL, MongoDB, GraphQL, Git, Tailwind CSS, Webpack, RESTful APIs"
    }
  },
  productManager: {
    name: "Product Manager",
    data: {
      fullName: "Tara Sarkar",
      jobTitle: "Product Manager",
      email: "tara.sarkar@productmail.com",
      phone: "(555) 349-5821",
      location: "San Francisco, CA",
      website: "linkedin.com/in/tarasarkar",
      summary: "Dynamic and analytical Product Manager with 3 years of experience aligning cross-functional teams (Engineering, Design, and Marketing) to deploy complex SaaS products. Metrics-driven specialist experienced in managing Agile sprint lifecycles, and improving customer onboarding funnels.",
      experiences: [
        {
          id: "exp-1",
          company: "FinVibe Technologies",
          role: "Associate Product Manager",
          duration: "Jan 2025 - Present",
          bulletsText: "Orchestrated high-velocity cross-functional teams to launch the FinVibe 2.0 application, acquiring over 50,000 active app installations in under 3 months.\nUsed user performance tools (Mixpanel, Google Analytics) to redesign the checkout flow, successful mitigating abandonment rates by 12%."
        },
        {
          id: "exp-2",
          company: "FinVibe Technologies",
          role: "Product Analyst",
          duration: "Aug 2023 - Dec 2024",
          bulletsText: "Conducted funnel metrics testing and customer research, presenting actionable reports that drove an incremental $40k in monthly recurring revenue.\nAuthored clear, comprehensive Product Requirement Documents (PRDs) for a team of 8 core developers."
        }
      ],
      educations: [
        {
          id: "edu-1",
          school: "University of California, Berkeley",
          degree: "B.A. in Economics & Data Science",
          year: "May 2023"
        }
      ],
      skills: "Product Strategy, Roadmap Planning, Agile Scrum, Mixpanel, SQL Querying, User Journey Mapping, Figma Prototyping, A/B Testing"
    }
  },
  dataAnalyst: {
    name: "Data Analyst",
    data: {
      fullName: "Jordan Vance",
      jobTitle: "Senior Business Data Analyst",
      email: "jordan.vance@databox.net",
      phone: "(555) 892-4103",
      location: "Austin, TX",
      website: "github.com/vance-data",
      summary: "Detail-oriented Data Analyst with 4+ years of professional experience modeling complex data pipelines, formulating interactive executive dashboards, and conveying core commercial trends that optimize corporate budgeting strategies.",
      experiences: [
        {
          id: "exp-1",
          company: "DataStream Analytics",
          role: "Data Analyst",
          duration: "Mar 2024 - Present",
          bulletsText: "Engineered robust SQL and Python processing scripts, decreasing manual pipeline preparation overheads by 18 hours per week.\nFormulated 12+ real-time Tableau performance dashboards for department managers, highlighting dynamic quarterly conversion trends."
        },
        {
          id: "exp-2",
          company: "Apex Sales Solutions",
          role: "Junior Business Analyst",
          duration: "Sep 2022 - Feb 2024",
          bulletsText: "Parsed and filtered historical sales leads data, pinpointing three unaddressed audience subsets and augmenting outreach engagement by 8%.\nManaged relational MySQL inventory and CRM software schemas, ensuring compliance with monthly transactional reports."
        }
      ],
      educations: [
        {
          id: "edu-1",
          school: "University of Texas at Austin",
          degree: "B.S. in Statistics & Relational Systems",
          year: "Graduated Dec 2022"
        }
      ],
      skills: "SQL (PostgreSQL, MySQL), Python (Pandas, NumPy), Tableau, Power BI, Excel Modeling, R, Predictive Modeling, ETL Pipelines"
    }
  },
  minimalistEntry: {
    name: "General / Starter Template",
    data: {
      fullName: "Taylor Morgan",
      jobTitle: "Business Associate",
      email: "taylor.morgan@email.com",
      phone: "(555) 723-9182",
      location: "Chicago, IL",
      website: "linkedin.com/in/taylor-morgan",
      summary: "Goal-oriented, energetic professional seeking to leverage strong analytical communication, workflow automation, and customer success management expertise to support high-growth operational outcomes.",
      experiences: [
        {
          id: "exp-1",
          company: "Nexus Enterprises",
          role: "Operations Coordinator",
          duration: "Jan 2024 - Present",
          bulletsText: "Facilitated daily scheduling, customer ticketing pipelines, and client reports, improving response speed by 25%.\nAutomated redundant reporting operations using Google Apps Script, reclaiming 4 hours of weekly team administrative overhead."
        }
      ],
      educations: [
        {
          id: "edu-1",
          school: "Depaul University",
          degree: "B.S. in Business Administration",
          year: "June 2023"
        }
      ],
      skills: "Operations Management, Project Support, Google Apps Script, CRM Databases, Strategic Writing, Customer Relations"
    }
  }
};

interface ResumeBuilderProps {
  onInjectResume: (plainTextResume: string) => void;
  onNavigateTab: (tabId: "analyze" | "bullets" | "cover" | "coach") => void;
}

export function ResumeBuilder({ onInjectResume, onNavigateTab }: ResumeBuilderProps) {
  // State initialization
  const [activePreset, setActivePreset] = useState<string>("softwareEngineer");
  const [resume, setResume] = useState<ResumeState>({ ...TEMPLATE_PRESETS.softwareEngineer.data });
  const [themeStyle, setThemeStyle] = useState<"clean" | "slate" | "accent">("clean");
  const [activeSection, setActiveSection] = useState<"personal" | "summary" | "experience" | "education" | "skills">("personal");
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"split" | "edit" | "preview">("split");

  // Load a preset template
  const handleLoadPreset = (presetKey: string) => {
    setActivePreset(presetKey);
    // Deep clone state to avoid mutations
    const preset = TEMPLATE_PRESETS[presetKey].data;
    setResume(JSON.parse(JSON.stringify(preset)));
  };

  // Field change handler
  const handleFieldChange = (field: keyof ResumeState, value: any) => {
    setResume(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Experience changes
  const handleExperienceChange = (id: string, field: keyof WorkExperience, value: string) => {
    setResume(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addExperience = () => {
    const newExp: WorkExperience = {
      id: `exp-${Date.now()}`,
      company: "",
      role: "",
      duration: "",
      bulletsText: ""
    };
    setResume(prev => ({
      ...prev,
      experiences: [...prev.experiences, newExp]
    }));
  };

  const removeExperience = (id: string) => {
    setResume(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  // Education changes
  const handleEducationChange = (id: string, field: keyof Education, value: string) => {
    setResume(prev => ({
      ...prev,
      educations: prev.educations.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      school: "",
      degree: "",
      year: ""
    };
    setResume(prev => ({
      ...prev,
      educations: [...prev.educations, newEdu]
    }));
  };

  const removeEducation = (id: string) => {
    setResume(prev => ({
      ...prev,
      educations: prev.educations.filter(edu => edu.id !== id)
    }));
  };

  // Generate plain-text for export & injection
  const getPlaintextOutput = (): string => {
    const header = `${resume.fullName.toUpperCase()}\n${resume.email} | ${resume.phone} | ${resume.location}\n${resume.website ? resume.website + '\n' : ''}\n`;
    
    const summarySec = `PROFESSIONAL SUMMARY\n${resume.summary}\n\n`;
    
    const skillsSec = `TECHNICAL SKILLS\n${resume.skills}\n\n`;
    
    let expSec = `PROFESSIONAL EXPERIENCE\n`;
    resume.experiences.forEach(exp => {
      expSec += `${exp.role} | ${exp.company} | ${exp.duration}\n`;
      const bullets = exp.bulletsText.split('\n').filter(b => b.trim().length > 0);
      bullets.forEach(b => {
        const cleanB = b.trim().startsWith('-') || b.trim().startsWith('•') ? b.trim() : `- ${b.trim()}`;
        expSec += `${cleanB}\n`;
      });
      expSec += `\n`;
    });

    let eduSec = `EDUCATION\n`;
    resume.educations.forEach(edu => {
      eduSec += `${edu.degree} - ${edu.school} (${edu.year})\n`;
    });

    return `${header}${summarySec}${skillsSec}${expSec}${eduSec}`.trim();
  };

  // Generate markdown output
  const getMarkdownOutput = (): string => {
    const header = `# ${resume.fullName}\n**Email:** ${resume.email} | **Phone:** ${resume.phone} | **Location:** ${resume.location}\n${resume.website ? `**Website:** [${resume.website}](https://${resume.website})\n` : ''}\n---\n\n`;
    
    const summarySec = `## Professional Summary\n${resume.summary}\n\n`;
    
    const skillsArr = resume.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
    const skillsSec = `## Skills\n${skillsArr.map(s => `* ${s}`).join('\n')}\n\n`;
    
    let expSec = `## Work Experience\n\n`;
    resume.experiences.forEach(exp => {
      expSec += `### ${exp.role} \n**${exp.company}** - *${exp.duration}*\n`;
      const bullets = exp.bulletsText.split('\n').filter(b => b.trim().length > 0);
      bullets.forEach(b => {
        const cleanB = b.trim().startsWith('-') || b.trim().startsWith('•') ? b.trim().slice(1).trim() : b.trim();
        expSec += `* ${cleanB}\n`;
      });
      expSec += `\n`;
    });

    let eduSec = `## Education\n\n`;
    resume.educations.forEach(edu => {
      eduSec += `* **${edu.degree}** \n  ${edu.school} — *${edu.year}*\n`;
    });

    return `${header}${summarySec}${skillsSec}${expSec}${eduSec}`.trim();
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(getMarkdownOutput());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([getPlaintextOutput()], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${resume.fullName.toLowerCase().replace(/\s+/g, "_")}_resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleInject = () => {
    const output = getPlaintextOutput();
    onInjectResume(output);
    onNavigateTab("analyze");
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <LayoutGrid className="text-indigo-400 h-5 w-5" />
            Interactive Resume Builder & Templates
          </h2>
          <p className="text-sm text-slate-400">
            Create a pristine, ATS-compliant plaintext resume. Use our templates to bootstrap, style with CSS themes, and inject directly into the Analyzer.
          </p>
        </div>

        {/* Action button to inject directly */}
        <button
          onClick={handleInject}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-505 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold rounded-xl flex items-center gap-2 transition-all shadow-md shadow-indigo-500/10 cursor-pointer hover:-translate-y-0.5"
        >
          <ClipboardCheck size={16} />
          Use as Workspace Resume
        </button>
      </div>

      {/* Preset Starter Selectors as requested by the user */}
      <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
        <label className="block text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2 font-mono">
          🚀 Choice 1: Select a Basic Template to Start
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {Object.entries(TEMPLATE_PRESETS).map(([key, item]) => (
            <button
              key={key}
              onClick={() => handleLoadPreset(key)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all text-left truncate cursor-pointer ${
                activePreset === key 
                  ? "bg-indigo-500/15 border-indigo-500 text-white" 
                  : "bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              <div className="font-bold mb-0.5">{item.name}</div>
              <div className="text-[9px] text-slate-500 font-normal">Pre-filled copy</div>
            </button>
          ))}
        </div>
      </div>

      {/* Control Tools Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/20 p-3 rounded-xl border border-slate-800/50">
        
        {/* VIEW SELECTOR */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
          {(["split", "edit", "preview"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1.5 rounded text-xs font-medium uppercase tracking-wider transition-all cursor-pointer ${
                viewMode === mode
                  ? "bg-slate-905 bg-slate-900 border border-slate-800 text-indigo-400 font-bold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {mode === "split" ? "Side-by-side" : mode === "edit" ? "Edit Form" : "Full Preview"}
            </button>
          ))}
        </div>

        {/* THEME STYLE PRESETS */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
            Preview Style:
          </span>
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
            {[
              { id: "clean", label: "Classic Executive" },
              { id: "slate", label: "Technical Minimalist" },
              { id: "accent", label: "Emerald Modernist" }
            ].map(style => (
              <button
                key={style.id}
                onClick={() => setThemeStyle(style.id as any)}
                className={`px-2.5 py-1 rounded text-[10px] font-semibold transition-all cursor-pointer ${
                  themeStyle === style.id
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* CORE BUILDER CANVAS SPLITTER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE FORM EDITING PANEL */}
        {(viewMode === "split" || viewMode === "edit") && (
          <div className={`${viewMode === "split" ? "lg:col-span-6" : "lg:col-span-12"} bg-slate-900/40 border border-slate-800 rounded-2xl p-5 shadow-xs space-y-5`}>
            
            {/* Form Section Navigation Tabs */}
            <div className="flex overflow-x-auto gap-1 border-b border-slate-800 pb-2 no-scrollbar">
              {[
                { id: "personal", label: "Contact", icon: User },
                { id: "summary", label: "Summary", icon: Sparkles },
                { id: "experience", label: "Experience", icon: Briefcase },
                { id: "education", label: "Education", icon: GraduationCap },
                { id: "skills", label: "Skills", icon: Wrench }
              ].map(sec => {
                const Icon = sec.icon;
                const isSecActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSection(sec.id as any)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isSecActive
                        ? "bg-indigo-650 bg-indigo-600 text-white"
                        : "bg-slate-950/40 border border-slate-800/80 text-slate-450 text-slate-400 hover:text-white"
                    }`}
                  >
                    <Icon size={12} />
                    {sec.label}
                  </button>
                );
              })}
            </div>

            {/* FORM CARD TRANSITION CHANGER */}
            <div className="min-h-[300px]">
              
              {/* SECTION: PERSONAL DETAILS */}
              {activeSection === "personal" && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-1.5 flex items-center gap-1.5 font-mono">
                    <User size={14} className="text-indigo-400" />
                    Personal & Contact Information
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                      <input
                        type="text"
                        value={resume.fullName}
                        onChange={(e) => handleFieldChange("fullName", e.target.value)}
                        className="w-full text-xs p-3 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 text-slate-300 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Job Title</label>
                      <input
                        type="text"
                        value={resume.jobTitle}
                        onChange={(e) => handleFieldChange("jobTitle", e.target.value)}
                        className="w-full text-xs p-3 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 text-slate-300 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                      <input
                        type="email"
                        value={resume.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 text-slate-300 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={resume.phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 text-slate-300 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Location (City, ST)</label>
                      <input
                        type="text"
                        value={resume.location}
                        onChange={(e) => handleFieldChange("location", e.target.value)}
                        className="w-full text-xs p-2.5 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 text-slate-300 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Portfolio Link / LinkedIn / GitHub</label>
                    <input
                      type="text"
                      value={resume.website}
                      onChange={(e) => handleFieldChange("website", e.target.value)}
                      placeholder="e.g. github.com/username or linkedin.com/in/username"
                      className="w-full text-xs p-3 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 text-slate-300 outline-none"
                    />
                  </div>
                </div>
              )}

              {/* SECTION: SUMMARY */}
              {activeSection === "summary" && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-1.5 flex items-center gap-1.5 font-mono">
                    <Sparkles size={14} className="text-indigo-400" />
                    High-Impact Summary Statement
                  </h3>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Professional Summary
                    </label>
                    <textarea
                      value={resume.summary}
                      onChange={(e) => handleFieldChange("summary", e.target.value)}
                      rows={5}
                      placeholder="Write 3-4 professional sentences showcasing key results and value you deliver."
                      className="w-full p-3 text-xs bg-slate-950/50 border border-slate-800 focus:border-indigo-500 rounded-xl outline-none resize-none text-slate-300 leading-relaxed font-normal"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block text-right font-mono">
                      {resume.summary.length} characters
                    </span>
                  </div>
                </div>
              )}

              {/* SECTION: EXPERIENCE */}
              {activeSection === "experience" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-mono">
                      <Briefcase size={14} className="text-indigo-400" />
                      Professional History
                    </h3>
                    <button
                      type="button"
                      onClick={addExperience}
                      className="px-2.5 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus size={12} /> Add Role
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                    {resume.experiences.length === 0 ? (
                      <p className="text-center py-6 text-xs text-slate-500">
                        No work experience added. Click "+ Add Role" to start.
                      </p>
                    ) : (
                      resume.experiences.map((exp, idx) => (
                        <div key={exp.id} className="p-4 bg-slate-950/50 border border-slate-800/80 rounded-xl space-y-3 relative group">
                          
                          <div className="absolute top-3 right-3 opacity-10 sm:opacity-50 group-hover:opacity-100 transition-opacity">
                            <button
                              type="button"
                              onClick={() => removeExperience(exp.id)}
                              className="p-1 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-colors cursor-pointer"
                              title="Delete Role"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>

                          <div className="text-[11px] font-semibold text-slate-500 font-mono">
                            Experience Entry #{idx + 1}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase">Company/Org</label>
                              <input
                                type="text"
                                value={exp.company}
                                onChange={(e) => handleExperienceChange(exp.id, "company", e.target.value)}
                                className="w-full text-xs p-2 bg-[#020617] border border-slate-800 rounded-lg outline-none text-slate-300"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase">Role Title</label>
                              <input
                                type="text"
                                value={exp.role}
                                onChange={(e) => handleExperienceChange(exp.id, "role", e.target.value)}
                                className="w-full text-xs p-2 bg-[#020617] border border-slate-800 rounded-lg outline-none text-slate-300"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase">Duration (Years)</label>
                              <input
                                type="text"
                                value={exp.duration}
                                onChange={(e) => handleExperienceChange(exp.id, "duration", e.target.value)}
                                placeholder="e.g. Jan 2024 - Present"
                                className="w-full text-xs p-2 bg-[#020617] border border-slate-800 rounded-lg outline-none text-slate-300"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">
                              Job Accomplishments (Write each bullet on a separate line)
                            </label>
                            <textarea
                              value={exp.bulletsText}
                              onChange={(e) => handleExperienceChange(exp.id, "bulletsText", e.target.value)}
                              rows={3}
                              placeholder="e.g. - Built frontend dashboards with React and Redux.\n• Increased team velocity by 15% via automated scripts."
                              className="w-full p-2 text-xs bg-[#020617] border border-slate-800 focus:border-indigo-500 rounded-lg outline-none resize-none text-slate-300 font-mono leading-relaxed"
                            />
                          </div>

                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* SECTION: EDUCATION */}
              {activeSection === "education" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-mono">
                      <GraduationCap size={14} className="text-indigo-400" />
                      Academic Credentials
                    </h3>
                    <button
                      type="button"
                      onClick={addEducation}
                      className="px-2.5 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Plus size={12} /> Add Degree
                    </button>
                  </div>

                  <div className="space-y-3 max-h-[350px] overflow-y-auto">
                    {resume.educations.length === 0 ? (
                      <p className="text-center py-6 text-xs text-slate-500">
                        No academic rows added. Click "+ Add Degree" to start.
                      </p>
                    ) : (
                      resume.educations.map((edu, idx) => (
                        <div key={edu.id} className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl space-y-2 relative group">
                          
                          <button
                            type="button"
                            onClick={() => removeEducation(edu.id)}
                            className="absolute top-2.5 right-2.5 opacity-40 hover:opacity-100 p-0.5 text-slate-500 hover:text-rose-400 transition-all cursor-pointer"
                            title="Delete education block"
                          >
                            <Trash2 size={12} />
                          </button>

                          <div className="text-[10px] text-slate-550 font-mono">Degree block #{idx + 1}</div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div>
                              <input
                                type="text"
                                placeholder="University/School"
                                value={edu.school}
                                onChange={(e) => handleEducationChange(edu.id, "school", e.target.value)}
                                className="w-full text-xs p-2 bg-[#020617] border border-slate-800 rounded-lg outline-none text-slate-300"
                              />
                            </div>
                            <div>
                              <input
                                type="text"
                                placeholder="Degree (e.g. B.S. in Biology)"
                                value={edu.degree}
                                onChange={(e) => handleEducationChange(edu.id, "degree", e.target.value)}
                                className="w-full text-xs p-2 bg-[#020617] border border-slate-800 rounded-lg outline-none text-slate-300"
                              />
                            </div>
                            <div>
                              <input
                                type="text"
                                placeholder="Graduation Year"
                                value={edu.year}
                                onChange={(e) => handleEducationChange(edu.id, "year", e.target.value)}
                                className="w-full text-xs p-2 bg-[#020617] border border-slate-800 rounded-lg outline-none text-slate-300"
                              />
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* SECTION: SKILLS */}
              {activeSection === "skills" && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-1.5 flex items-center gap-1.5 font-mono">
                    <Wrench size={14} className="text-indigo-400" />
                    Keywords & Tool Skills
                  </h3>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Technical & Core Competencies (Separate with commas)
                    </label>
                    <textarea
                      value={resume.skills}
                      onChange={(e) => handleFieldChange("skills", e.target.value)}
                      rows={5}
                      placeholder="React, TypeScript, SQL, Agile Methods, Project Management, Node.js..."
                      className="w-full p-3 text-xs bg-slate-950/50 border border-slate-800 focus:border-indigo-500 rounded-xl outline-none resize-none text-slate-300 leading-relaxed font-mono"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {resume.skills.split(',').map(s => s.trim()).filter(s => s.length > 0).map((tag, i) => (
                        <span key={i} className="inline-flex text-[9px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/15">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Quick Helper Banner */}
            <div className="mt-4 p-3 bg-slate-950/50 rounded-xl border border-slate-850 flex items-start gap-2">
              <span className="text-yellow-405 mt-0.5 text-xs">💡</span>
              <p className="text-[10px] text-slate-400 leading-relaxed font-normal">
                <strong>ATS Layout Tip:</strong> Multi-column charts or complex HTML graphical grids can confuse simple parser engines. We recommend using a clean, text-driven structural grid for maximum security.
              </p>
            </div>

          </div>
        )}

        {/* RIGHT COLUMN: RENDERED PREVIEW OR EXPORTS CANVAS */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className={`${viewMode === "split" ? "lg:col-span-6" : "lg:col-span-12"} space-y-4`}>
            
            {/* Action Bar */}
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                Live Render Screen
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCopyMarkdown}
                  className="px-2.5 py-1.5 bg-[#020617] border border-slate-800 hover:bg-slate-900 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                  title="Copy styled Markdown"
                >
                  <Copy size={11} />
                  {copied ? "Copied!" : "Copy Markdown"}
                </button>
                <button
                  onClick={handleDownloadTxt}
                  className="px-2.5 py-1.5 bg-[#020617] border border-slate-800 hover:bg-slate-905 hover:bg-slate-900 rounded-lg text-[10px] font-bold text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
                  title="Download .txt Plain-text"
                >
                  <FileDown size={11} />
                  Download .txt
                </button>
              </div>
            </div>

            {/* Visual Render Container Board */}
            <div 
              className={`p-6 rounded-2xl shadow-xl max-h-[580px] overflow-y-auto text-left leading-relaxed font-sans transition-all duration-300 ${
                themeStyle === "clean" 
                  ? "bg-white text-slate-800 border-t-[8px] border-t-slate-800 border-x border-b border-transparent shadow-sm"
                  : themeStyle === "slate"
                  ? "bg-slate-950 text-slate-100 border border-slate-800 font-mono shadow-md"
                  : "bg-slate-900/60 text-slate-200 border-l-[8px] border-l-emerald-500 border-y border-r border-slate-800 hover:border-slate-700 shadow-sm"
              }`}
            >
              
              {/* STYLING RENDER CONTROLLER */}
              {themeStyle === "clean" && (
                <div className="space-y-4 text-[13px]">
                  
                  {/* Executive Header */}
                  <div className="text-center border-b border-slate-200 pb-3">
                    <h2 className="text-xl font-extrabold text-slate-900 font-serif leading-none tracking-tight">
                      {resume.fullName || "Taylor Morgan"}
                    </h2>
                    <p className="text-xs font-bold text-indigo-750 uppercase tracking-widest mt-1 font-serif">
                      {resume.jobTitle || "Job Candidate"}
                    </p>
                    <div className="text-[11px] text-slate-500 flex flex-wrap justify-center gap-2 mt-2 font-sans">
                      <span>{resume.email}</span>
                      <span>•</span>
                      <span>{resume.phone}</span>
                      <span>•</span>
                      <span>{resume.location}</span>
                      {resume.website && (
                        <>
                          <span>•</span>
                          <span className="font-semibold text-slate-600">{resume.website}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Summary */}
                  {resume.summary && (
                    <div className="space-y-1">
                      <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider font-serif border-b border-slate-100 pb-0.5">
                        Professional Summary
                      </h4>
                      <p className="text-xs text-slate-650 leading-relaxed font-normal">
                        {resume.summary}
                      </p>
                    </div>
                  )}

                  {/* Skills Grid */}
                  {resume.skills && (
                    <div className="space-y-1 pt-1">
                      <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider font-serif border-b border-slate-100 pb-0.5">
                        Core Competencies
                      </h4>
                      <p className="text-xs text-slate-600 font-mono leading-relaxed bg-slate-50 p-2 rounded border border-slate-100">
                        {resume.skills.split(',').map(s => s.trim()).join('   •   ')}
                      </p>
                    </div>
                  )}

                  {/* Professional Exp */}
                  <div className="space-y-3 pt-1">
                    <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider font-serif border-b border-slate-100 pb-0.5">
                      Professional Experience
                    </h4>
                    {resume.experiences.length === 0 ? (
                      <em className="text-xs text-slate-400 block font-sans">Add experience details in form</em>
                    ) : (
                      resume.experiences.map((exp) => (
                        <div key={exp.id} className="space-y-1">
                          <div className="flex justify-between items-baseline font-serif">
                            <span className="font-extrabold text-slate-900 text-xs sm:text-sm">
                              {exp.role || "Role"} at <span className="italic">{exp.company || "Company"}</span>
                            </span>
                            <span className="text-[10px] font-bold text-slate-500 font-sans">
                              {exp.duration || "Duration"}
                            </span>
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-slate-650 leading-normal font-sans">
                            {exp.bulletsText.split('\n').filter(b => b.trim().length > 0).map((b, i) => {
                              const cleanB = b.trim().startsWith('-') || b.trim().startsWith('•') ? b.trim().slice(1).trim() : b.trim();
                              return <li key={i}>{cleanB}</li>;
                            })}
                          </ul>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Academic Credentials */}
                  <div className="space-y-2 pt-1">
                    <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider font-serif border-b border-slate-100 pb-0.5">
                      Education & Credentials
                    </h4>
                    {resume.educations.map((edu) => (
                      <div key={edu.id} className="flex justify-between items-baseline text-xs font-sans">
                        <div className="text-slate-800">
                          <strong className="font-bold text-slate-900">{edu.degree}</strong> – <span>{edu.school}</span>
                        </div>
                        <span className="text-[10px] text-slate-550 font-bold block">{edu.year}</span>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* STYLING RENDER CONTROLLER: SLATE */}
              {themeStyle === "slate" && (
                <div className="space-y-5 text-slate-200 text-xs">
                  
                  {/* Slate Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-3 border-b border-slate-800 pb-4">
                    <div>
                      <h2 className="text-base font-extrabold text-white font-mono uppercase tracking-widest">{resume.fullName || "Taylor Morgan"}</h2>
                      <p className="text-indigo-400 font-semibold tracking-wider uppercase mt-1">{resume.jobTitle || "Business Associate"}</p>
                    </div>
                    <div className="text-[10px] text-slate-400 space-y-0.5 font-mono text-left sm:text-right">
                      <div className="flex items-center gap-1.5"><span className="text-indigo-500">▶</span> {resume.email}</div>
                      <div className="flex items-center gap-1.5"><span className="text-indigo-500">▶</span> {resume.phone}</div>
                      <div className="flex items-center gap-1.5"><span className="text-indigo-500">▶</span> {resume.location}</div>
                      {resume.website && <div className="flex items-center gap-1.5 text-indigo-400"><span className="text-indigo-500">▶</span> {resume.website}</div>}
                    </div>
                  </div>

                  {/* Summary section */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-indigo-405 text-indigo-400 uppercase font-bold tracking-wider">
                      <span>INFO_SUMMARY</span>
                      <div className="h-0.5 flex-1 bg-slate-800" />
                    </div>
                    <p className="text-slate-400 leading-relaxed font-mono pl-3 border-l border-indigo-500/20">
                      {resume.summary}
                    </p>
                  </div>

                  {/* Skills tags */}
                  {resume.skills && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-indigo-400 uppercase font-bold tracking-wider">
                        <span>TECH_INDEX</span>
                        <div className="h-0.5 flex-1 bg-slate-800" />
                      </div>
                      <div className="flex flex-wrap gap-1.5 pl-3">
                        {resume.skills.split(',').map(s => s.trim()).filter(s => s.length > 0).map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 font-mono text-[9px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Experiences */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-indigo-400 uppercase font-bold tracking-wider">
                      <span>WORK_CHRONOLOGY</span>
                      <div className="h-0.5 flex-1 bg-slate-800" />
                    </div>
                    
                    <div className="space-y-3 pl-3">
                      {resume.experiences.map((exp) => (
                        <div key={exp.id} className="space-y-1.5">
                          <div className="flex justify-between items-baseline font-bold">
                            <span className="text-white">[{exp.role}] @ {exp.company}</span>
                            <span className="text-[10px] text-indigo-400">{exp.duration}</span>
                          </div>
                          <ul className="space-y-1 pl-4 list-disc text-slate-400 leading-relaxed">
                            {exp.bulletsText.split('\n').filter(b => b.trim().length > 0).map((b, i) => {
                              const cleanB = b.trim().startsWith('-') || b.trim().startsWith('•') ? b.trim().slice(1).trim() : b.trim();
                              return <li key={i}>{cleanB}</li>;
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Academic Credentials */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-indigo-400 uppercase font-bold tracking-wider">
                      <span>ACADEMIC_LOG</span>
                      <div className="h-0.5 flex-1 bg-slate-800" />
                    </div>
                    
                    <div className="pl-3 space-y-1.5">
                      {resume.educations.map((edu) => (
                        <div key={edu.id} className="flex justify-between items-baseline font-mono text-slate-400">
                          <div>
                            <span className="text-slate-350">★</span> <span className="font-bold text-white">{edu.degree}</span> - {edu.school}
                          </div>
                          <span className="text-[10px] text-slate-500 font-bold">{edu.year}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* STYLING RENDER CONTROLLER: EMERALD ACCENT */}
              {themeStyle === "accent" && (
                <div className="space-y-4 text-xs font-sans">
                  
                  {/* Modern Emerald Border Box Header */}
                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="text-lg font-black text-white hover:text-emerald-450 transition-colors">{resume.fullName}</h2>
                      <p className="text-emerald-400 font-semibold text-[11px] uppercase tracking-widest mt-0.5 font-mono">{resume.jobTitle}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[10px] text-slate-400 font-mono">
                      <div>📧 {resume.email}</div>
                      <div>📞 {resume.phone}</div>
                      <div>📍 {resume.location}</div>
                      {resume.website && <div className="text-emerald-400">🔗 {resume.website}</div>}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-1 pt-1">
                    <h4 className="text-[10px] font-bold uppercase text-emerald-400 tracking-widest font-mono">
                      // Summary Context
                    </h4>
                    <p className="text-slate-300 leading-relaxed font-normal">
                      {resume.summary}
                    </p>
                  </div>

                  {/* Skills tag group */}
                  {resume.skills && (
                    <div className="space-y-1.5 pt-1">
                      <h4 className="text-[10px] font-bold uppercase text-emerald-400 tracking-widest font-mono">
                        // Skill Tags Index
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {resume.skills.split(',').map(s => s.trim()).filter(s => s.length > 0).map((tag, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/15 text-emerald-400 text-[10px] font-bold font-mono">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Experiences list */}
                  <div className="space-y-3 pt-1">
                    <h4 className="text-[10px] font-bold uppercase text-emerald-400 tracking-widest font-mono">
                      // Practical Accomplishments
                    </h4>
                    <div className="space-y-3.5">
                      {resume.experiences.map((exp) => (
                        <div key={exp.id} className="space-y-1 bg-slate-950/40 p-3 rounded-xl border border-slate-850">
                          <div className="flex justify-between items-baseline font-bold flex-wrap gap-2 mb-1">
                            <span className="text-white text-xs sm:text-[13px]">
                              {exp.role} <span className="text-emerald-450 text-emerald-400">@ {exp.company}</span>
                            </span>
                            <span className="text-[9px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded font-mono">
                              {exp.duration}
                            </span>
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-300 leading-normal">
                            {exp.bulletsText.split('\n').filter(b => b.trim().length > 0).map((b, i) => {
                              const cleanB = b.trim().startsWith('-') || b.trim().startsWith('•') ? b.trim().slice(1).trim() : b.trim();
                              return <li key={i}>{cleanB}</li>;
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Academics */}
                  <div className="space-y-2 pt-1">
                    <h4 className="text-[10px] font-bold uppercase text-emerald-400 tracking-widest font-mono">
                      // Academic History
                    </h4>
                    {resume.educations.map((edu) => (
                      <div key={edu.id} className="p-2.5 bg-slate-950/40 border border-slate-850 rounded-xl flex justify-between items-baseline text-xs">
                        <div className="text-slate-300 font-medium">
                          <strong>{edu.degree}</strong> from <span className="text-white font-bold">{edu.school}</span>
                        </div>
                        <span className="text-[10px] font-bold font-mono text-emerald-400">{edu.year}</span>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>

            {/* Injection Widget Card */}
            <div className="bg-indigo-950/20 border border-indigo-500/10 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="text-left space-y-0.5">
                <h5 className="text-xs font-bold text-white flex items-center gap-1 select-none">
                  <Sparkles size={12} className="text-indigo-400" />
                  Ready to optimize these credentials?
                </h5>
                <p className="text-[10px] text-slate-450 text-slate-400 font-normal">
                  Send this formatted draft directly into your live workspace for instantaneous ATS feedback.
                </p>
              </div>
              <button
                type="button"
                onClick={handleInject}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow transition-all cursor-pointer hover:-translate-y-0.5"
              >
                <ClipboardCheck size={13} />
                Inject & Parse
              </button>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
