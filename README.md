<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# AI Resume Analyzer & Career Coach

An advanced AI-powered web application designed to help job seekers optimize their resumes, generate tailored cover letters, and receive personalized career coaching using Google's Gemini LLM.

## 🛠️ Tools & Technologies Used

### Frontend
- **React (v19)**: UI library for building the user interface.
- **Vite**: Ultra-fast frontend tooling and build server.
- **Tailwind CSS (v4)**: Utility-first CSS framework for styling.
- **Framer Motion**: For fluid animations and transitions.
- **Lucide React**: Beautiful and consistent iconography.
- **TypeScript**: Typed superset of JavaScript for enhanced code quality.

### Backend
- **Node.js**: JavaScript runtime environment.
- **Express.js**: Fast, unopinionated, minimalist web framework for serving API routes.
- **TSX**: For executing TypeScript files directly in development.

### AI & Machine Learning
- **Google Gemini API (`@google/genai`)**: Utilizes the `gemini-3.5-flash` model for high-speed, structured text analysis, and content generation.

---

## 🧠 Algorithms & AI Patterns Used

While traditional machine learning algorithms like Naive Bayes or Random Forests aren't used directly in the codebase, the application relies heavily on advanced **Prompt Engineering and Large Language Model (LLM) Patterns**:

1. **Structured Data Extraction (JSON Schema Prompting)**: 
   - The application enforces strict JSON output schemas on the Gemini model. This allows the unstructured text of a resume and job description to be reliably converted into quantitative and categorical data (e.g., calculating a "Match Score" from 0-100, boolean flags for parsed sections).
2. **The STAR Method Algorithm (Situation, Task, Action, Result)**:
   - Used in the Bullet Point Enhancer. The LLM is structurally instructed to semantically rewrite weak, task-based sentences into impact-oriented, quantifiable achievements.
3. **Semantic Matching & Gap Analysis**:
   - The model acts as an evaluator algorithm, cross-referencing the "Job Description" text corpus against the "Resume" text corpus to identify overlapping semantic skills (Matched Skills) and missing keyword clusters (Missing Skills).
4. **Conversational Memory Pattern**:
   - Implemented in the "Career Coach" chat. The backend dynamically rebuilds the conversation history array and injects the system context (resume + job description) into every prompt so the LLM retains state and contextual awareness.

---

## 🔄 Application Workflow

### 1. Initialization & Setup
- The Vite development server and Express backend are spun up concurrently.
- The `GoogleGenAI` client is lazily initialized using the `GEMINI_API_KEY` from the environment variables.

### 2. Core Features & Endpoints Workflow

#### A. Resume Analysis (`/api/analyze-resume`)
1. **Input:** User uploads a Resume (PDF/Text) and pastes a Job Description.
2. **Processing:** The frontend sends a base64 encoded file or text string to the backend.
3. **AI Evaluation:** The backend prompts Gemini to evaluate the alignment.
4. **Output:** The LLM returns a structured JSON payload containing:
   - Match Score (0-100)
   - Matched & Missing Skills
   - Strengths & Weaknesses
   - Actionable Section-by-Section Suggestions
   - ATS (Applicant Tracking System) Formatting Check
   - YouTube Learning Recommendations for missing skills.

#### B. Bullet Point Enhancer (`/api/enhance-bullet`)
1. **Input:** User submits a basic resume bullet point and selects a target tone (e.g., action-oriented, quantitative).
2. **Processing:** Express forwards this to Gemini with STAR method instructions.
3. **Output:** Returns 3 highly polished, impact-driven alternatives along with an explanation of the improvements made.

#### C. Cover Letter Generator (`/api/generate-cover-letter`)
1. **Input:** User provides Resume context, Job Description, Company Name, and desired Tone.
2. **Processing:** AI models a high-converting, tailored narrative.
3. **Output:** Returns a professional, ready-to-export cover letter.

#### D. AI Career Coach (`/api/chat-coach`)
1. **Input:** User sends a chat message.
2. **Processing:** The backend injects the current Resume and Job Description as a hidden "System Prompt" to provide context, appends the chat history, and queries Gemini.
3. **Output:** The AI replies with highly contextual, personalized career advice.

---

## 🚀 Run Locally

**Prerequisites:** Node.js installed on your machine.

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Set up Environment Variables:**
   Add your Gemini API key to the `.env.local` file:
   ```env
   GEMINI_API_KEY="your_api_key_here"
   ```
3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
4. **Access the App:** Open `http://localhost:3000` in your browser.
