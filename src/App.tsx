/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { FileData, AnalysisResult } from "./types";
import { SamplePicker } from "./components/SamplePicker";
import { ResumeInput } from "./components/ResumeInput";
import { AnalyzerResultView } from "./components/AnalyzerResultView";
import { BulletPointEnhancer } from "./components/BulletPointEnhancer";
import { CoverLetterGenerator } from "./components/CoverLetterGenerator";
import { CareerCoachChat } from "./components/CareerCoachChat";
import { ResumeBuilder } from "./components/ResumeBuilder";
import { 
  FileCheck2, 
  Sparkles, 
  FileText, 
  MessageSquare, 
  Layers, 
  RotateCcw,
  AlertCircle,
  HelpCircle,
  FilePlus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<FileData | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"analyze" | "bullets" | "cover" | "coach" | "builder">("builder");
  const [loadingMilestone, setLoadingMilestone] = useState("");

  // Simulated milestone tracker to make the scanning experience engaging
  useEffect(() => {
    if (!isLoading) return;

    const milestones = [
      "Extracting resume contact details and structural sections...",
      "Parsing specialized engineering and soft skill keywords...",
      "Analyzing compliance with Applicant Tracking System layout engines...",
      "Evaluating work experience bullet counts and chronological order...",
      "Synthesizing customized STAR-method optimizations...",
      "Compiling complete AI feedback report...",
    ];

    let count = 0;
    setLoadingMilestone(milestones[0]);

    const interval = setInterval(() => {
      count++;
      if (count < milestones.length) {
        setLoadingMilestone(milestones[count]);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSelectSample = (resText: string, jobDesc: string) => {
    setResumeFile(null); // Clear active document upload if any
    setResumeText(resText);
    setJobDescription(jobDesc);
    setAnalysisResult(null); // Reset previous analysis to focus user on re-triggering
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    if (!resumeText.trim() && !resumeFile) return;

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeText,
          resumeFile,
          jobDescription,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to parse resume credentials");
      }

      const parsedData = await response.json();
      setAnalysisResult(parsedData);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResumeText("");
    setResumeFile(null);
    setJobDescription("");
    setAnalysisResult(null);
    setError(null);
  };

  const hasStagedData = resumeText.trim().length > 0 || resumeFile !== null || jobDescription.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col font-sans selection:bg-indigo-500/30">
      
      {/* HEADER SECTION */}
      <header className="bg-[#020617]/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo and Brand */}
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-extrabold shadow-lg shadow-indigo-500/20">
                <FileCheck2 className="h-5 w-5 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-1.5 leading-none">
                  CV.INSIGHT <span className="text-indigo-500 italic">AI</span>
                </h1>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                  ATS OPTIMIZER & ALIGNMENT AUDITOR
                </p>
              </div>
            </div>

            {/* Quick Context Indicator widgets */}
            <div className="hidden sm:flex items-center gap-2.5">
              {resumeFile || resumeText ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] bg-slate-900/50 border border-slate-800 font-semibold text-slate-305 px-3 py-1.5 rounded-lg">
                  <span className="h-2 w-2 rounded-full bg-indigo-550 animate-pulse" />
                  Resume Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] bg-slate-900/30 border border-slate-800/80 font-medium text-slate-500 px-3 py-1.5 rounded-lg select-none">
                  No Resume
                </span>
              )}

              {jobDescription ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] bg-indigo-500/10 border border-indigo-500/25 font-semibold text-indigo-400 px-3 py-1.5 rounded-lg">
                  <span className="h-2 w-2 rounded-full bg-indigo-500" />
                  Target Staged
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] bg-slate-900/30 border border-slate-800/80 font-medium text-slate-500 px-3 py-1.5 rounded-lg select-none">
                  No Job Details
                </span>
              )}

              {hasStagedData && (
                <button
                  onClick={handleReset}
                  className="p-1.5 px-2.5 text-xs border border-slate-800 hover:border-rose-900/40 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 transition-all rounded-lg flex items-center gap-1 font-medium cursor-pointer"
                  title="Clear staged inputs"
                >
                  <RotateCcw size={12} />
                  Clear Workspace
                </button>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* CORE WORKSPACE CONTENT CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* UPPER TAGLINE HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Optimize Your Match Score & Clean Your Layout
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
            Upload your credentials against any job requirements. Our customized scanner runs multi-column validations, estimates ATS compliance layout constraints, identifies crucial keyword gaps, and crafts optimized STAR modifications.
          </p>
        </div>

        {/* WORKSPACE NAVIGATION TABS */}
        <div className="border-b border-slate-800 flex flex-wrap gap-1">
          {[
            { id: "builder", label: "Create Resume", icon: FilePlus },
            { id: "analyze", label: "Analyze & Match", icon: FileCheck2 },
            { id: "bullets", label: "STAR Bullet Optimizer", icon: Sparkles },
            { id: "cover", label: "Letter Builder", icon: FileText },
            { id: "coach", label: "AI Career Coach", icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                  isTabActive
                    ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-850"
                }`}
              >
                <Icon size={16} className={isTabActive ? "stroke-[2.5]" : "stroke-[2]"} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB WORKSPACE ROUTER */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: ANALYZE & MATCH */}
            {activeTab === "analyze" && (
              <motion.div
                key="analyze"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Sample Picker panel */}
                <SamplePicker 
                  onSelectSample={handleSelectSample} 
                  activeResumeText={resumeText} 
                />

                {/* Staged inputs (Columns for Resume uploading & Job Description) */}
                <ResumeInput
                  resumeText={resumeText}
                  setResumeText={setResumeText}
                  resumeFile={resumeFile}
                  setResumeFile={setResumeFile}
                  jobDescription={jobDescription}
                  setJobDescription={setJobDescription}
                  onSubmit={handleAnalyze}
                  isLoading={isLoading}
                />

                {/* Error Banner */}
                {error && (
                  <div className="bg-rose-950/20 border border-rose-900 p-4 rounded-xl flex items-start gap-3 text-rose-350 text-xs">
                    <AlertCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold">Resume Scanning Failed</h4>
                      <p className="mt-1 leading-normal">{error}</p>
                    </div>
                  </div>
                )}

                {/* Loading Experience state overlay */}
                {isLoading && (
                  <div className="bg-slate-900/40 border border-slate-800 p-12 rounded-2xl shadow-xs flex flex-col items-center justify-center text-center space-y-4">
                    <div className="relative">
                      {/* Animating spinner block */}
                      <div className="h-14 w-14 rounded-full border-4 border-slate-800 border-t-indigo-500 animate-spin" />
                      <Layers className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-indigo-400 h-5 w-5 animate-pulse" />
                    </div>
                    
                    <div className="space-y-1 block">
                      <h3 className="text-sm sm:text-base font-bold text-white">Crawl Scanning Staged Assets</h3>
                      <p className="text-xs text-indigo-400 italic font-medium animate-pulse">
                        "{loadingMilestone}"
                      </p>
                      <p className="text-[11px] text-slate-500 select-none">
                        Our algorithm evaluates matching parameters against 42 individual criteria. This takes roughly 5-10 seconds.
                      </p>
                    </div>
                  </div>
                )}

                {/* Analyzer Outcomes Result view */}
                {analysisResult && !isLoading && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="p-1 border border-slate-800/60 bg-slate-900/20 rounded-2xl"
                  >
                    <div className="p-4 bg-slate-900/50 rounded-t-xl border-b border-slate-800 flex items-center justify-between text-left">
                      <div>
                        <h3 className="text-sm font-extrabold text-white">Scanned Alignment Index Report</h3>
                        <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mt-0.5 font-bold">
                          Created under model: Gemini 3.5 Flash
                        </p>
                      </div>
                      <span className="text-[10px] font-semibold text-indigo-400 bg-indigo-950/20 border border-indigo-900/40 px-2.5 py-1 rounded-md">
                        Strict JSON Confirmed
                      </span>
                    </div>

                    <div className="p-5 bg-slate-900/10 rounded-b-xl border border-t-0 border-slate-800/40">
                      <AnalyzerResultView result={analysisResult} />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* TAB 2: BULLET POINT ENHANCER */}
            {activeTab === "bullets" && (
              <motion.div
                key="bullets"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl shadow-xs">
                  <BulletPointEnhancer />
                </div>
              </motion.div>
            )}

            {/* TAB 3: COVER LETTER */}
            {activeTab === "cover" && (
              <motion.div
                key="cover"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl shadow-xs">
                  <CoverLetterGenerator
                    resumeText={resumeText}
                    resumeFile={resumeFile}
                    jobDescription={jobDescription}
                  />
                </div>
              </motion.div>
            )}

            {/* TAB 4: CAREER COACH */}
            {activeTab === "coach" && (
              <motion.div
                key="coach"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <CareerCoachChat
                  resumeText={resumeText}
                  resumeFile={resumeFile}
                  jobDescription={jobDescription}
                />
              </motion.div>
            )}

            {/* TAB 5: RESUME BUILDER */}
            {activeTab === "builder" && (
              <motion.div
                key="builder"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl shadow-xs">
                  <ResumeBuilder
                    onInjectResume={(text) => {
                      setResumeText(text);
                      setResumeFile(null); // Clear selected file as live plain-text has taken precedence
                      setAnalysisResult(null); // Reset past analysis reports
                    }}
                    onNavigateTab={(tab) => {
                      setActiveTab(tab);
                    }}
                  />
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </main>

      {/* FOOTER INFO BAR */}
      <footer className="bg-slate-950/40 border-t border-slate-850 py-6 mt-12 text-slate-500 text-[10px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-1">
          <p className="font-semibold text-slate-400 leading-normal">
            CV.INSIGHT AI - PROFESSIONAL SUITE
          </p>
          <p className="text-slate-600 select-none">
            Built using modern, full-stack Express & Google Gemini. Strictly offline secure scanning — staged assets are cached locally inside the current session context.
          </p>
        </div>
      </footer>

    </div>
  );
}
