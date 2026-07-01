/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser with 10MB limit to handle resume PDFs in base64 safely
app.use(express.json({ limit: "10mb" }));

// Lazy-loaded Gemini AI client helper to avoid crashes on application load if the API key is missing
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it via the Settings > Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Utility to convert file upload to Gemini inline format
function getInlineData(fileData: { name: string; type: string; base64: string }) {
  let base64Data = fileData.base64;
  if (base64Data.includes(";base64,")) {
    base64Data = base64Data.split(";base64,")[1];
  }
  return {
    inlineData: {
      data: base64Data,
      mimeType: fileData.type,
    },
  };
}

// 1. RESUME ANALYZER ENDPOINT
app.post("/api/analyze-resume", async (req, res) => {
  try {
    const { resumeText, resumeFile, jobDescription } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required for analysis." });
    }
    if (!resumeText && !resumeFile) {
      return res.status(400).json({ error: "Please upload a resume file or paste the resume text." });
    }

    const ai = getAiClient();
    
    // Prepare parts
    const parts: any[] = [];
    if (resumeFile) {
      parts.push(getInlineData(resumeFile));
    }

    const promptText = `
You are an expert AI Resume Analyzer and Executive Talent Matcher.
Analyze the provided resume (either as a text input or an attached file) against the target Job Description.

Job Description to match against:
${jobDescription}

Resume Text (if provided in text format):
${resumeText || "(Uploaded as file content above)"}

Please output a strictly structured JSON analysis that evaluates the alignment of this resume to the job requirements. Your JSON response MUST match the schema and contain these precise keys:
1. "matchScore" (0 - 100): An objective percentage score indicating how well this resume matches the requirements, skills, experience depth, and tech stack of the job description.
2. "skillsBreakdown":
   - "matched": list of main technical/soft skills, tools, or requirements in the Job Description that the candidate clearly demonstrates.
   - "missing": list of vital skills, frameworks, tools, or keywords in the Job Description that are either completely absent or weak in the resume.
3. "strengths": 3 to 4 specific bullet points detailing the resume's major strengths for this position.
4. "weaknesses": 3 to 4 targeted points highlighting critical gaps, formatting issues, or matching gaps.
5. "suggestions": Actionable section-by-section optimizations. Each item needs:
   - "section": e.g., "Work Experience", "Skills", "Summary", "Education"
   - "issue": short, clear statement of what is wrong or could be optimized
   - "recommendation": concrete, rewritten action-oriented text or update recommendation
   - "impact": "High", "Medium", or "Low"
6. "atsFormattingCheck":
   - "score" (0 - 100): estimated ease with which an Applicant Tracking System can crawl and score this resume.
   - "findings": list of visual/formatting findings (e.g. multi-column layout risk, standard vs fancy bullets, presence of images, icons, dates alignment, tables, custom charts).
7. "resumeParsedInfo":
   - "contactInfoFound": boolean
   - "educationFound": boolean
   - "workExperienceFound": boolean
   - "skillsFound": boolean
   - "summaryFound": boolean
8. "youtubeReferences": list of 3 highly recommended tutorial search items on YouTube specifically designed to help the candidate upskill and bridge their critical "missing" skill gaps. Each item needs:
   - "topic": e.g., "Docker & Kubernetes Crash Course" or "Typescript Advanced Patterns"
   - "searchQuery": precise search word queries to type inside YouTube, e.g., "docker and kubernetes crash course for beginners 2026"
   - "reason": detailed, encouraging statement explaining how learning this topic benefits their match rate for the job description
`;

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchScore: { type: Type.INTEGER },
            skillsBreakdown: {
              type: Type.OBJECT,
              properties: {
                matched: { type: Type.ARRAY, items: { type: Type.STRING } },
                missing: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["matched", "missing"]
            },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  issue: { type: Type.STRING },
                  recommendation: { type: Type.STRING },
                  impact: { type: Type.STRING } // High, Medium, Low
                },
                required: ["section", "issue", "recommendation", "impact"]
              }
            },
            atsFormattingCheck: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.INTEGER },
                findings: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["score", "findings"]
            },
            resumeParsedInfo: {
              type: Type.OBJECT,
              properties: {
                contactInfoFound: { type: Type.BOOLEAN },
                educationFound: { type: Type.BOOLEAN },
                workExperienceFound: { type: Type.BOOLEAN },
                skillsFound: { type: Type.BOOLEAN },
                summaryFound: { type: Type.BOOLEAN }
              },
              required: ["contactInfoFound", "educationFound", "workExperienceFound", "skillsFound", "summaryFound"]
            },
            youtubeReferences: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  topic: { type: Type.STRING },
                  searchQuery: { type: Type.STRING },
                  reason: { type: Type.STRING }
                },
                required: ["topic", "searchQuery", "reason"]
              }
            }
          },
          required: [
            "matchScore",
            "skillsBreakdown",
            "strengths",
            "weaknesses",
            "suggestions",
            "atsFormattingCheck",
            "resumeParsedInfo",
            "youtubeReferences"
          ]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response received from Gemini.");
    }

    const data = JSON.parse(response.text.trim());
    return res.json(data);
  } catch (error: any) {
    console.error("Resume analysis error:", error);
    return res.status(500).json({ error: error.message || "Failed to analyze resume" });
  }
});

