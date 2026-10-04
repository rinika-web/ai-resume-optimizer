# AI Resume Optimizer

An AI-powered resume optimization platform that analyzes a resume against a specific job description, identifies alignment gaps, and generates a tailored resume based on the target role.

The project is being built as a production-oriented AI application using **Next.js, React, TypeScript, Gemini API, Supabase, PostgreSQL, and Vercel.**.

> **Project Status:** 🚧 In Progress
> Core resume analysis and AI optimization are currently working. Supabase authentication, database persistence, dashboard/history, and Vercel deployment are planned next.

---

## 🚀 Overview

Applying for jobs often requires tailoring a resume to each individual job description.

A resume may contain relevant experience but still perform poorly against a specific position because:

* important skills are missing
* relevant keywords are not represented
* experience is not positioned correctly
* projects do not demonstrate the required competencies
* the resume structure does not clearly communicate the candidate's fit

**AI Resume Optimizer** is designed to solve this problem.

The application takes:

1. A candidate's resume
2. A target job title
3. An optional company name
4. A complete job description

It then uses Gemini to analyze the relationship between the resume and the job description.

---

# ✨ Core Features

## Resume & Job Analysis

Users can provide:

* Resume content
* Job title
* Company
* Job description

The application sends this information to Gemini for structured analysis.

---

## 📊 Resume Match Score

The application generates an overall alignment score between the resume and the target job.

Example:

```text
Overall Match

        72
      / 100
```

The score is based on multiple resume dimensions.

---

## 📈 Category Analysis

The resume is evaluated across several categories:

* Technical Skills
* Experience
* Projects
* Keywords
* Resume Structure

Example:

```text
Technical Skills       78%
Experience             65%
Projects               82%
Keywords               71%
Resume Structure       90%
```

---

## ✅ Matched Skills

The application identifies skills from the job description that are already supported by the resume.

Example:

```text
Matched Skills

✓ React
✓ Next.js
✓ REST APIs
✓ JavaScript
```

---

## ⚠️ Missing Skills

The system identifies important requirements that are not clearly demonstrated in the resume.

Each missing requirement includes:

* Skill/requirement
* Importance
* Explanation

Example:

```text
TypeScript
Required

The job description specifically requires TypeScript,
but the resume only lists JavaScript.
```

---

## 🔎 Keyword Analysis

The application analyzes job-specific terminology and separates it into:

### Matched

Terms already represented in the resume.

### Missing

Important terms that are absent.

### Underrepresented

Terms that appear in the resume but lack sufficient evidence or context.

This is intended to help improve both resume relevance and ATS alignment.

---

## 💡 AI Recommendations

Gemini generates prioritized recommendations based on the analysis.

Recommendations include:

* Title
* Description
* Priority

Example:

```text
01  Address TypeScript Requirement
    HIGH

    If you have experience using TypeScript,
    add it to your skills and relevant projects.
```

---

# ✍️ Resume Optimization

After analyzing the resume, users can generate an optimized version targeted toward the specific job description.

The optimization flow uses the original resume and analysis results to generate a more relevant version.

The goal is not to invent experience.

Instead, the optimizer is designed to:

* improve wording
* emphasize relevant experience
* incorporate legitimate job-specific terminology
* strengthen project descriptions
* improve resume structure
* align existing experience with the target role

---

# 🧠 AI Architecture

The current AI workflow is:

```text
User
 │
 ├── Resume
 │
 └── Job Description
        │
        ▼
   Next.js API
        │
        ▼
    Gemini API
        │
        ▼
 Structured JSON
        │
        ▼
    Zod Validation
        │
        ▼
 Resume Analysis
        │
        ├── Match Score
        ├── Category Scores
        ├── Matched Skills
        ├── Missing Skills
        ├── Keyword Analysis
        └── Recommendations
        │
        ▼
 Resume Optimization
        │
        ▼
 Optimized Resume
```

---

# 🏗️ Current Project Structure

The project is organized around separate analysis and optimization modules.

