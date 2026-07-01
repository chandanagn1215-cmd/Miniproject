/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { FileData } from "../types";
import { Upload, FileText, Trash2, HelpCircle, FileDown, CheckCircle } from "lucide-react";

interface ResumeInputProps {
  resumeText: string;
  setResumeText: (text: string) => void;
  resumeFile: FileData | null;
  setResumeFile: (file: FileData | null) => void;
  jobDescription: string;
  setJobDescription: (text: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const ResumeInput: React.FC<ResumeInputProps> = ({
  resumeText,
  setResumeText,
  resumeFile,
  setResumeFile,
  jobDescription,
  setJobDescription,
  onSubmit,
  isLoading,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState<"upload" | "paste">("upload");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file) return;

    // Check size limit: 4MB max for comfortable API limits
    const maxSize = 4 * 1024 * 1024;
    if (file.size > maxSize) {
      alert("Please upload a file smaller than 4MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Str = e.target?.result as string;
      setResumeFile({
        name: file.name,
        type: file.type || "application/pdf", // fallback default
        size: file.size,
        base64: base64Str,
      });
      // Optionally also parse as text if it's plaintext
      if (file.type === "text/plain") {
        const textReader = new FileReader();
        textReader.onload = (ev) => {
          setResumeText(ev.target?.result as string);
        };
        textReader.readAsText(file);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const canSubmit = (resumeFile !== null || resumeText.trim().length > 0) && jobDescription.trim().length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* COLUMN 1: Resume Submission */}
      <div className="lg:col-span-6 bg-slate-900/40 p-5 rounded-2xl border border-slate-800 flex flex-col h-full min-h-[460px]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold font-mono">1</span>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Your Resume</h2>
          </div>
          
          <div className="flex bg-slate-950 border border-slate-800 p-0.5 rounded-lg text-xs font-medium">
            <button
              type="button"
              onClick={() => setActiveTab("upload")}
              className={`px-3 py-1.5 rounded-md transition-all duration-150 cursor-pointer ${
                activeTab === "upload" 
                  ? "bg-slate-800 text-white shadow-xs font-semibold" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Upload File
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("paste")}
              className={`px-3 py-1.5 rounded-md transition-all duration-150 cursor-pointer ${
                activeTab === "paste" 
                  ? "bg-slate-800 text-white shadow-xs font-semibold" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Paste Text
            </button>
          </div>
        </div>

        {activeTab === "upload" ? (
          <div className="flex-1 flex flex-col justify-between">
            {resumeFile ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 border-2 border-dashed border-indigo-500/20 bg-indigo-500/5 rounded-xl">
                <div className="relative p-4 bg-slate-950 border border-indigo-500/25 rounded-2xl shadow-sm mb-4">
                  {resumeFile.type.includes("pdf") ? (
                    <FileDown className="text-indigo-400 h-10 w-10 animate-bounce" />
                  ) : (
                    <FileText className="text-emerald-500 h-10 w-10 animate-pulse" />
                  )}
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white p-1">
                    <CheckCircle size={12} />
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white truncate max-w-full px-4 mb-1">
                  {resumeFile.name}
                </h4>
                <p className="text-xs text-slate-400 mb-4">
                  {formatBytes(resumeFile.size)} • {resumeFile.type.split("/")[1]?.toUpperCase() || "Document"}
                </p>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-350 bg-rose-[#020617] bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/35 px-3.5 py-2 rounded-lg font-medium transition-colors cursor-pointer"
                >
                  <Trash2 size={13} />
                  Remove Document
                </button>
              </div>
            ) : (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                className={`flex-1 flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl transition-all duration-200 cursor-pointer select-none group min-h-[220px] ${
                  dragActive
                    ? "border-indigo-500 bg-indigo-950/30 scale-[0.99] shadow-inner"
                    : "border-slate-800 hover:border-slate-700 hover:bg-slate-900/20"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl group-hover:scale-105 group-hover:border-indigo-550/30 group-hover:bg-indigo-950/50 transition-all duration-200 mb-3 text-slate-400 group-hover:text-indigo-400">
                  <Upload size={22} className="stroke-[2.5]" />
                </div>
                <h4 className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                  Drag & drop resume PDF or TXT
                </h4>
                <p className="text-xs text-slate-500 mt-1 max-w-[240px] text-center leading-relaxed">
                  Click to browse from your device. Supported format (PDF, TXT) up to 4MB.
                </p>
              </div>
            )}
            
            <div className="mt-4 p-3 bg-slate-950/40 border border-slate-800 rounded-xl flex items-start gap-2.5">
              <HelpCircle size={14} className="text-slate-505 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                <strong>Why PDF/TXT?</strong> Native PDF structures are verified automatically by Gemini, giving highly detailed page evaluations and exact keywords parsing.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your plain-text resume credentials here (Work experience, key accomplishments, contact details, education sections...)"
              className="flex-1 w-full p-3 text-sm bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 focus:bg-[#020617] outline-none resize-none font-mono text-slate-300 placeholder:text-slate-600 focus:ring-1 focus:ring-indigo-500/20 transition-all min-h-[220px]"
            />
            <p className="text-xs text-slate-500 mt-2 text-right">
              {resumeText.length > 0 ? `${resumeText.split(/\s+/).filter(Boolean).length} words` : "0 words"}
            </p>
          </div>
        )}
      </div>

      {/* COLUMN 2: Job Description */}
      <div className="lg:col-span-6 bg-slate-900/40 p-5 rounded-2xl border border-slate-800 flex flex-col h-full min-h-[460px]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold font-mono">2</span>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Target Job Description</h2>
          </div>
          <span className="text-xs text-slate-500">Required</span>
        </div>

        <div className="flex-1 flex flex-col">
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the target job description or key requirements here to optimize your match score..."
            className="flex-1 w-full p-3 text-sm bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 focus:bg-[#020617] outline-none resize-none font-normal text-slate-305 placeholder:text-slate-600 focus:ring-1 focus:ring-indigo-500/20 transition-all min-h-[220px]"
          />
          <p className="text-xs text-slate-500 mt-2 text-right">
            {jobDescription.length > 0 ? `${jobDescription.split(/\s+/).filter(Boolean).length} words` : "0 words"}
          </p>
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={onSubmit}
            disabled={!canSubmit || isLoading}
            className={`w-full py-3.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
              canSubmit && !isLoading
                ? "bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 active:translate-y-0"
                : "bg-slate-950 text-slate-600 border border-slate-850 cursor-not-allowed"
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                AI is Scanning & Scoring your Resume...
              </>
            ) : (
              "Match & Analyze Resume"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