// 2. BULLET POINT ENHANCER ENDPOINT
app.post("/api/enhance-bullet", async (req, res) => {
  try {
    const { bulletPoint, role, focusTone } = req.body;
    if (!bulletPoint) {
      return res.status(400).json({ error: "Original bullet point is required." });
    }

    const ai = getAiClient();
    const promptText = `
You are a professional resume writer and career coach.
Enhance the following weak or basic resume bullet point to make it impact-oriented, using the STAR method (Situation, Task, Action, Result) or similar action-driven constructs.
Target Role/Category: ${role || "General Professional"}
Focus Style: ${focusTone || "action"} (choose from actions, quantitative impact, tech stack depth, or leadership & collaboration).

Input Bullet Point: "${bulletPoint}"

Generate exactly 3 enhanced, highly polished alternatives for the resume. For each alternative, provide a brief 'explanation' explaining what was fixed or added.
Please follow the exact JSON format matching this schema:
{
  "original": "The input bullet point",
  "enhancedOptions": [
    {
      "text": "A highly compelling bullet point starting with a strong action verb and including a simulated quantifiable metric or technical resolution",
      "explanation": "Brief reasoning of what was improved (e.g., 'Replaced lazy verb with \"Led\", quantified impact of code compile speed by estimate of 30%, added React context')."
    }
  ]
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            original: { type: Type.STRING },
            enhancedOptions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  explanation: { type: Type.STRING }
                },
                required: ["text", "explanation"]
              }
            }
          },
          required: ["original", "enhancedOptions"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response received from Gemini.");
    }

    const data = JSON.parse(response.text.trim());
    return res.json(data);
  } catch (error: any) {
    console.error("Bullet enhancement error:", error);
    return res.status(500).json({ error: error.message || "Failed to enhance bullet point" });
  }
});

// 3. COVER LETTER GENERATOR ENDPOINT
app.post("/api/generate-cover-letter", async (req, res) => {
  try {
    const { resumeText, resumeFile, jobDescription, tone, recipientName, companyName } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required to generate a cover letter." });
    }

    const ai = getAiClient();
    const parts: any[] = [];
    if (resumeFile) {
      parts.push(getInlineData(resumeFile));
    }

    const letterPrompt = `
You are an expert career consultant.
Generate a tailored, high-converting, professional, and captivating Cover Letter matching this candidate and the target job description.

Target Details:
- Company Name: ${companyName || "the hiring organization"}
- Contact Person / Recipient: ${recipientName || "Hiring Manager"}
- Desired Tone: ${tone || "professional"}

Job Description:
${jobDescription}

Resume Text (if any):
${resumeText || "(Use the resume file contents provided above)"}

Write a structured, modern, beautifully worded cover letter. Include placeholders for Date or custom sender contact info at the top. Use a proper greeting, an engaging introductory hook linking the candidate's skills to the company's goals, 1-2 powerful narrative paragraphs highlighting matching accomplishments, and a strong close inviting them to an interview.

Produce a JSON output with the exact single key "coverLetter".
`;

    parts.push({ text: letterPrompt });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            coverLetter: { type: Type.STRING }
          },
          required: ["coverLetter"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response received from Gemini.");
    }

    const data = JSON.parse(response.text.trim());
    return res.json(data);
  } catch (error: any) {
    console.error("Cover letter error:", error);
    return res.status(500).json({ error: error.message || "Failed to generate cover letter" });
  }
});

// 4. CAREER COACH AI CHAT ENDPOINT
app.post("/api/chat-coach", async (req, res) => {
  try {
    const { messages, resumeText, resumeFile, jobDescription } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Chat messages are required." });
    }

    const ai = getAiClient();
    
    // Inject system context as instructions
    const systemContext = `
You are "AI Career Coach", a friendly, encouraging, and highly intuitive professional resume helper and talent consultant.
Your role is to help the user optimize their resume, explain feedback findings, prepare for interviews, answer industry questions, or refine their career strategy.

To make your suggestions extremely precise, here is the context of their current resume and target job:
--- TARGET JOB DESCRIPTION ---
${jobDescription || "Not provided yet"}
------------------------------

--- RESUME INFO (text context) ---
${resumeText || "Not provided yet or passed as file metadata"}
------------------------------

Rules:
- Be warm, collaborative, and professional (avoid robotic or overly formal speech).
- Reference parts of their resume or job description if relevant to show deep analytical context.
- Keep answers concise, highly structured, and visually engaging (using markdown bullets or bold terms as appropriate).
- Do not make up answers. If the resume lacks details, ask clarifying questions to extract stronger achievements!
`;

    // Reconstruct conversation history.
    // The Gemini chats SDK typically can take a prompt list or we can formulate it as contents
    // Let's build a standard structured contents format to pass to generateContent
    const geminiContents: any[] = [];
    
    // Add resume file in context if provided (only once is enough, but to ensure consistency we place it in contents)
    if (resumeFile) {
      geminiContents.push(getInlineData(resumeFile));
    }

    // Append context instructions
    geminiContents.push({
      text: `SYSTEM CONTEXT / ROLE FOR CRITICAL ADHERENCE:\n${systemContext}\n\nPlease take the conversation history below and reply appropriately to the last message.`
    });

    // Populate historical messages
    messages.forEach((m: { role: string; text: string }) => {
      geminiContents.push({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      });
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: geminiContents,
    });

    if (!response.text) {
      throw new Error("No response received from Gemini.");
    }

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Career coach chat error:", error);
    return res.status(500).json({ error: error.message || "Failed to chat with Career Coach" });
  }
});

// VITE MIDDLEWARE SETUP
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
