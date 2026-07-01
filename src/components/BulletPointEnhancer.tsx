/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BulletEnhanceResponse } from "../types";
import { ArrowRight, Sparkles, Copy, RefreshCw, Send, CheckCircle2 } from "lucide-react";

export const BulletPointEnhancer: React.FC = () => {
  const [bulletPoint, setBulletPoint] = useState("");
  const [role, setRole] = useState("Software Engineer");
  const [focusTone, setFocusTone] = useState<"action" | "quantifiable" | "technical" | "leadership">("quantifiable");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<BulletEnhanceResponse | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleEnhance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulletPoint.trim()) return;

    setIsLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch("/api/enhance-bullet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bulletPoint, role, focusTone }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to enhance bullet point");
      }

      const data = await res.json();
      setResponse(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during enhancement.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="text-indigo-400 h-5 w-5" />
          STAR Resume Bullet Optimizer
        </h2>
        <p className="text-sm text-slate-400">
          Turn weak resume bullets into strong, metric-driven narrative accomplishments using the STAR framework (Situation, Task, Action, Result).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* INPUT PANEL */}
        <div className="lg:col-span-5 bg-slate-900/40 p-5 rounded-2xl border border-slate-800 shadow-xs">
          <form onSubmit={handleEnhance} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Current Weak Bullet Point
              </label>
              <textarea
                value={bulletPoint}
                onChange={(e) => setBulletPoint(e.target.value)}
                placeholder="e.g. Responsible for helping clients and fixing legacy bugs in server app."
                maxLength={250}
                className="w-full p-3 h-28 text-sm bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:bg-slate-950/80 focus:ring-1 focus:ring-indigo-500/20 transition-all rounded-xl outline-none resize-none text-slate-300 placeholder:text-slate-655"
                required
              />
              <span className="text-[10px] text-slate-500 block text-right mt-1 font-mono">
                {bulletPoint.length}/250 characters
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Target Role
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Software Engineer"
                  className="w-full text-sm p-3 bg-slate-950/50 border border-slate-800 rounded-xl focus:border-indigo-500 focus:bg-slate-950/80 text-slate-300 outline-none placeholder:text-slate-655"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Enhancement Focus
                </label>
                <select
                  value={focusTone}
                  onChange={(e: any) => setFocusTone(e.target.value)}
                  className="w-full text-sm p-3 bg-slate-950 border border-slate-800 rounded-xl focus:border-indigo-500 focus:bg-slate-950/80 text-slate-300 outline-none cursor-pointer"
                >
                  <option value="quantifiable">Quantitative Impact</option>
                  <option value="action">Action-driven STAR</option>
                  <option value="technical">Technical Depth</option>
                  <option value="leadership">Leadership & Ownership</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !bulletPoint.trim()}
              className={`w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
                bulletPoint.trim() && !isLoading
                  ? "bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/15 hover:-translate-y-0.5 active:translate-y-0"
                  : "bg-slate-950 text-slate-600 border border-slate-850 cursor-not-allowed"
              }`}
            >
              {isLoading ? (
                <>
                  <RefreshCw size={14} className="animate-spin text-white" />
                  Generating STAR Alternatives...
                </>
              ) : (
                <>
                  <Send size={14} />
                  Optimize Bullet Point
                </>
              )}
            </button>
          </form>

          <div className="mt-4 p-3 bg-slate-950/40 border border-slate-800 rounded-xl">
            <h5 className="text-[11px] font-bold text-slate-300 uppercase tracking-wide mb-1">
              What is STAR Optimization?
            </h5>
            <p className="text-[11px] text-slate-400 leading-relaxed font-normal">
              Recruiters scan for outcomes. A strong bullet includes a high-powered **Action verb**, specifies the **Context or Tech stack used**, and introduces **Quantitative metrics** (simulating estimates if not directly quantifiable).
            </p>
          </div>
        </div>

        {/* OUTPUT PANEL */}
        <div className="lg:col-span-7 space-y-4">
          {isLoading && (
            <div className="bg-slate-900/40 p-8 rounded-2xl border border-slate-800 shadow-xs flex flex-col items-center justify-center text-center h-[360px] animate-pulse">
              <RefreshCw className="text-indigo-400 animate-spin h-8 w-8 mb-4 stroke-[2]" />
              <h4 className="text-sm font-semibold text-white">Writing custom achievements...</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">
                Gemini is infusing action verbs, matching industry standards, and creating performance-driven bullet metrics.
              </p>
            </div>
          )}

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl text-rose-450 text-xs">
              <span className="font-bold border-b border-rose-500/20 pb-1 mr-1 block mb-1">Error optimization failed</span> {error}
            </div>
          )}

          {!isLoading && !response && !error && (
            <div className="bg-slate-900/20 border border-dashed border-slate-800 p-8 rounded-2xl flex flex-col items-center justify-center text-center h-[360px] text-slate-500">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl mb-3 scroll-m-2">
                <ArrowRight size={20} className="text-slate-500" />
              </div>
              <h4 className="text-sm font-semibold text-slate-300">Awaiting Your Input</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed font-normal">
                Provide basic work experience details, select a job role category, and run the optimizer!
              </p>
            </div>
          )}

          {response && !isLoading && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 px-1">
                <CheckCircle2 className="text-emerald-400 h-4.5 w-4.5" />
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  Optimized Career Options
                </span>
              </div>

              {response.enhancedOptions.map((opt, i) => (
                <div
                  key={i}
                  className="bg-slate-900/40 p-4.5 rounded-xl border border-slate-800 hover:border-slate-700 shadow-2xs transition-all duration-200 space-y-3 relative group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono font-bold">
                      {i + 1}
                    </span>
                    
                    <button
                      type="button"
                      onClick={() => handleCopy(opt.text, i)}
                      className="text-xs flex items-center gap-1.5 font-medium px-2.5 py-1.5 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-lg text-slate-400 transition-colors cursor-pointer"
                    >
                      <Copy size={12} />
                      {copiedIndex === i ? "Copied!" : "Use Choice"}
                    </button>
                  </div>

                  <p className="text-sm font-medium text-slate-100 leading-relaxed pl-1">
                    • {opt.text}
                  </p>

                  <div className="bg-indigo-950/15 p-2.5 rounded-lg border border-indigo-500/10">
                    <p className="text-[11px] text-slate-400 italic leading-normal">
                      <strong>AI Justification:</strong> {opt.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
