/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FileData {
  name: string;
  type: string; // mimeType (e.g. application/pdf, text/plain)
  size: number;
  base64: string; // base64 encoded data
}

export interface AnalysisRequest {
  resumeText?: string;
  resumeFile?: FileData;
  jobDescription: string;
}

export interface AnalysisResult {
  matchScore: number; // 0 to 100
  skillsBreakdown: {
    matched: string[];
    missing: string[];
  };
  strengths: string[];
  weaknesses: string[];
  suggestions: {
    section: string;
    issue: string;
    recommendation: string;
    impact: "High" | "Medium" | "Low";
  }[];
  atsFormattingCheck: {
    score: number; // 0 to 100
    findings: string[];
  };
  resumeParsedInfo: {
    contactInfoFound: boolean;
    educationFound: boolean;
    workExperienceFound: boolean;
    skillsFound: boolean;
    summaryFound: boolean;
  };
  youtubeReferences: {
    topic: string;
    searchQuery: string;
    reason: string;
  }[];
}

export interface BulletEnhanceRequest {
  bulletPoint: string;
  role: string;
  focusTone: "action" | "quantifiable" | "technical" | "leadership";
}

export interface BulletEnhanceResponse {
  original: string;
  enhancedOptions: {
    text: string;
    explanation: string;
  }[];
}

export interface CoverLetterRequest {
  resumeText?: string;
  resumeFile?: FileData;
  jobDescription: string;
  tone: "professional" | "enthusiastic" | "creative" | "formal";
  recipientName?: string;
  companyName?: string;
}

export interface CoverLetterResponse {
  coverLetter: string;
}

export interface Message {
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface SampleData {
  title: string;
  subtitle: string;
  resumeText: string;
  jobDescription: string;
}
