/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AnalysisResult } from "../types";
import { 
  Check, 
  X, 
  AlertTriangle, 
  Sparkles, 
  ThumbsUp, 
  FileWarning, 
  HelpCircle, 
  CheckCircle,
  Copy,
  Layers,
  Fingerprint,
  Video,
  ExternalLink
} from "lucide-react";
import { motion } from "motion/react";

interface AnalyzerResultViewProps {
  result: AnalysisResult;
}

export const AnalyzerResultView: React.FC<AnalyzerResultViewProps> = ({ result }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Color mapping based on score
  const getScoreColorClass = (score: number) => {
    if (score >= 80) return "text-emerald-400 stroke-emerald-500 fill-emerald-500 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 60) return "text-amber-400 stroke-amber-500 fill-amber-500 bg-amber-500/10 border-amber-500/20";
    return "text-rose-400 stroke-rose-500 fill-rose-500 bg-rose-500/10 border-rose-500/20";
  };

  const getScoreBgClass = (score: number) => {
    if (score >= 80) return "bg-emerald-500";
    if (score >= 60) return "bg-amber-500";
    return "bg-rose-500";
  };

  const getScoreTitle = (score: number) => {
    if (score >= 85) return "Strong Match Candidate";
    if (score >= 70) return "Good Fit with Missing Keywords";
    if (score >= 50) return "Moderate Gaps Detected";
    return "Unaligned Credentials";
  };

  return (
    <div className="space-y-6">
      
      {/* 1. TOP STATS ROW: Match Score Gauge & ATS Inspector */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Match Score Gauge */}
        <div className="md:col-span-4 bg-slate-900/40 p-6 rounded-2xl border border-slate-800 shadow-xs flex flex-col items-center justify-center text-center">
          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
            Match Alignment Score
          </h3>
          
          <div className="relative flex items-center justify-center">
            {/* Elegant Radial Circle */}
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="64"
                className="stroke-slate-800 fill-none"
                strokeWidth="10"
              />
              <motion.circle
                cx="72"
                cy="72"
                r="64"
                className={`fill-none ${result.matchScore >= 80 ? "stroke-indigo-500" : result.matchScore >= 60 ? "stroke-amber-500" : "stroke-rose-500"}`}
                strokeWidth="10"
                strokeDasharray={2 * Math.PI * 64}
                initial={{ strokeDashoffset: 2 * Math.PI * 64 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 64 * (1 - result.matchScore / 100) }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold tracking-tight text-white font-mono">
                {result.matchScore}%
              </span>
              <span className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5 tracking-widest font-mono">
                Match Rate
              </span>
            </div>
          </div>

          <div className="mt-5">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${getScoreColorClass(result.matchScore)} border`}>
              <span className={`h-2 w-2 rounded-full ${getScoreBgClass(result.matchScore)}`} />
              {getScoreTitle(result.matchScore)}
            </span>
          </div>
        </div>

        {/* ATS compliance Auditor */}
        <div className="md:col-span-5 bg-slate-900/40 p-6 rounded-2xl border border-slate-800 shadow-xs flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Layers className="text-indigo-400 h-4 w-4" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                ATS Layout Auditor
              </h3>
            </div>
            <div className="flex items-center gap-1 font-mono text-[11px] font-semibold px-2 py-0.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-400">
              Score: <span className="text-white font-extrabold">{result.atsFormattingCheck.score}/100</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-between">
            {result.atsFormattingCheck.findings.length > 0 ? (
              <ul className="space-y-2 mb-4">
                {result.atsFormattingCheck.findings.slice(0, 4).map((finding, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-normal">
                    <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center py-6 text-slate-500">
                <CheckCircle size={28} className="text-emerald-500 mb-2" />
                <span className="text-xs font-semibold text-slate-300">Zero Parsing Conflicts Found</span>
                <span className="text-[10px] text-slate-500 mt-1">Layout matches all modern crawl patterns</span>
              </div>
            )}

            <div className="text-slate-400 text-[11.5px] leading-relaxed border-t border-slate-800 pt-2.5">
              The layout scanner evaluates readability indicators representing spacing, table rows nesting, multi-column divisions, and font clarity.
            </div>
          </div>
        </div>

        {/* Resume Structure Scan Checklist */}
        <div className="md:col-span-3 bg-slate-900/40 p-6 rounded-2xl border border-slate-800 shadow-xs flex flex-col">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
            <Fingerprint className="text-indigo-400 h-4 w-4" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Structure Audit
            </h3>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-3">
            {[
              { label: "Contact Info", status: result.resumeParsedInfo.contactInfoFound },
              { label: "Professional Summary", status: result.resumeParsedInfo.summaryFound },
              { label: "Work History", status: result.resumeParsedInfo.workExperienceFound },
              { label: "Skills Section", status: result.resumeParsedInfo.skillsFound },
              { label: "Education Records", status: result.resumeParsedInfo.educationFound },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-300">{item.label}</span>
                {item.status ? (
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 font-mono">
                    <Check size={10} className="stroke-[3]" /> Passed
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md border border-rose-500/20 font-mono">
                    <X size={10} className="stroke-[3]" /> Void
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 2. MATCHED VS MISSING KEYWORDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Matched Keywords */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
            <div className="p-1 px-2 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider">
              Match
            </div>
            <h4 className="text-sm font-bold text-white tracking-wide">Skills & Keyword Matches</h4>
          </div>

          {result.skillsBreakdown.matched.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {result.skillsBreakdown.matched.map((skill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-950 text-emerald-300 border border-slate-800 shadow-xs"
                >
                  <Check size={11} className="text-emerald-400 stroke-[3.5]" />
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 py-4 italic">No matching keywords found between resume and job description.</p>
          )}
        </div>

        {/* Missing Keywords / Gaps */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
            <div className="p-1 px-2 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-450 font-mono text-[10px] font-bold uppercase tracking-wider">
              Missing
            </div>
            <h4 className="text-sm font-bold text-white tracking-wide">Critical Skills & Keyword Gaps</h4>
          </div>

          {result.skillsBreakdown.missing.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {result.skillsBreakdown.missing.map((skill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20 shadow-2xs"
                >
                  <AlertTriangle size={11} className="text-rose-400 stroke-[2.5]" />
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-emerald-400 font-semibold py-4 flex items-center gap-2">
              <CheckCircle size={16} /> Perfect match! No essential skills gaps detected.
            </p>
          )}
        </div>

      </div>

      {/* 3. BENTO: STRENGTHS & WEAKNESSES */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Major Strengths */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border-l-[5px] border-l-emerald-500 border-y border-r border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <ThumbsUp className="text-emerald-400 h-5 w-5" />
            <h4 className="text-sm font-bold text-white tracking-wide">Candidate Strengths</h4>
          </div>
          <ul className="space-y-3">
            {result.strengths.map((str, i) => (
              <li key={i} className="flex gap-2.5 text-xs text-slate-300 leading-relaxed font-normal">
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-450 border border-emerald-500/20 text-[10px] font-mono font-bold mt-0.5">
                  ✓
                </span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Notable Gaps */}
        <div className="bg-slate-900/40 p-5 rounded-2xl border-l-[5px] border-l-rose-500 border-y border-r border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <FileWarning className="text-rose-400 h-5 w-5" />
            <h4 className="text-sm font-bold text-white tracking-wide">Critical Matching Gaps</h4>
          </div>
          <ul className="space-y-3">
            {result.weaknesses.map((weak, i) => (
              <li key={i} className="flex gap-2.5 text-xs text-slate-300 leading-relaxed font-normal">
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-450 border border-rose-500/20 text-[10px] font-mono font-bold mt-0.5">
                  !
                </span>
                <span>{weak}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* 4. RECOMMENDATIONS (Section-by-section Optimizer) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
          <div className="flex items-center gap-2">
            <Sparkles className="text-indigo-400 h-4.5 w-4.5" />
            <h4 className="text-sm font-bold text-white tracking-wide uppercase">Actionable Rewrite Recommendations</h4>
          </div>
          <span className="text-xs text-slate-400 font-mono">{result.suggestions.length} suggestions</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {result.suggestions.map((sug, idx) => {
            const isHigh = sug.impact === "High";
            const isMedium = sug.impact === "Medium";
            const badgeClass = isHigh
              ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
              : isMedium
              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
              : "bg-blue-500/10 text-blue-400 border-blue-500/20";

            return (
              <div
                key={idx}
                className="bg-slate-900/40 rounded-xl border border-slate-800 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase bg-slate-950 text-slate-300 px-2.5 py-1 rounded-md font-mono border border-slate-800">
                      {sug.section}
                    </span>
                    <span className={`text-[10px] font-bold border px-2 py-0.5 rounded-full ${badgeClass}`}>
                      {sug.impact} Impact
                    </span>
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => handleCopy(sug.recommendation, idx)}
                    className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-indigo-400 px-2 py-1 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                  >
                    <Copy size={11} />
                    {copiedIndex === idx ? "Copied" : "Copy Rewrite"}
                  </button>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">Detected Issue</h5>
                    <p className="text-xs font-semibold text-slate-200 leading-normal">{sug.issue}</p>
                  </div>
                  
                  <div className="p-3 bg-indigo-950/20 border border-indigo-500/10 rounded-lg">
                    <h5 className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">Suggested Optimization</h5>
                    <p className="text-xs text-slate-300 leading-relaxed italic">
                      "{sug.recommendation}"
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. YOUTUBE LEARNING & UPSKILLING REFERENCES */}
      {result.youtubeReferences && result.youtubeReferences.length > 0 && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
            <div className="flex items-center gap-2">
              <Video className="text-red-400 h-4.5 w-4.5 animate-pulse" />
              <h4 className="text-sm font-bold text-white tracking-wide uppercase">
                Recommended YouTube References
              </h4>
            </div>
            <span className="text-xs text-slate-400 font-mono">Bridge Skill Gaps</span>
          </div>

          <p className="text-xs text-slate-405 leading-relaxed -mt-1 select-none">
            Based on your identified matching gaps and target job requirements, we have curated these precise tutorial search pathways. Click any resource to instantly search high-quality community video courses on YouTube:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.youtubeReferences.map((ref, idx) => {
              const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(ref.searchQuery)}`;
              return (
                <a
                  key={idx}
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-slate-900/40 hover:bg-slate-900/80 rounded-xl border border-slate-800 hover:border-red-500/30 p-4 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_15px_-3px_rgba(239,68,68,0.15)] cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 border border-red-500/20 font-mono">
                        YouTube Search
                      </span>
                      <ExternalLink size={12} className="text-slate-500 group-hover:text-red-400 transition-colors animate-pulse" />
                    </div>

                    <div>
                      <h5 className="text-xs font-bold text-white group-hover:text-red-400 transition-colors line-clamp-1">
                        {ref.topic}
                      </h5>
                      <span className="text-[10px] text-slate-500 font-mono italic block mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                        Query: "{ref.searchQuery}"
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-normal mt-1 line-clamp-3">
                      {ref.reason}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-bold text-slate-400 group-hover:text-white transition-colors">
                    <span>Watch Free Videos</span>
                    <span className="text-red-400 font-mono group-hover:translate-x-1 transition-transform inline-block">
                      →
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};
