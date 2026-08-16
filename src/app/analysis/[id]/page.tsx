import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import MatchScore from "@/src/components/analysis/MatchScore";
import CategoryScores from "@/src/components/analysis/CategoryScores";
import MatchedSkills from "@/src/components/analysis/MatchedSkills";
import MissingSkills from "@/src/components/analysis/MissingSkills";
import KeywordAnalysis from "@/src/components/analysis/KeywordAnalysis";
import Recommendations from "@/src/components/analysis/Recommendations";

interface AnalysisPageProps {
  params: Promise<{
    id: string;
  }>;
}

const categories = [
  {
    name: "Technical Skills",
    score: 91,
  },
  {
    name: "Experience",
    score: 76,
  },
  {
    name: "Projects",
    score: 84,
  },
  {
    name: "Keywords",
    score: 79,
  },
  {
    name: "Resume Structure",
    score: 88,
  },
];

const missingSkills = [
  {
    name: "TypeScript",
    importance: "required" as const,
    reason:
      "The job description requires TypeScript, but your resume does not clearly demonstrate professional or project experience with it.",
  },
  {
    name: "Docker",
    importance: "required" as const,
    reason:
      "Docker is listed as a required technology, but there is no clear evidence of Docker experience in your resume.",
  },
  {
    name: "AWS",
    importance: "preferred" as const,
    reason:
      "AWS is preferred for this position, but your current resume does not mention AWS or cloud deployment experience.",
  },
];

const keywordAnalysis = {
  matched: [
    {
      name: "React",
    },
    {
      name: "Next.js",
    },
    {
      name: "REST APIs",
    },
    {
      name: "PostgreSQL",
    },
  ],

  missing: [
    {
      name: "TypeScript",
      reason:
        "The job description explicitly requires TypeScript, but it is not clearly mentioned in the resume.",
    },
    {
      name: "Docker",
      reason:
        "Docker appears as a required technology in the job description but is not demonstrated in the resume.",
    },
  ],

  underrepresented: [
    {
      name: "Testing",
      reason:
        "Testing is mentioned in the resume but there is limited evidence of testing tools or practices.",
    },
    {
      name: "CI/CD",
      reason:
        "The resume mentions deployment but does not clearly demonstrate CI/CD workflows.",
    },
  ],
};


const recommendations = [
  {
    title: "Add TypeScript evidence",
    description:
      "TypeScript is a required skill in the job description but is not clearly demonstrated in your resume. If you have genuinely used it, add it to the relevant project or experience with specific evidence.",
    priority: "high" as const,
  },
  {
    title: "Strengthen testing experience",
    description:
      "The job emphasizes testing, but your resume provides limited evidence. Add the testing tools, practices, or automated tests you have actually worked with.",
    priority: "medium" as const,
  },
  {
    title: "Improve project bullet points",
    description:
      "Several project descriptions focus on what you built rather than the resulting impact. Where possible, describe measurable outcomes such as performance improvements, reduced load time, or increased reliability.",
    priority: "medium" as const,
  },
  {
    title: "Highlight relevant backend experience",
    description:
      "The position includes backend responsibilities. Move your most relevant Node.js, API, database, or server-side experience into more prominent positions in the resume.",
    priority: "low" as const,
  },
];


export default async function AnalysisPage({
  params,
}: AnalysisPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-5xl px-6 py-10 sm:py-14">
        <Link
          href="/analyze"
          className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-black"
        >
          <ArrowLeft size={16} />
          Back to analysis
        </Link>

        <div className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">
            Resume Analysis
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
            Your resume analysis
          </h1>

          <p className="mt-4 text-neutral-600">
            Analysis ID: {id}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <MatchScore score={82} />
          <CategoryScores categories={categories} />
        </div>
        <div className="mt-6">
          <MatchedSkills
            skills={[
              "React",
              "Next.js",
              "Node.js",
              "PostgreSQL",
              "REST APIs",
            ]}
          />
          <div className="mt-6">
            <MissingSkills skills={missingSkills} />
          </div>
          
<div className="mt-6">
  <KeywordAnalysis
    matched={keywordAnalysis.matched}
    missing={keywordAnalysis.missing}
    underrepresented={keywordAnalysis.underrepresented}
  />
</div>
<div className="mt-6">
  <Recommendations recommendations={recommendations} />
</div>

        </div>

      </div>
    </main>
  );
}