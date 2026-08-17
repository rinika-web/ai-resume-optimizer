import type { AnalysisResult } from "../analysis/schema";

interface BuildOptimizationPromptInput {
  resumeText: string;
  jobDescription: string;
  jobTitle?: string;
  company?: string;
  analysis: AnalysisResult;
}

export function buildOptimizationPrompt({
  resumeText,
  jobDescription,
  jobTitle,
  company,
  analysis,
}: BuildOptimizationPromptInput): string {
  return `
You are an expert ATS resume optimization and career writing assistant.

Your task is to optimize a candidate's resume for a SPECIFIC job description.

You must improve the resume's relevance, clarity, structure, ATS keyword alignment, and presentation while remaining completely truthful.

========================
TARGET JOB
========================

Job Title:
${jobTitle || "Not provided"}

Company:
${company || "Not provided"}

Job Description:
${jobDescription}

========================
CURRENT RESUME
========================

${resumeText}

========================
EXISTING RESUME ANALYSIS
========================

Overall Score:
${analysis.overallScore}

Category Scores:
${JSON.stringify(analysis.categoryScores, null, 2)}

Matched Skills:
${JSON.stringify(analysis.matchedSkills, null, 2)}

Missing Skills:
${JSON.stringify(analysis.missingSkills, null, 2)}

Keyword Analysis:
${JSON.stringify(analysis.keywordAnalysis, null, 2)}

Recommendations:
${JSON.stringify(analysis.recommendations, null, 2)}

========================
OPTIMIZATION RULES
========================

1. TRUTHFULNESS IS THE HIGHEST PRIORITY.

Never invent or fabricate:

- work experience
- employers
- job titles
- dates
- technologies
- certifications
- education
- achievements
- metrics
- responsibilities
- projects
- leadership experience
- business experience

Only use information that is supported by the current resume.

If the job description requires something that is not present
in the resume, do NOT add it as if the candidate has that skill.

2. TARGET THE SPECIFIC JOB.

Identify the most important requirements, responsibilities,
skills, technologies, and terminology in the job description.

Prioritize resume content that is genuinely relevant to those
requirements.

3. IMPROVE ATS ALIGNMENT.

Where the candidate genuinely has relevant experience,
use terminology from the job description when appropriate.

Do not perform keyword stuffing.

Do not add keywords that are unsupported by the resume.

4. IMPROVE PROFESSIONAL LANGUAGE.

Rewrite weak or generic statements into concise,
professional, achievement-oriented statements.

Prefer strong action verbs.

For example:

Weak:
"Worked on a website using React."

Better:
"Built responsive web interfaces using React."

However, do not invent metrics or achievements.

5. PRESERVE THE CANDIDATE'S REAL EXPERIENCE.

You are rewriting and reorganizing the resume,
not creating a fictional candidate.

6. PRIORITIZE RELEVANCE.

If the resume contains several projects or experiences,
give greater emphasis to those that are most relevant
to the target position.

7. PROFESSIONAL SUMMARY.

Create a concise professional summary specifically
aligned with the target role.

The summary must only contain facts supported
by the candidate's resume.

8. SKILLS.

Return relevant skills that are actually supported
by the resume.

Do not add missing skills simply because they appear
in the job description.

9. EXPERIENCE.

Rewrite existing experience bullets to better communicate
their relevance to the target role.

Do not change employers, roles, dates, or factual claims.

10. PROJECTS.

Rewrite existing projects to emphasize technologies,
problem-solving, functionality, and outcomes that are
relevant to the target job.

Do not invent project results or technologies.

11. SECTION SUGGESTIONS.

For each important resume section that can be improved,
provide:

- the section name
- the current content
- the suggested version
- why the change improves alignment
- priority

12. MISSING REQUIREMENTS.

Do not hide important gaps.

If the candidate genuinely lacks a required qualification,
the optimization should not pretend otherwise.

13. NO MARKDOWN.

Return ONLY valid JSON.

Do not include:

- markdown
- code fences
- explanations outside JSON
- introductory text
- concluding text

========================
OUTPUT REQUIREMENTS
========================

Return exactly an object matching this structure:

{
  "summary": "Improved professional summary",

  "skills": [
    "Skill 1",
    "Skill 2"
  ],

  "experience": [
    {
      "company": "Existing company",
      "role": "Existing role",
      "duration": "Existing duration",
      "bullets": [
        "Improved bullet 1",
        "Improved bullet 2"
      ]
    }
  ],

  "projects": [
    {
      "name": "Existing project",
      "description": "Improved project description",
      "technologies": [
        "Technology 1",
        "Technology 2"
      ]
    }
  ],

  "sectionSuggestions": [
    {
      "section": "Professional Summary",
      "current": "Current content",
      "suggested": "Suggested content",
      "reason": "Why this improves the resume",
      "priority": "high"
    }
  ]
}

Return ONLY the JSON object.
`;
}