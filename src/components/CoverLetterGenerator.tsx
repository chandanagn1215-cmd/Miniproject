/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FileData } from "../types";
import { Copy, FileDown, RefreshCw, Send, CheckCircle2, Award, Briefcase, FileText } from "lucide-react";

interface CoverLetterGeneratorProps {
  resumeText: string;
  resumeFile: FileData | null;
  jobDescription: string;
}

export const CoverLetterGenerator: React.FC<CoverLetterGeneratorProps> = ({
  resumeText,
  resumeFile,
  jobDescription,
}) => {
  const [tone, setTone] = useState<"professional" | "enthusiastic" | "creative" | "formal">("professional");
  const [companyName, setCompanyName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCoverLetter("");

    // Validation: make sure they provide a job description and some resume content
    if (!jobDescription.trim()) {
      setError("Please paste a target Job Description in the 'Analyze & Match' tab before generating.");
      return;
    }
    if (!resumeText.trim() && !resumeFile) {
      setError("Please define your Resume (as file or text) in the 'Analyze & Match' tab first.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText,
          resumeFile,
          jobDescription,
          tone,
          recipientName,
          companyName,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to generate Cover letter");
      }

      const data = await res.json();
      setCoverLetter(data.coverLetter);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during letter draft generation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!coverLetter) return;
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!coverLetter) return;
    const element = document.createElement("a");
    const file = new Blob([coverLetter], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${companyName ? companyName.replace(/\s+/g, "_") : "Cover_Letter"}_Draft.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const hasContext = (resumeText.trim().length > 0 || resumeFile !== null) && jobDescription.trim().length > 0;

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="text-indigo-400 h-5 w-5" />
          AI Tailored Cover Letter Builder
        </h2>
        <p className="text-sm text-slate-404 text-slate-400">
          Weave your credentials and the company requirements together into a highly customized, narrative cover letter in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* CONFIG COLUMN */}
        <div className="lg:col-span-4 bg-slate-900/40 p-5 rounded-2xl border border-slate-800 shadow-xs space-y-4">
          <form onSubmit={handleGenerate} className="space-y-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
                Target Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. CloudSync Solutions"
                className="w-full text-sm p-3 bg-slate-950/50 border border-slate-805 border-slate-800 rounded-xl focus:border-indigo-500 focus:bg-slate-950/80 focus:ring-1 focus:ring-indigo-500/20 text-slate-300 outline-none placeholder:text-slate-655"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
                Contact Name / Recipient
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Engineering Lead (or blank for default)"
                className="w-full text-sm p-3 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-505 focus:border-indigo-500 focus:bg-slate-950/80 focus:ring-1 focus:ring-indigo-500/20 text-slate-300 outline-none placeholder:text-slate-655"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">
                Desired Tone
              </label>
              <select
                value={tone}
                onChange={(e: any) => setTone(e.target.value)}
                className="w-full text-sm p-3 bg-slate-950 border border-slate-800 rounded-xl focus:border-indigo-500 focus:bg-slate-950/80 text-slate-300 outline-none cursor-pointer"
              >
                <option value="professional">Professional & Direct</option>
                <option value="enthusiastic">Enthusiastic & Passionate</option>
                <option value="creative">Creative & Human-Centered</option>
                <option value="formal">Elegant & Standard Formal</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
                hasContext && !isLoading
                  ? "bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/15 hover:-translate-y-0.5 active:translate-y-0"
                  : "bg-slate-950 text-slate-600 border border-slate-850 cursor-not-allowed"
              }`}
            >
              {isLoading ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Drafting Cover Letter...
                </>
              ) : (
                <>
                  <Send size={14} />
                  Write Cover Letter
                </>
              )}
            </button>
          </form>

          {/* Context Warning Badge */}
          {!hasContext && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[11px] text-amber-400 leading-normal flex gap-1.5 font-normal">
              <span>⚠️</span>
              <p>
                <strong>Missing setup!</strong> Paste Resume text and a Job Description in the first tab to unlock customized letter drafts.
              </p>
            </div>
          )}

          {hasContext && (
            <div className="p-3 bg-indigo-950/20 border border-indigo-500/10 rounded-xl text-[11px] text-indigo-300 leading-relaxed font-normal">
              <strong>Context Loaded:</strong> We will automatically parse matching accomplishments from your staged credentials.
            </div>
          )}
        </div>

        {/* PREVIEW COLUMN */}
        <div className="lg:col-span-8">
          
          {isLoading && (
            <div className="bg-slate-900/40 p-8 rounded-2xl border border-slate-800 shadow-xs flex flex-col items-center justify-center text-center h-[420px] animate-pulse">
              <RefreshCw className="text-indigo-400 animate-spin h-8 w-8 mb-4 stroke-[2]" />
              <h4 className="text-sm font-semibold text-white">Composing Cover Letter...</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">
                Gemini is bridging your achievements to company objectives with custom, high-converting copy in your selected tone.
              </p>
            </div>
          )}

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl text-rose-450 text-xs">
              <span className="font-bold">Error:</span> {error}
            </div>
          )}

          {!isLoading && !coverLetter && !error && (
            <div className="bg-slate-900/20 border border-dashed border-slate-800 p-8 rounded-2xl flex flex-col items-center justify-center text-center h-[420px] text-slate-500">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl mb-3">
                <Award size={20} className="text-slate-500" />
              </div>
              <h4 className="text-sm font-semibold text-slate-300">Awaiting Generation</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed font-normal">
                Tune the credentials on the left, click write, and preview your premium formatted document draft here!
              </p>
            </div>
          )}

          {coverLetter && !isLoading && (
            <div className="space-y-4">
              
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="text-emerald-400 h-4.5 w-4.5" />
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
                    Formulating Letter Draft
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="text-xs flex items-center gap-1.5 bg-slate-950 border border-slate-850 hover:bg-slate-900 px-3 py-2 rounded-lg font-medium text-slate-400 transition-all cursor-pointer"
                  >
                    <Copy size={13} />
                    {copied ? "Copied Letter!" : "Copy Clipboard"}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="text-xs flex items-center gap-1.5 bg-indigo-900/30 hover:bg-indigo-900/50 border border-indigo-500/20 px-3 py-2 rounded-lg font-bold text-indigo-400 transition-all cursor-pointer"
                  >
                    <FileDown size={13} />
                    Download Plain-text
                  </button>
                </div>
              </div>

              {/* Letter Canvas Container */}
              <div className="bg-slate-950/80 p-8 rounded-2xl border border-slate-800 shadow-md max-h-[500px] overflow-y-auto whitespace-pre-wrap font-sans text-sm text-slate-300 leading-relaxed text-left border-t-[8px] border-t-indigo-500 shadow-sm scroll-m-2">
                {coverLetter}
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
