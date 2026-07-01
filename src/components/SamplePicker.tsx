/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SAMPLE_DATA } from "../samples";
import { Code, Briefcase, ChevronRight } from "lucide-react";

interface SamplePickerProps {
  onSelectSample: (resumeText: string, jobDescription: string) => void;
  activeResumeText: string;
}

export const SamplePicker: React.FC<SamplePickerProps> = ({
  onSelectSample,
  activeResumeText,
}) => {
  return (
    <div className="mb-6">
      <div className="flex flex-col gap-1.5 mb-3">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          Quick Start Samples
        </h3>
        <p className="text-xs text-slate-500">
          No resume ready? Load one of our curated high-quality presets to test the system instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SAMPLE_DATA.map((sample) => {
          const isSelected = activeResumeText.includes(sample.resumeText.substring(0, 50));
          const Icon = sample.title.includes("Software") ? Code : Briefcase;

          return (
            <button
              key={sample.title}
              type="button"
              onClick={() => onSelectSample(sample.resumeText, sample.jobDescription)}
              aria-label={`Load ${sample.title} sample`}
              className={`flex items-start gap-3 p-3.5 text-left rounded-xl border transition-all duration-200 cursor-pointer group ${
                isSelected
                  ? "bg-indigo-950/20 border-indigo-500/40 ring-1 ring-indigo-500/20 shadow-sm"
                  : "bg-slate-900/30 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50 shadow-xs"
              }`}
            >
              <div
                className={`p-2 rounded-lg transition-colors ${
                  isSelected
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-300"
                }`}
              >
                <Icon size={16} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs sm:text-sm font-semibold truncate ${
                      isSelected ? "text-white" : "text-slate-200 group-hover:text-white"
                    }`}
                  >
                    {sample.title} Preset
                  </span>
                  <ChevronRight
                    size={14}
                    className={`transition-transform duration-200 ${
                      isSelected
                        ? "text-indigo-400 translate-x-0.5"
                        : "text-slate-500 group-hover:text-slate-300 group-hover:translate-x-0.5"
                    }`}
                  />
                </div>
                <p
                  className={`text-xs truncate mt-0.5 ${
                    isSelected ? "text-indigo-400" : "text-slate-450"
                  }`}
                >
                  {sample.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