```text
ai-resume-optimizer/
│
├── src/
│   │
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   └── optimize/
│   │   │       └── route.ts
│   │   │
│   │   ├── analyze/
│   │   │   └── page.tsx
│   │   │
│   │   └── analysis/
│   │       └── [id]/
│   │           ├── page.tsx
│   │           └── optimize/
│   │               └── page.tsx
│   │
│   ├── components/
│   │   ├── analysis/
│   │   │   ├── MatchScore.tsx
│   │   │   ├── CategoryScores.tsx
│   │   │   ├── MatchedSkills.tsx
│   │   │   ├── MissingSkills.tsx
│   │   │   ├── KeywordAnalysis.tsx
│   │   │   └── Recommendations.tsx
│   │   │
│   │   ├── analyzer/
│   │   │   └── AnalyzeForm.tsx
│   │   │
│   │   └── optimization/
│   │       └── OptimizeResumeButton.tsx
│   │
│   └── lib/
│       ├── analysis/
│       │   ├── analyzeResume.ts
│       │   ├── prompt.ts
│       │   └── schema.ts
│       │
│       └── optimization/
│           ├── optimizeResume.ts
│           ├── prompt.ts
│           └── schema.ts
│
├── public/
├── package.json
├── tsconfig.json
└── README.md
```

> The structure will evolve as authentication, Firestore, dashboard, and deployment functionality are added.

---

# 🛠️ Tech Stack

## Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Lucide React
* React Hook Form
* Zod

## AI

* Google Gemini API
* Structured JSON generation
* Zod response validation


---

### 3. Planned database structure

Replace the Firebase/Firestore section with:

```markdown
# 🗃️ Planned Database Structure

The planned data model will use PostgreSQL through Supabase.

```text
users
  │
  └── analyses
        │
        └── analysis record

---

# 🔐 Data & Authentication

### Current implementation

Analysis results are temporarily stored using browser `sessionStorage` so the current AI workflow can be developed and tested without introducing database complexity.

### Planned implementation

The application will move to:

```text
Supabase Authentication
        ↓
Authenticated User
        ↓
PostgreSQL Database
        ↓
User-specific Analyses

---


---

### 3. Planned database structure

Replace the Firebase/Firestore section with:

```markdown
# 🗃️ Planned Database Structure

The planned data model will use PostgreSQL through Supabase.

```text
users
  │
  └── analyses
        │
        └── analysis record

---


---

### 4. Planned user flow

Replace the current Firebase flow with:

```text
User
  │
  ▼
Supabase Authentication
  │
  ▼
Dashboard
  │
  ├── New Analysis
  │
  └── Analysis History
          │
          ▼
    Resume + Job Description
          │
          ▼
       Gemini AI
          │
          ▼
      AI Analysis
          │
          ├── Match Score
          ├── Category Scores
          ├── Matched Skills
          ├── Missing Skills
          ├── Keyword Analysis
          └── Recommendations
          │
          ▼
    Generate Optimized Resume
          │
          ▼
       Gemini AI
          │
          ▼
    Optimized Resume
          │
          ▼
    Supabase PostgreSQL
```


# 🔒 Security Considerations

The application will follow several security principles:

* Gemini API credentials remain server-side.
* Firebase Authentication manages user identity.
* Firestore security rules restrict user data access.
* Server-side validation is performed using Zod.
* User-provided resume and job description content is treated as untrusted input.
* The optimizer should not fabricate qualifications or experience.

The application is intended to **optimize how existing experience is presented**, not create false professional experience.

---

# 🎯 Project Goal

The long-term goal is to build a practical AI assistant for job seekers.

Instead of asking:

> "Is my resume good?"

the application should answer:

> **"How well does my resume match this specific job, what is missing, and how can I improve it without misrepresenting my experience?"**

---

# 🚧 Current Status

### Working now

```text
Resume Input
     ↓
Job Description
     ↓
Gemini Analysis
     ↓
Structured Results
     ↓
Match Score
     ↓
Category Analysis
     ↓
Skills & Keywords
     ↓
Recommendations
     ↓
AI Resume Optimization
```


---

# 📌 Development Philosophy

The project is being developed incrementally.

The core AI workflow is built first, followed by authentication, persistence, user experience, and cloud deployment.

This approach allows each major component to be tested independently before combining the complete production architecture.

---

## 📄 License

This project is currently being developed as a personal portfolio and learning project.
